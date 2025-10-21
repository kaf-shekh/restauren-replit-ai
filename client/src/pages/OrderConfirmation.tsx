import { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { queryClient } from '@/lib/queryClient';

export default function OrderConfirmation() {
  const { updateCartCount } = useCart();

  useEffect(() => {
    // Clear cart count and invalidate cart query
    updateCartCount(0);
    queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
  }, [updateCartCount]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardContent className="pt-6 text-center space-y-6">
          <div className="flex justify-center">
            <div className="rounded-full bg-chart-3/10 p-4 animate-in zoom-in duration-300">
              <CheckCircle className="h-16 w-16 text-chart-3" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-bold" data-testid="text-order-success">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground" data-testid="text-order-message">
              Thank you for your order. Your delicious food is being prepared and will be delivered soon.
            </p>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Estimated Delivery Time</p>
            <p className="text-2xl font-bold text-accent" data-testid="text-delivery-time">30-45 minutes</p>
          </div>

          <div className="space-y-3">
            <Button asChild className="w-full" data-testid="button-view-orders">
              <Link href="/orders">
                <a>View Order History</a>
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full" data-testid="button-order-again">
              <Link href="/menu">
                <a>Order Again</a>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
