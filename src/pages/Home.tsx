import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, TrendingUp, Shield } from "lucide-react";
import { products } from "@/data/products";
import heroBg from "@/assets/hero-bg.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        </div>

        <div className="container relative z-10 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Industrial Monitoring
              <span className="block text-gradient">Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Advanced monitoring panels for power management, smart agriculture, and manufacturing efficiency.
              Harness the power of IoT and real-time analytics.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button size="lg" className="gradient-primary shadow-glow group">
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Envisions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Industry-leading monitoring solutions designed for precision, reliability, and ease of use.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-glow transition-all">
              <div className="h-12 w-12 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-Time Analytics</h3>
              <p className="text-muted-foreground">
                Monitor critical parameters in real-time with advanced data visualization and instant alerts.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-glow transition-all">
              <div className="h-12 w-12 bg-success rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-success-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Industrial Grade</h3>
              <p className="text-muted-foreground">
                Built to withstand harsh environments with certified reliability and durability.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-glow transition-all">
              <div className="h-12 w-12 bg-accent rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Easy Integration</h3>
              <p className="text-muted-foreground">
                Seamlessly integrate with existing systems via multiple communication protocols.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive monitoring solutions for diverse industrial applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-glow transition-all"
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-primary mb-2">{product.category}</div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">${product.price}</span>
                    <span className="text-sm font-medium text-primary group-hover:underline">
                      Learn More →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-success/10">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Operations?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get in touch with our team to discuss your monitoring needs and find the perfect solution.
          </p>
          <Link to="/contact">
            <Button size="lg" className="gradient-primary shadow-glow-accent">
              Contact Us Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
