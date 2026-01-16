import { Layout } from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Award, Globe, Zap } from 'lucide-react';

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              About RAMTECH Electronics
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Pioneering the future of technology since 2010. We're committed to bringing you 
              the latest innovations at competitive prices with exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">500K+</h3>
                <p className="text-muted-foreground">Happy Customers</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">50+</h3>
                <p className="text-muted-foreground">Industry Awards</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">25+</h3>
                <p className="text-muted-foreground">Countries Served</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">99.9%</h3>
                <p className="text-muted-foreground">Uptime Guarantee</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose prose-lg mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-6">
              Founded in 2010 by a team of technology enthusiasts, RAMTECH Electronics began as a small 
              startup with a big vision: to make cutting-edge technology accessible to everyone. What started 
              in a garage has grown into one of the most trusted names in consumer electronics.
            </p>
            
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground mb-6">
              We believe technology should enhance lives, not complicate them. Our mission is to curate 
              the best products from leading manufacturers and present them in a way that makes choosing 
              the right technology simple and enjoyable.
            </p>

            <h3 className="text-2xl font-bold text-foreground mb-4">Why Choose RAMTECH?</h3>
            <ul className="text-muted-foreground space-y-3">
              <li><strong>Expert Curation:</strong> Every product is hand-selected by our tech experts</li>
              <li><strong>Competitive Pricing:</strong> We negotiate the best deals to pass savings to you</li>
              <li><strong>Outstanding Support:</strong> 24/7 customer service with knowledgeable staff</li>
              <li><strong>Quality Guarantee:</strong> All products come with comprehensive warranties</li>
              <li><strong>Fast Shipping:</strong> Free shipping on orders over $100</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}