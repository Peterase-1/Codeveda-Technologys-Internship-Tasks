"use client"

import { useState } from "react"
import { useApp } from "../context/AppContext"

const Portfolio = () => {
  const { addNotification } = useApp()
  const [selectedCategory, setSelectedCategory] = useState("all")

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
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Our Portfolio</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our diverse range of successful projects across web development, mobile applications, and design
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-muted text-muted-foreground hover:bg-primary/10"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => handleProjectClick(project)}
                      className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-medium hover:bg-primary/90 transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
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
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 opacity-90">Let's discuss how we can bring your vision to life</p>
          <button
            onClick={() => addNotification("Redirecting to contact page...", "success")}
            className="bg-background text-foreground px-8 py-3 rounded-full font-medium hover:bg-background/90 transition-colors"
          >
            Get In Touch
          </button>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
