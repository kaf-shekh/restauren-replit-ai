import { ArrowRight, Clock, CreditCard, Utensils } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroImage from '@assets/generated_images/Hero_fast_food_spread_4f1d1d58.png';
import burgersImage from '@assets/generated_images/Category_burgers_image_f8de047e.png';
import pizzaImage from '@assets/generated_images/Category_pizza_image_e57e7f8c.png';
import sidesImage from '@assets/generated_images/Category_sides_image_e29c4214.png';
import drinksImage from '@assets/generated_images/Category_drinks_image_2f72ca96.png';

export default function Landing() {
  const categories = [
    { name: 'Burgers', image: burgersImage, href: '/menu?category=burgers' },
    { name: 'Pizza', image: pizzaImage, href: '/menu?category=pizza' },
    { name: 'Sides', image: sidesImage, href: '/menu?category=sides' },
    { name: 'Drinks', image: drinksImage, href: '/menu?category=drinks' },
  ];

  const steps = [
    {
      icon: Utensils,
      title: 'Browse Menu',
      description: 'Explore our delicious selection of fast food favorites',
    },
    {
      icon: CreditCard,
      title: 'Customize & Add',
      description: 'Choose your items and add them to your cart',
    },
    {
      icon: Clock,
      title: 'Quick Checkout',
      description: 'Secure payment and fast delivery to your door',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-[80vh] flex items-center justify-center text-white"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
            Delicious Fast Food,
            <br />
            Delivered Fast
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Order in 60 seconds, delivered in 30 minutes or less
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8" data-testid="button-order-now">
              <Link href="/menu">
                <a className="flex items-center gap-2">
                  Order Now
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 bg-background/20 backdrop-blur-sm border-white/30 text-white hover:bg-background/30"
              data-testid="button-view-menu"
            >
              <Link href="/menu">
                <a>View Menu</a>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-testid="text-categories-title">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link key={category.name} href={category.href}>
                <a data-testid={`link-category-${category.name.toLowerCase()}`}>
                  <Card className="hover-elevate active-elevate-2 transition-transform cursor-pointer overflow-hidden group">
                    <CardContent className="p-0">
                      <div className="relative aspect-square">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                          <h3 className="text-white text-xl font-semibold" data-testid={`text-category-${category.name.toLowerCase()}`}>
                            {category.name}
                          </h3>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-testid="text-how-it-works-title">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent text-accent-foreground mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4 ml-2">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-2" data-testid={`text-step-${index + 1}-title`}>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-step-${index + 1}-description`}>
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-accent to-chart-5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-6" data-testid="text-cta-title">
            Ready to Order?
          </h2>
          <p className="text-xl text-accent-foreground/90 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Get your favorite fast food delivered hot and fresh to your door
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8" data-testid="button-cta-order">
            <Link href="/menu">
              <a className="flex items-center gap-2">
                Start Ordering
                <ArrowRight className="h-5 w-5" />
              </a>
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
