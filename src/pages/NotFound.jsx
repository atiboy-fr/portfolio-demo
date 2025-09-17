import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 text-text">404</h1>
        <p className="text-xl text-muted mb-8">Oops! Page not found</p>
        <a 
          href="/" 
          className="btn-primary"
          aria-label="Return to home page"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;