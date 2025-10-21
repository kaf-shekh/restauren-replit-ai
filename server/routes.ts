import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertCartItemSchema, insertOrderSchema } from "@shared/schema";
import { z } from "zod";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-11-20.acacia",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Category routes
  app.get('/api/categories', async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Menu item routes
  app.get('/api/menu-items', async (req, res) => {
    try {
      const menuItems = await storage.getAllMenuItems();
      res.json(menuItems);
    } catch (error) {
      console.error("Error fetching menu items:", error);
      res.status(500).json({ message: "Failed to fetch menu items" });
    }
  });

  app.get('/api/menu-items/:id', async (req, res) => {
    try {
      const item = await storage.getMenuItem(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Menu item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error fetching menu item:", error);
      res.status(500).json({ message: "Failed to fetch menu item" });
    }
  });

  // Cart routes
  app.get('/api/cart', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cartItems = await storage.getCartItems(userId);
      res.json(cartItems);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ message: "Failed to fetch cart" });
    }
  });

  app.post('/api/cart', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { menuItemId, quantity } = req.body;

      // Validate input
      const cartItemData = insertCartItemSchema.parse({
        userId,
        menuItemId,
        quantity: quantity || 1,
      });

      const cartItem = await storage.addToCart(cartItemData);
      res.status(201).json(cartItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      console.error("Error adding to cart:", error);
      res.status(500).json({ message: "Failed to add to cart" });
    }
  });

  app.patch('/api/cart/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { quantity } = req.body;
      
      if (typeof quantity !== 'number' || quantity < 1) {
        return res.status(400).json({ message: "Invalid quantity" });
      }

      const cartItem = await storage.updateCartItemQuantity(req.params.id, quantity);
      if (!cartItem) {
        return res.status(404).json({ message: "Cart item not found" });
      }
      res.json(cartItem);
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ message: "Failed to update cart item" });
    }
  });

  app.delete('/api/cart/:id', isAuthenticated, async (req: any, res) => {
    try {
      await storage.removeFromCart(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ message: "Failed to remove from cart" });
    }
  });

  // Order routes
  app.get('/api/orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orders = await storage.getUserOrders(userId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.get('/api/orders/:id', isAuthenticated, async (req: any, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  // Stripe payment route
  app.post("/api/create-payment-intent", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;

      // Get cart items to create order
      const cartItems = await storage.getCartItems(userId);
      
      if (cartItems.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      // SECURITY: Calculate total server-side from cart items
      const subtotal = cartItems.reduce(
        (sum, item) => sum + parseFloat(item.menuItem.price) * item.quantity,
        0
      );
      const deliveryFee = 5.99;
      const taxRate = 0.08;
      const tax = subtotal * taxRate;
      const total = subtotal + deliveryFee + tax;

      // Create payment intent with server-calculated total
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(total * 100), // Convert to cents
        currency: "usd",
        metadata: {
          userId,
        },
      });

      // Create order with server-calculated total
      const orderItems = cartItems.map((item) => ({
        menuItemId: item.menuItemId,
        name: item.menuItem.name,
        price: item.menuItem.price,
        quantity: item.quantity,
      }));

      const order = await storage.createOrder(
        {
          userId,
          totalAmount: total.toFixed(2),
          status: "pending",
          paymentIntentId: paymentIntent.id,
        },
        orderItems
      );

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        orderId: order.id,
      });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res
        .status(500)
        .json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Update order with delivery details
  app.patch('/api/orders/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { deliveryAddress, deliveryInstructions, status } = req.body;

      // Verify order belongs to user
      const order = await storage.getOrder(req.params.id);
      if (!order || order.userId !== userId) {
        return res.status(404).json({ message: "Order not found" });
      }

      // Update order
      const updates: any = {};
      if (deliveryAddress !== undefined) updates.deliveryAddress = deliveryAddress;
      if (deliveryInstructions !== undefined) updates.deliveryInstructions = deliveryInstructions;
      if (status !== undefined) updates.status = status;

      const updatedOrder = await storage.updateOrderStatus(req.params.id, status || order.status);
      
      // For now, we'll just update status. To update other fields, we'd need to add a method to storage
      res.json(updatedOrder);
    } catch (error) {
      console.error("Error updating order:", error);
      res.status(500).json({ message: "Failed to update order" });
    }
  });

  // Confirm order payment
  app.post('/api/orders/:id/confirm', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { deliveryAddress, deliveryInstructions } = req.body;

      // Verify order belongs to user
      const order = await storage.getOrder(req.params.id);
      if (!order || order.userId !== userId) {
        return res.status(404).json({ message: "Order not found" });
      }

      // SECURITY: Verify payment with Stripe before marking as paid
      if (!order.paymentIntentId) {
        return res.status(400).json({ message: "Order has no payment intent" });
      }

      // Prevent duplicate confirmations
      if (order.status === 'paid') {
        return res.status(400).json({ message: "Order already confirmed" });
      }

      try {
        const paymentIntent = await stripe.paymentIntents.retrieve(order.paymentIntentId);
        
        // Verify payment succeeded
        if (paymentIntent.status !== 'succeeded') {
          return res.status(400).json({ 
            message: "Payment not completed. Please try again." 
          });
        }

        // SECURITY: Verify payment amount matches order total
        const orderAmountInCents = Math.round(parseFloat(order.totalAmount) * 100);
        if (paymentIntent.amount !== orderAmountInCents) {
          console.error(`Payment amount mismatch. Expected: ${orderAmountInCents}, Got: ${paymentIntent.amount}`);
          return res.status(400).json({ 
            message: "Payment amount mismatch. Please contact support." 
          });
        }

        // Verify payment belongs to this user
        if (paymentIntent.metadata.userId !== userId) {
          return res.status(403).json({ 
            message: "Payment does not belong to this user" 
          });
        }
      } catch (stripeError) {
        console.error("Error verifying payment with Stripe:", stripeError);
        return res.status(500).json({ 
          message: "Failed to verify payment status" 
        });
      }

      // Update order status to paid and add delivery details
      const updatedOrder = await storage.updateOrderWithDelivery(
        req.params.id,
        'paid',
        deliveryAddress,
        deliveryInstructions
      );

      // Clear cart after successful payment
      await storage.clearCart(userId);

      res.json(updatedOrder);
    } catch (error) {
      console.error("Error confirming order:", error);
      res.status(500).json({ message: "Failed to confirm order" });
    }
  });

  // Stripe webhook to handle payment success
  app.post('/api/stripe-webhook', async (req, res) => {
    try {
      const event = req.body;

      if (event.type === 'payment_intent.succeeded') {
        const paymentIntent = event.data.object;
        
        // Find order by payment intent ID and update status
        // This would require adding a query method, but for simplicity we'll skip webhook handling
        console.log('Payment succeeded:', paymentIntent.id);
      }

      res.json({ received: true });
    } catch (error) {
      console.error('Webhook error:', error);
      res.status(400).json({ message: 'Webhook error' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
