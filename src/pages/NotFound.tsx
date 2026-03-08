import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center bg-gradient-hero">
        <div className="text-center px-4">
          <p className="text-8xl font-nunito font-extrabold text-primary/20 mb-2">404</p>
          <h1 className="font-nunito font-extrabold text-3xl text-foreground mb-3">Oops! Page not found 🙈</h1>
          <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
            Emma may be out swimming or painting! The page you're looking for doesn't exist.
          </p>
          <Link to="/" className="btn-primary">
            ← Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
