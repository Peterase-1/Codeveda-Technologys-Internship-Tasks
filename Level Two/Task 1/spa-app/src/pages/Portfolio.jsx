"use client"

import { useState, useEffect } from "react"
import { useApp } from "../context/AppContext"

const Portfolio = () => {
  const { addNotification } = useApp()
  const [selectedCategory, setSelectedCategory] = useState("all")
  
  useEffect(() => {
    addNotification({
      type: "success",
      message: "Welcome to our Portfolio - Explore our innovative projects!",
    })
  }, [addNotification])

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "web",
      image: "/modern-ecommerce-website.png",
      description: "Full-stack e-commerce solution with payment integration",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "mobile",
      image: "/mobile-banking-app.png",
      description: "Secure mobile banking application with biometric authentication",
      technologies: ["React Native", "Firebase", "Redux"],
      link: "#",
    },
    {
      id: 3,
      title: "Brand Identity Design",
      category: "design",
      image: "/brand-identity-design-mockup.jpg",
      description: "Complete brand identity package for tech startup",
      technologies: ["Figma", "Adobe Creative Suite"],
      link: "#",
    },
    {
      id: 4,
      title: "Data Analytics Dashboard",
      category: "web",
      image: "/analytics-dashboard.png",
      description: "Real-time analytics dashboard for business intelligence",
      technologies: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      link: "#",
    },
    {
      id: 5,
      title: "Food Delivery App",
      category: "mobile",
      image: "/food-delivery-app.png",
      description: "On-demand food delivery platform with real-time tracking",
      technologies: ["Flutter", "Firebase", "Google Maps API"],
      link: "#",
    },
    {
      id: 6,
      title: "Corporate Website",
      category: "web",
      image: "/corporate-business-website.png",
      description: "Professional corporate website with CMS integration",
      technologies: ["Next.js", "Tailwind CSS", "Sanity CMS"],
      link: "#",
    },
  ]

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "web", name: "Web Development" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "design", name: "Design" },
  ]

  const filteredProjects =
    selectedCategory === "all" ? projects : projects.filter((project) => project.category === selectedCategory)

  const handleProjectClick = (project) => {
    addNotification(`Viewing ${project.title} details`, "info")
  }

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
                Our Creative
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary block">
                  Portfolio
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl animate-slide-up">
                Discover our diverse range of successful projects across web development, mobile applications,
                and innovative design solutions that drive business growth.
              </p>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 flex items-center justify-center">
                <svg className="w-96 h-96" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background gradient circles */}
                  <defs>
                    <linearGradient id="portfolioPrimaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                    </linearGradient>
                    <linearGradient id="portfolioSecondaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background orbs */}
                  <circle cx="150" cy="150" r="80" fill="url(#portfolioPrimaryGrad)" className="animate-pulse" />
                  <circle cx="280" cy="200" r="60" fill="url(#portfolioSecondaryGrad)" className="animate-pulse" style={{animationDelay: '1s'}} />
                  <circle cx="200" cy="300" r="40" fill="hsl(var(--accent))" fillOpacity="0.4" className="animate-pulse" style={{animationDelay: '2s'}} />
                  
                  {/* Central portfolio showcase */}
                  <g className="animate-bounce" style={{ animationDuration: "6s" }}>
                    {/* Main project display */}
                    <rect x="160" y="150" width="120" height="80" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
                    
                    {/* Project preview mockup */}
                    <rect x="170" y="160" width="100" height="60" rx="4" fill="hsl(var(--background))" />
                    <rect x="175" y="165" width="90" height="3" rx="1" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <rect x="175" y="175" width="60" height="15" rx="2" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="175" y="195" width="80" height="8" rx="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
                    <rect x="175" y="208" width="50" height="8" rx="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.3" />
                    
                    {/* Project stats/metrics */}
                    <circle cx="250" cy="200" r="12" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <text x="250" y="205" textAnchor="middle" fill="hsl(var(--background))" fontSize="8" fontWeight="bold">+</text>
                  </g>
                  
                  {/* Floating project cards */}
                  <g className="animate-bounce" style={{ animationDuration: "4s", animationDelay: "0.5s" }}>
                    <rect x="90" y="90" width="40" height="50" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <rect x="95" y="100" width="30" height="2" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="95" y="108" width="20" height="8" fill="hsl(var(--secondary))" fillOpacity="0.4" />
                    <rect x="95" y="120" width="25" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
                    <rect x="95" y="125" width="18" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.3" />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "5s", animationDelay: "1s" }}>
                    <rect x="320" y="270" width="35" height="45" rx="5" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <rect x="325" y="280" width="25" height="2" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <rect x="325" y="288" width="15" height="8" fill="hsl(var(--primary))" fillOpacity="0.4" />
                    <rect x="325" y="300" width="20" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
                    <rect x="325" y="305" width="12" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.3" />
                  </g>
                  
                  {/* Mobile device showcase */}
                  <g className="animate-bounce" style={{ animationDuration: "7s", animationDelay: "1.5s" }}>
                    <rect x="300" y="100" width="25" height="45" rx="6" fill="hsl(var(--foreground))" fillOpacity="0.9" />
                    <rect x="303" y="108" width="19" height="30" rx="2" fill="hsl(var(--background))" />
                    <rect x="305" y="112" width="15" height="1" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="305" y="117" width="10" height="4" fill="hsl(var(--secondary))" fillOpacity="0.4" />
                    <rect x="305" y="125" width="12" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.3" />
                    <circle cx="312" cy="140" r="2" fill="hsl(var(--primary))" fillOpacity="0.5" />
                  </g>
                  
                  {/* Connection lines representing project flow */}
                  <g stroke="hsl(var(--primary))" strokeOpacity="0.3" strokeWidth="2" className="animate-pulse">
                    <path d="M220 200L115 115" strokeDasharray="4,4" />
                    <path d="M220 200L337 292" strokeDasharray="4,4" />
                    <path d="M220 180L312 130" strokeDasharray="4,4" />
                  </g>
                  
                  {/* Innovation symbols */}
                  <g className="animate-spin" style={{ animationDuration: "20s" }}>
                    <circle cx="70" cy="250" r="15" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <path d="M65 245L75 245M70 240L70 250M67 247L73 253M73 247L67 253" stroke="hsl(var(--background))" strokeWidth="2" />
                  </g>
                  
                  <g className="animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }}>
                    <circle cx="350" cy="50" r="12" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <polygon points="350,45 353,52 350,55 347,52" fill="hsl(var(--background))" />
                  </g>
                  
                  {/* Creative elements - design tools */}
                  <g className="animate-pulse" style={{ animationDelay: "2s" }}>
                    <circle cx="80" cy="320" r="8" fill="hsl(var(--primary))" fillOpacity="0.7" />
                    <rect x="76" y="316" width="8" height="8" fill="hsl(var(--background))" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Explore Our Work</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-12">
              Browse through our diverse portfolio of successful projects across different technologies and industries.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:shadow-md"
                }`}
              >
                {category.name}
              </button>
            ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-primary/50"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgMTIwSDE1MFYxNDBIMTc1VjEyMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTIyNSAxMjBIMjAwVjE0MEgyMjVWMTIwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMjc1IDEyMEgyNTBWMTQwSDI3NVYxMjBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0xNzUgMTUwSDE1MFYxNzBIMTc1VjE1MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTIyNSAxNTBIMjAwVjE3MEgyMjVWMTUwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMjc1IDE1MEgyNTBWMTcwSDI3NVYxNTBaIiBmaWxsPSIjOUNBM0FGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTkwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPlByb2plY3QgSW1hZ2U8L3RleHQ+Cjwvc3ZnPg=="
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <button
                      onClick={() => handleProjectClick(project)}
                      className="bg-white text-primary px-8 py-3 rounded-xl font-semibold hover:bg-white/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      View Details
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-lg hover:bg-primary/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Create Something Amazing?</h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">Let's collaborate to bring your vision to life with cutting-edge technology and innovative design solutions.</p>
          <button
            onClick={() => addNotification({type: "success", message: "Redirecting to contact page..."})}
            className="bg-white text-primary px-10 py-4 rounded-xl font-semibold hover:bg-white/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Start Your Project
          </button>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
