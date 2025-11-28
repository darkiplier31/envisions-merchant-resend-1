import { Link } from "react-router-dom";
import envisionsLogo from "@/assets/envisions-logo.jpg";

const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img src={envisionsLogo} alt="Envisions Logo" className="h-12 object-contain" />
            </div>
            <p className="text-sm text-muted-foreground">
              Advanced industrial monitoring solutions for the modern era.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products/power-measurement" className="text-muted-foreground hover:text-primary transition-colors">
                  Power Measurement
                </Link>
              </li>
              <li>
                <Link to="/products/smart-farming" className="text-muted-foreground hover:text-primary transition-colors">
                  Smart Farming
                </Link>
              </li>
              <li>
                <Link to="/products/oee-measurement" className="text-muted-foreground hover:text-primary transition-colors">
                  OEE Measurement
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>darkiplier31@gmail.com</li>
              <li>Support Available 24/7</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Envisions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
