import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Timer, Percent } from 'lucide-react';

export function PromoBanner() {
  return (
    <section className="py-16 bg-gradient-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Timer className="h-6 w-6" />
            <span className="text-lg font-semibold">Limited Time Offer</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Mega Tech Sale
          </h2>
          
          <p className="text-xl mb-8 text-blue-100">
            Save up to 40% on top brands! Don't miss out on these incredible deals on laptops, smartphones, and more.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-3xl font-bold">72</div>
              <div className="text-sm">Hours</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-3xl font-bold">14</div>
              <div className="text-sm">Minutes</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-3xl font-bold">32</div>
              <div className="text-sm">Seconds</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
              <Link to="/deals">
                <Percent className="mr-2 h-5 w-5" />
                Shop Sale Now
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/newsletter">Get Exclusive Offers</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}