"use client"

import { useApp } from "../context/AppContext"
import { useEffect } from "react"

function Services() {
  const { addNotification } = useApp()

  useEffect(() => {
    addNotification({
      type: "info",
      message: "Exploring our comprehensive services",
    })
  }, [addNotification])

  const services = [
    {
      title: "Web Application Development",
      description: "Custom web applications built with modern frameworks like React, Vue, and Angular.",
      features: ["Responsive Design", "Progressive Web Apps", "Real-time Features", "API Integration"],
      price: "Starting at $15,000",
      icon: "🌐",
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      features: ["Native Performance", "Cross-platform", "App Store Optimization", "Push Notifications"],
      price: "Starting at $25,000",
      icon: "📱",
    },
    {
      title: "E-commerce Solutions",
      description: "Complete e-commerce platforms with payment processing and inventory management.",
      features: ["Payment Gateway", "Inventory Management", "Analytics Dashboard", "SEO Optimization"],
      price: "Starting at $20,000",
      icon: "🛒",
    },
    {
      title: "Cloud Infrastructure",
      description: "Scalable cloud solutions with automated deployment and monitoring.",
      features: ["Auto Scaling", "Load Balancing", "24/7 Monitoring", "Backup & Recovery"],
      price: "Starting at $5,000/month",
      icon: "☁️",
    },
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to grow your online presence.",
      features: ["SEO Optimization", "Social Media Marketing", "Content Strategy", "Analytics & Reporting"],
      price: "Starting at $3,000/month",
      icon: "📈",
    },
    {
      title: "Consulting & Strategy",
      description: "Expert consultation to help you make the right technology decisions.",
      features: ["Technology Assessment", "Digital Strategy", "Architecture Planning", "Team Training"],
      price: "Starting at $200/hour",
      icon: "💡",
    },
  ]

  return (
    <div className="page-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-6 animate-fade-in">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-slide-up">
            We offer comprehensive digital solutions to help your business thrive in the modern marketplace. From web
            development to digital marketing, we've got you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl border border-border hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-primary mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="border-t border-border pt-4">
                <p className="text-lg font-semibold text-primary">{service.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Need a Custom Solution?</h2>
          <p className="text-muted-foreground mb-8">
            Every business is unique. Let's discuss your specific requirements and create a tailored solution.
          </p>
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
            Request Custom Quote
          </button>
        </div>
      </div>
    </div>
  )
}

export default Services
