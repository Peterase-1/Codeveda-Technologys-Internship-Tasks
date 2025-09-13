"use client"

import { useApp } from "../context/AppContext"
import { useEffect } from "react"
import { Link } from "react-router-dom"

function Home() {
  const { addNotification } = useApp()

  useEffect(() => {
    addNotification({
      type: "success",
      message: "Welcome to NexusLab - Where Innovation Meets Technology!",
    })
  }, [addNotification])

  return (
    <div className="page-transition">
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
                Building the
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary block">
                  Future of Tech
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl animate-slide-up">
                We craft cutting-edge software solutions, AI-powered applications, and scalable cloud architectures that
                transform businesses and drive digital innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
                <Link
                  to="/services"
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Explore Solutions
                </Link>
                <Link
                  to="/portfolio"
                  className="border-2 border-primary text-primary px-8 py-4 rounded-xl font-semibold hover:bg-primary/10 transition-all duration-300 transform hover:scale-105"
                >
                  View Projects
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 flex items-center justify-center">
                <svg className="w-96 h-96" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background gradient circles */}
                  <defs>
                    <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                    </linearGradient>
                    <linearGradient id="secondaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background orbs */}
                  <circle cx="150" cy="150" r="80" fill="url(#primaryGrad)" className="animate-pulse" />
                  <circle cx="280" cy="200" r="60" fill="url(#secondaryGrad)" className="animate-pulse" style={{animationDelay: '1s'}} />
                  <circle cx="200" cy="300" r="40" fill="hsl(var(--accent))" fillOpacity="0.4" className="animate-pulse" style={{animationDelay: '2s'}} />
                  
                  {/* Central device - Modern laptop */}
                  <g className="animate-bounce" style={{ animationDuration: "6s" }}>
                    <rect x="160" y="180" width="80" height="50" rx="4" fill="hsl(var(--foreground))" fillOpacity="0.9" />
                    <rect x="165" y="185" width="70" height="40" rx="2" fill="hsl(var(--background))" />
                    
                    {/* Screen content - Code editor */}
                    <rect x="170" y="190" width="60" height="2" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <rect x="170" y="195" width="45" height="2" fill="hsl(var(--secondary))" fillOpacity="0.8" />
                    <rect x="170" y="200" width="55" height="2" fill="hsl(var(--accent))" fillOpacity="0.8" />
                    <rect x="170" y="205" width="35" height="2" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="170" y="210" width="50" height="2" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="170" y="215" width="40" height="2" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    
                    {/* Laptop base */}
                    <rect x="155" y="230" width="90" height="8" rx="4" fill="hsl(var(--foreground))" fillOpacity="0.8" />
                  </g>
                  
                  {/* Floating mobile device */}
                  <g className="animate-bounce" style={{ animationDuration: "4s", animationDelay: "0.5s" }}>
                    <rect x="300" y="120" width="35" height="60" rx="8" fill="hsl(var(--foreground))" fillOpacity="0.9" />
                    <rect x="305" y="130" width="25" height="40" rx="2" fill="hsl(var(--background))" />
                    <circle cx="317" cy="175" r="3" fill="hsl(var(--foreground))" fillOpacity="0.6" />
                    
                    {/* App icons on mobile */}
                    <rect x="310" y="135" width="6" height="6" rx="1" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <rect x="319" y="135" width="6" height="6" rx="1" fill="hsl(var(--secondary))" fillOpacity="0.8" />
                    <rect x="310" y="144" width="6" height="6" rx="1" fill="hsl(var(--accent))" fillOpacity="0.8" />
                    <rect x="319" y="144" width="6" height="6" rx="1" fill="hsl(var(--primary))" fillOpacity="0.6" />
                  </g>
                  
                  {/* Floating cloud/server icons */}
                  <g className="animate-bounce" style={{ animationDuration: "5s", animationDelay: "1s" }}>
                    <path
                      d="M80 160C80 155 84 151 89 151C91 148 95 146 99 146C104 146 108 149 110 153C113 153 116 156 116 160C116 164 113 167 110 167H89C84 167 80 164 80 160Z"
                      fill="hsl(var(--primary))"
                      fillOpacity="0.7"
                    />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "5s", animationDelay: "2s" }}>
                    <path
                      d="M330 280C330 276 333 273 337 273C339 271 342 270 345 270C349 270 352 272 354 275C356 275 358 277 358 280C358 283 356 285 354 285H337C333 285 330 283 330 280Z"
                      fill="hsl(var(--secondary))"
                      fillOpacity="0.7"
                    />
                  </g>
                  
                  {/* Connection lines/network */}
                  <g stroke="hsl(var(--primary))" strokeOpacity="0.3" strokeWidth="2" className="animate-pulse">
                    <path d="M200 200L300 140" strokeDasharray="5,5" />
                    <path d="M200 200L100 160" strokeDasharray="5,5" />
                    <path d="M200 200L340 280" strokeDasharray="5,5" />
                  </g>
                  
                  {/* Floating tech symbols */}
                  <g className="animate-spin" style={{ animationDuration: "20s" }}>
                    <circle cx="120" cy="100" r="12" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <path d="M116 96L124 96M120 92L120 100M117 97L123 103M123 97L117 103" stroke="hsl(var(--background))" strokeWidth="1.5" />
                  </g>
                  
                  <g className="animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }}>
                    <circle cx="350" cy="80" r="10" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <rect x="347" y="77" width="6" height="6" fill="hsl(var(--background))" />
                  </g>
                  
                  {/* Data/AI visualization elements */}
                  <g className="animate-pulse" style={{ animationDelay: "0.5s" }}>
                    <circle cx="70" cy="280" r="6" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <circle cx="85" cy="270" r="4" fill="hsl(var(--secondary))" fillOpacity="0.8" />
                    <circle cx="90" cy="290" r="3" fill="hsl(var(--accent))" fillOpacity="0.8" />
                    <path d="M70 280L85 270L90 290" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose NexusLab?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We leverage cutting-edge technologies and innovative methodologies to deliver exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-card p-8 rounded-2xl border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-primary/50">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Lightning Performance</h3>
              <p className="text-muted-foreground">
                Optimized architectures and advanced caching strategies ensure blazing-fast user experiences across all
                platforms.
              </p>
            </div>

            <div className="group bg-card p-8 rounded-2xl border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-primary/50">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">AI-Powered Security</h3>
              <p className="text-muted-foreground">
                Advanced machine learning algorithms and zero-trust architecture protect your data with military-grade
                encryption.
              </p>
            </div>

            <div className="group bg-card p-8 rounded-2xl border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-primary/50">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Cloud-Native Scale</h3>
              <p className="text-muted-foreground">
                Microservices architecture and auto-scaling infrastructure handle millions of users with zero downtime.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO, InnovateNow",
                content:
                  "NexusLab transformed our outdated system into a modern, efficient platform. Our productivity increased by 300%.",
                rating: 5,
              },
              {
                name: "Michael Chen",
                role: "CTO, DataFlow Systems",
                content:
                  "The team's expertise in modern web technologies is unmatched. They delivered exactly what we needed, on time and on budget.",
                rating: 5,
              },
              {
                name: "Emily Rodriguez",
                role: "Founder, GreenTech Solutions",
                content:
                  "Working with NexusLab was a game-changer. Their attention to detail and commitment to quality is exceptional.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-card p-6 rounded-xl border border-border">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Innovate?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's build the next generation of technology solutions together.
          </p>
          <Link
            to="/contact"
            className="bg-gradient-to-r from-primary to-secondary text-white px-10 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
