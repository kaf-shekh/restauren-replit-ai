import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/contexts/CartContext';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { isUnauthorizedError } from '@/lib/authUtils';
import type { MenuItem, Category } from '@shared/schema';
import { useLocation } from 'wouter';

export default function Menu() {
  const { isAuthenticated } = useAuth();
  const { updateCartCount } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Fetch categories
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  // Fetch menu items
  const { data: menuItems = [], isLoading: menuLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu-items'],
  });

  // Fetch cart items
  const { data: cartItems = [] } = useQuery<any[]>({
    queryKey: ['/api/cart'],
    enabled: isAuthenticated,
  });

  // Update cart count when cart items change
  useEffect(() => {
    if (cartItems.length > 0) {
      const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
      updateCartCount(totalCount);
    }
  }, [cartItems, updateCartCount]);

  // Add to cart mutation
  const addToCartMutation = useMutation({
    mutationFn: async ({ menuItemId, quantity }: { menuItemId: string; quantity: number }) => {
      return await apiRequest('POST', '/api/cart', { menuItemId, quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: 'Added to cart',
        description: 'Item has been added to your cart',
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: 'Unauthorized',
          description: 'You are logged out. Logging in again...',
          variant: 'destructive',
        });
        setTimeout(() => {
          window.location.href = '/api/login';
        }, 500);
        return;
      }
      toast({
        title: 'Error',
        description: 'Failed to add item to cart',
        variant: 'destructive',
      });
    },
  });

  const handleQuantityChange = (itemId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[itemId] || 1;
      const newValue = Math.max(1, current + delta);
      return { ...prev, [itemId]: newValue };
    });
  };

  const handleAddToCart = (menuItem: MenuItem) => {
    if (!isAuthenticated) {
      window.location.href = '/api/login';
      return;
    }
    const quantity = quantities[menuItem.id] || 1;
    addToCartMutation.mutate({ menuItemId: menuItem.id, quantity });
    setQuantities((prev) => ({ ...prev, [menuItem.id]: 1 }));
  };

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter((item) => item.categoryId === selectedCategory);

  const availableItems = filteredItems.filter((item) => item.isAvailable === 1);

  if (menuLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" aria-label="Loading" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold mb-8" data-testid="text-menu-title">Our Menu</h1>

        {/* Category Filter */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex gap-2 pb-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('all')}
              className="whitespace-nowrap"
              data-testid="button-category-all"
            >
              All Items
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
                data-testid={`button-category-${category.name.toLowerCase()}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {availableItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg" data-testid="text-no-items">
              No items available in this category
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableItems.map((item) => {
              const quantity = quantities[item.id] || 1;
              return (
                <Card key={item.id} className="flex flex-col" data-testid={`card-menu-item-${item.id}`}>
                  <CardHeader className="p-0">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <ShoppingCart className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                      {item.isPopular === 1 && (
                        <Badge className="absolute top-2 right-2" data-testid={`badge-popular-${item.id}`}>
                          Popular
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 p-4">
                    <CardTitle className="text-xl mb-2" data-testid={`text-item-name-${item.id}`}>
                      {item.name}
                    </CardTitle>
                    {item.description && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid={`text-item-description-${item.id}`}>
                        {item.description}
                      </p>
                    )}
                    {item.dietaryInfo && item.dietaryInfo.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.dietaryInfo.map((info, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {info}
                          </Badge>
                        ))}
                      </div>
                    )}
                    <p className="text-2xl font-bold text-accent" data-testid={`text-item-price-${item.id}`}>
                      ${parseFloat(item.price).toFixed(2)}
                    </p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex items-center gap-3">
                    <div className="flex items-center border rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                        onClick={() => handleQuantityChange(item.id, -1)}
                        disabled={quantity <= 1}
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="px-3 font-medium min-w-[2rem] text-center" data-testid={`text-quantity-${item.id}`}>
                        {quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                        onClick={() => handleQuantityChange(item.id, 1)}
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      className="flex-1"
                      onClick={() => handleAddToCart(item)}
                      disabled={addToCartMutation.isPending}
                      data-testid={`button-add-to-cart-${item.id}`}
                    >
                      {addToCartMutation.isPending ? (
                        <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
                      ) : (
                        <>
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
