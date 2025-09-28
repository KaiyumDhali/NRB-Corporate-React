import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CheckCircle, 
  Star, 
  Download, 
  Globe, 
  Smartphone, 
  Monitor,
  Zap,
  Shield,
  Headphones,
  Award
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "NRB CRM Pro",
      category: "enterprise",
      price: "$299",
      period: "per month",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
      description: "Complete customer relationship management solution for enterprise businesses",
      features: [
        "Advanced Lead Management",
        "Sales Pipeline Automation",
        "Customer Analytics Dashboard",
        "Multi-team Collaboration",
        "API Integration Support",
        "24/7 Priority Support"
      ],
      badge: "Most Popular",
      rating: 4.9,
      reviews: 1250
    },
    {
      id: 2,
      name: "NRB Mobile Suite",
      category: "mobile",
      price: "$199",
      period: "per month",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      description: "Cross-platform mobile application development and management platform",
      features: [
        "iOS & Android Development",
        "Real-time App Analytics",
        "Push Notification System",
        "In-app Purchase Integration",
        "Cloud Storage & Sync",
        "App Store Optimization"
      ],
      badge: "New",
      rating: 4.8,
      reviews: 890
    },
    {
      id: 3,
      name: "NRB Web Builder",
      category: "web",
      price: "$149",
      period: "per month",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Professional website builder with advanced customization options",
      features: [
        "Drag & Drop Builder",
        "SEO Optimization Tools",
        "E-commerce Integration",
        "Custom Domain Support",
        "SSL Certificate Included",
        "Performance Analytics"
      ],
      badge: "Best Value",
      rating: 4.7,
      reviews: 2100
    },
    {
      id: 4,
      name: "NRB Analytics Pro",
      category: "analytics",
      price: "$399",
      period: "per month",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      description: "Advanced business analytics and intelligence platform",
      features: [
        "Real-time Data Processing",
        "Custom Dashboard Creation",
        "Predictive Analytics",
        "Multi-source Data Integration",
        "Automated Reporting",
        "Enterprise Security"
      ],
      badge: "Enterprise",
      rating: 4.9,
      reviews: 750
    }
  ];

  const filterProducts = (category: string) => {
    if (category === "all") return products;
    return products.filter(product => product.category === category);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "web": return Globe;
      case "mobile": return Smartphone;
      case "enterprise": return Monitor;
      case "analytics": return Zap;
      default: return Monitor;
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              🚀 Our Products
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              PROFESSIONAL SOFTWARE SOLUTIONS
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90">
              Cutting-edge products designed to accelerate your business growth
            </p>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-12 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Enterprise Security</h3>
              <p className="text-sm text-muted-foreground">Bank-level encryption</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Headphones className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">Expert assistance</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Award Winning</h3>
              <p className="text-sm text-muted-foreground">Industry recognized</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">Optimized performance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Product Suite</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our comprehensive range of professional software solutions
            </p>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5 max-w-2xl mx-auto mb-12">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="enterprise">Enterprise</TabsTrigger>
              <TabsTrigger value="mobile">Mobile</TabsTrigger>
              <TabsTrigger value="web">Web</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="enterprise" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filterProducts("enterprise").map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="mobile" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filterProducts("mobile").map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="web" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filterProducts("web").map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filterProducts("analytics").map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 text-accent-foreground/90">
              Join thousands of satisfied customers who trust NRB Software solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const ProductCard = ({ product }: { product: any }) => {
  const CategoryIcon = getCategoryIcon(product.category);
  
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden h-full">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
          {product.badge}
        </Badge>
        <div className="absolute top-4 right-4">
          <div className="w-10 h-10 bg-background/90 rounded-full flex items-center justify-center">
            <CategoryIcon className="h-5 w-5 text-foreground" />
          </div>
        </div>
      </div>
      
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-2xl group-hover:text-primary transition-colors mb-2">
              {product.name}
            </CardTitle>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary">{product.price}</div>
            <div className="text-sm text-muted-foreground">{product.period}</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <CardDescription className="text-base">
          {product.description}
        </CardDescription>
        
        <div className="space-y-3">
          <h4 className="font-semibold text-sm uppercase tracking-wide">Key Features</h4>
          <div className="space-y-2">
            {product.features.map((feature: string, index: number) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <Button className="flex-1">
            Get Started
          </Button>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

function getCategoryIcon(category: string) {
  switch (category) {
    case "web": return Globe;
    case "mobile": return Smartphone;
    case "enterprise": return Monitor;
    case "analytics": return Zap;
    default: return Monitor;
  }
}

export default Products;
