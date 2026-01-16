import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import heroImage from '@/assets/hero-banner.jpg';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-hero text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="RAMTECH Electronics Hero" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/90"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Power Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
              Digital Future
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-blue-100 leading-relaxed">
            Discover cutting-edge technology at unbeatable prices. From high-performance laptops to the latest smartphones, we've got everything you need.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button variant="hero" size="lg" asChild>
              <Link to="/category/laptops">
                Shop Laptops
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/deals">View Hot Deals</Link>
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 rounded-full p-3">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Free Shipping</h3>
                <p className="text-sm text-blue-100">On orders over $100</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 rounded-full p-3">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">2-Year Warranty</h3>
                <p className="text-sm text-blue-100">On all products</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 rounded-full p-3">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Fast Support</h3>
                <p className="text-sm text-blue-100">24/7 customer service</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl"></div>
    </section>
  );
}