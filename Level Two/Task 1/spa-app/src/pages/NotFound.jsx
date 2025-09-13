"use client"

import { Link } from "react-router-dom"
import { useApp } from "../context/AppContext"

const NotFound = () => {
  const { addNotification } = useApp()

  const handleGoHome = () => {
    addNotification("Redirecting to home page", "info")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-4">
        <div className="mb-8">
          <img src="/404-error-illustration.png" alt="404 Error" className="mx-auto mb-8 max-w-sm" />
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-primary mb-4">404</h1>

        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Page Not Found</h2>

        <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            onClick={handleGoHome}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Go Home
          </Link>

          <Link
            to="/contact"
            className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-medium hover:bg-secondary/90 transition-colors"
          >
            Contact Support
          </Link>
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-semibold text-foreground mb-4">Popular Pages</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services" className="text-primary hover:underline">
              Our Services
            </Link>
            <Link to="/portfolio" className="text-primary hover:underline">
              Portfolio
            </Link>
            <Link to="/blog" className="text-primary hover:underline">
              Blog
            </Link>
            <Link to="/about" className="text-primary hover:underline">
              About Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
