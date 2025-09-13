"use client"

import { Link, useLocation } from "react-router-dom"
import { useApp } from "../context/AppContext"
import { useEffect, useState } from "react"

function Navigation() {
  const location = useLocation()
  const { setCurrentPage, theme, setTheme } = useApp()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const path = location.pathname.slice(1) || "home"
    setCurrentPage(path)
  }, [location, setCurrentPage])

  const navItems = [
    { path: "/", label: "Home", key: "home" },
    { path: "/about", label: "About", key: "about" },
    { path: "/services", label: "Services", key: "services" },
    { path: "/portfolio", label: "Portfolio", key: "portfolio" },
    { path: "/blog", label: "Blog", key: "blog" },
    { path: "/contact", label: "Contact", key: "contact" },
  ]

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <nav className="bg-card/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center space-x-2 text-xl font-bold text-primary hover:text-primary/80 transition-colors duration-200"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 2L2 7L12 12L22 7L12 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>NexusLab</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              )}
            </button>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-muted-foreground hover:text-foreground p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                  />
                </svg>
              </button>
            </div>

            <div className="hidden md:flex space-x-1">
              {navItems.map(({ path, label, key }) => (
                <Link
                  key={key}
                  to={path}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 group ${
                    location.pathname === path
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {location.pathname === path && (
                    <div className="absolute inset-x-2 bottom-1 h-0.5 bg-primary rounded-full" />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-border/50">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map(({ path, label, key }) => (
                <Link
                  key={key}
                  to={path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`relative block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    location.pathname === path
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {location.pathname === path && (
                    <div className="absolute left-3 right-3 bottom-1 h-0.5 bg-primary rounded-full" />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
