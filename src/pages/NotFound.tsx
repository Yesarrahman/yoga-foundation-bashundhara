import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  return (
    <Layout title="Page Not Found | YFB Yoga Foundation Bashundhara">
      <section className="min-h-[80vh] flex items-center justify-center">
        <div className="container-custom text-center">
          <div className="max-w-lg mx-auto">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
              <span className="text-5xl font-display font-bold text-primary">404</span>
            </div>
            <h1 className="heading-section text-foreground mb-4">Page Not Found</h1>
            <p className="text-muted-foreground text-lg mb-8">
              The page you're looking for doesn't exist.
            </p>
            <Button asChild variant="hero" size="lg">
              <Link to="/"><Home className="w-5 h-5" />Back to Home</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
