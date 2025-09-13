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
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6 animate-fade-in">
                ⚡ Comprehensive Digital Solutions
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
                Our Expert
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary block">
                  Services
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl animate-slide-up">
                Comprehensive digital solutions designed to propel your business forward. From cutting-edge development
                to strategic consulting, we deliver results that matter.
              </p>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 flex items-center justify-center">
                <svg className="w-96 h-96" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background gradient circles */}
                  <defs>
                    <linearGradient id="servicesPrimaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                    </linearGradient>
                    <linearGradient id="servicesSecondaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background orbs */}
                  <circle cx="150" cy="150" r="80" fill="url(#servicesPrimaryGrad)" className="animate-pulse" />
                  <circle cx="280" cy="200" r="60" fill="url(#servicesSecondaryGrad)" className="animate-pulse" style={{animationDelay: '1s'}} />
                  <circle cx="200" cy="300" r="40" fill="hsl(var(--accent))" fillOpacity="0.4" className="animate-pulse" style={{animationDelay: '2s'}} />
                  
                  {/* Central services hub */}
                  <g className="animate-bounce" style={{ animationDuration: "6s" }}>
                    {/* Central hub */}
                    <circle cx="200" cy="200" r="35" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="3" />
                    <circle cx="200" cy="200" r="20" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <circle cx="200" cy="200" r="12" fill="hsl(var(--background))" />
                    <circle cx="200" cy="200" r="6" fill="hsl(var(--primary))" />
                  </g>
                  
                  {/* Service nodes around the hub */}
                  <g className="animate-bounce" style={{ animationDuration: "4s", animationDelay: "0.5s" }}>
                    {/* Web Development */}
                    <circle cx="120" cy="120" r="18" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
                    <rect x="113" y="113" width="14" height="14" rx="2" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="115" y="115" width="10" height="1" fill="hsl(var(--background))" />
                    <rect x="115" y="118" width="8" height="1" fill="hsl(var(--background))" />
                    <rect x="115" y="121" width="6" height="1" fill="hsl(var(--background))" />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "5s", animationDelay: "1s" }}>
                    {/* Mobile Development */}
                    <circle cx="280" cy="120" r="18" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
                    <rect x="275" y="113" width="10" height="14" rx="2" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="277" y="116" width="6" height="8" rx="1" fill="hsl(var(--background))" />
                    <circle cx="280" cy="125" r="1" fill="hsl(var(--secondary))" />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "4.5s", animationDelay: "1.5s" }}>
                    {/* Cloud Services */}
                    <circle cx="320" cy="280" r="18" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
                    <path
                      d="M310 280C310 276 313 273 317 273C318 271 321 270 324 270C327 270 330 272 331 275C333 275 335 277 335 280C335 283 333 285 331 285H317C313 285 310 283 310 280Z"
                      fill="hsl(var(--accent))"
                      fillOpacity="0.6"
                    />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "5.5s", animationDelay: "2s" }}>
                    {/* Analytics */}
                    <circle cx="80" cy="280" r="18" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
                    <rect x="75" y="278" width="2" height="8" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="78" y="275" width="2" height="11" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="81" y="280" width="2" height="6" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <rect x="84" y="276" width="2" height="10" fill="hsl(var(--primary))" fillOpacity="0.4" />
                  </g>
                  
                  {/* Connection lines */}
                  <g stroke="hsl(var(--primary))" strokeOpacity="0.3" strokeWidth="2" className="animate-pulse">
                    <path d="M200 200L120 120" strokeDasharray="4,4" />
                    <path d="M200 200L280 120" strokeDasharray="4,4" />
                    <path d="M200 200L320 280" strokeDasharray="4,4" />
                    <path d="M200 200L80 280" strokeDasharray="4,4" />
                  </g>
                  
                  {/* Floating service icons */}
                  <g className="animate-spin" style={{ animationDuration: "20s" }}>
                    <circle cx="350" cy="50" r="12" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="346" y="46" width="8" height="8" rx="1" fill="hsl(var(--background))" />
                  </g>
                  
                  <g className="animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }}>
                    <circle cx="50" cy="50" r="10" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <polygon points="50,46 52,52 50,54 48,52" fill="hsl(var(--background))" />
                  </g>
                  
                  {/* Service quality indicators */}
                  <g className="animate-pulse" style={{ animationDelay: "1s" }}>
                    <circle cx="370" cy="180" r="8" fill="hsl(var(--primary))" fillOpacity="0.7" />
                    <path d="M367 177L371 177M369 175L369 179M368 178L370 180M370 178L368 180" stroke="hsl(var(--background))" strokeWidth="1" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-card/30">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-card to-card/50 p-8 rounded-3xl border border-border hover:border-primary/30 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 relative overflow-hidden"
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 mr-4">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-8 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                  {service.description}
                </p>

                <div className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center group-hover:translate-x-1 transition-transform duration-300" style={{transitionDelay: `${featureIndex * 50}ms`}}>
                      <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center mr-3 group-hover:bg-primary/20 transition-colors duration-300">
                        <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border/50 pt-6">
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-primary">{service.price}</p>
                    <button className="px-4 py-2 bg-primary/10 text-primary rounded-xl font-medium hover:bg-primary hover:text-white transition-all duration-300 text-sm group-hover:scale-105">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Development Process</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We follow a proven methodology to ensure your project is delivered on time, within budget, and exceeds expectations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "We analyze your requirements and define project scope" },
              { step: "02", title: "Planning", description: "Strategic planning and architecture design phase" },
              { step: "03", title: "Development", description: "Agile development with regular progress updates" },
              { step: "04", title: "Deployment", description: "Testing, optimization, and successful project launch" }
            ].map((phase, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-lg">{phase.step}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{phase.title}</h3>
                <p className="text-muted-foreground text-sm">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            Every business is unique. Let's discuss your specific requirements and create a tailored solution that drives real results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => addNotification({type: "success", message: "Quote request submitted successfully!"})}
              className="bg-white text-primary px-10 py-4 rounded-xl font-semibold hover:bg-white/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              Request Custom Quote
            </button>
            <button 
              onClick={() => addNotification({type: "info", message: "Consultation scheduled! We'll contact you soon."})}
              className="border-2 border-white text-white px-10 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
