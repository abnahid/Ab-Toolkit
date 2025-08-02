import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChefHat, Users, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">About Fridge Feast</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          We believe that delicious meals shouldn't require a trip to the grocery store. Fridge Feast helps you discover amazing recipes using only the ingredients you already have on hand.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 text-center">
        <Card>
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
              <ChefHat className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="mt-4">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To reduce food waste and inspire creativity in the kitchen by transforming leftover ingredients into culinary masterpieces.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="mt-4">Who We Are</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We are a passionate team of foodies, developers, and sustainability advocates dedicated to making home cooking more accessible and enjoyable for everyone.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
              <Lightbulb className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="mt-4">Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              A world where every fridge is a source of inspiration, not a collection of forgotten foods. We envision a future with less waste and more delicious home-cooked meals.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
