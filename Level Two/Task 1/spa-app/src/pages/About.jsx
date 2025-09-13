"use client"

import { useApp } from "../context/AppContext"
import { useEffect } from "react"

function About() {
  const { addNotification, currentPage } = useApp()

  useEffect(() => {
    addNotification({
      type: "info",
      message: "Learn about NexusLab's innovative approach",
    })
  }, [addNotification])

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6 animate-fade-in">
                🚀 Innovation & Excellence Since 2020
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
                About
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary block">
                  NexusLab
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl animate-slide-up">
                We are a cutting-edge technology company specializing in AI-driven solutions, cloud architecture, and
                next-generation software development transforming businesses worldwide.
              </p>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 flex items-center justify-center">
                <svg className="w-96 h-96" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background gradient circles */}
                  <defs>
                    <linearGradient id="aboutPrimaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                    </linearGradient>
                    <linearGradient id="aboutSecondaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background orbs */}
                  <circle cx="150" cy="150" r="80" fill="url(#aboutPrimaryGrad)" className="animate-pulse" />
                  <circle cx="280" cy="200" r="60" fill="url(#aboutSecondaryGrad)" className="animate-pulse" style={{animationDelay: '1s'}} />
                  <circle cx="200" cy="300" r="40" fill="hsl(var(--accent))" fillOpacity="0.4" className="animate-pulse" style={{animationDelay: '2s'}} />
                  
                  {/* Central company representation */}
                  <g className="animate-bounce" style={{ animationDuration: "6s" }}>
                    {/* Company building/structure */}
                    <rect x="180" y="150" width="80" height="100" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
                    
                    {/* Windows/floors */}
                    <rect x="190" y="160" width="12" height="12" rx="2" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="210" y="160" width="12" height="12" rx="2" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="230" y="160" width="12" height="12" rx="2" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    
                    <rect x="190" y="180" width="12" height="12" rx="2" fill="hsl(var(--secondary))" fillOpacity="0.5" />
                    <rect x="210" y="180" width="12" height="12" rx="2" fill="hsl(var(--primary))" fillOpacity="0.7" />
                    <rect x="230" y="180" width="12" height="12" rx="2" fill="hsl(var(--accent))" fillOpacity="0.5" />
                    
                    <rect x="190" y="200" width="12" height="12" rx="2" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <rect x="210" y="200" width="12" height="12" rx="2" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="230" y="200" width="12" height="12" rx="2" fill="hsl(var(--primary))" fillOpacity="0.5" />
                    
                    {/* Company logo/emblem */}
                    <circle cx="220" cy="230" r="12" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <circle cx="220" cy="230" r="6" fill="hsl(var(--background))" />
                    <circle cx="220" cy="230" r="3" fill="hsl(var(--primary))" />
                  </g>
                  
                  {/* Floating innovation elements */}
                  <g className="animate-bounce" style={{ animationDuration: "4s", animationDelay: "0.5s" }}>
                    {/* Light bulb - innovation */}
                    <circle cx="100" cy="100" r="15" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <circle cx="100" cy="95" r="8" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="98" y="103" width="4" height="6" rx="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.6" />
                    <path d="M95 90L100 85L105 90" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "5s", animationDelay: "1s" }}>
                    {/* Gear - engineering */}
                    <circle cx="320" cy="120" r="16" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <circle cx="320" cy="120" r="8" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <circle cx="320" cy="120" r="4" fill="hsl(var(--background))" />
                    <rect x="318" y="108" width="4" height="6" rx="1" fill="hsl(var(--secondary))" fillOpacity="0.4" />
                    <rect x="318" y="126" width="4" height="6" rx="1" fill="hsl(var(--secondary))" fillOpacity="0.4" />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "7s", animationDelay: "1.5s" }}>
                    {/* Team/people icon */}
                    <circle cx="80" cy="280" r="18" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <circle cx="75" cy="275" r="4" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <circle cx="85" cy="275" r="4" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <path d="M70 285C70 282 72 280 75 280C78 280 80 282 80 285" fill="hsl(var(--accent))" fillOpacity="0.4" />
                    <path d="M80 285C80 282 82 280 85 280C88 280 90 282 90 285" fill="hsl(var(--primary))" fillOpacity="0.4" />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "6s", animationDelay: "2s" }}>
                    {/* Target/goal icon */}
                    <circle cx="340" cy="300" r="16" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <circle cx="340" cy="300" r="10" fill="hsl(var(--primary))" fillOpacity="0.3" />
                    <circle cx="340" cy="300" r="6" fill="hsl(var(--secondary))" fillOpacity="0.5" />
                    <circle cx="340" cy="300" r="3" fill="hsl(var(--accent))" fillOpacity="0.7" />
                  </g>
                  
                  {/* Connection lines representing collaboration */}
                  <g stroke="hsl(var(--primary))" strokeOpacity="0.3" strokeWidth="2" className="animate-pulse">
                    <path d="M220 200L100 115" strokeDasharray="4,4" />
                    <path d="M220 200L320 135" strokeDasharray="4,4" />
                    <path d="M220 220L95 280" strokeDasharray="4,4" />
                    <path d="M220 220L340 300" strokeDasharray="4,4" />
                  </g>
                  
                  {/* Orbiting quality symbols */}
                  <g className="animate-spin" style={{ animationDuration: "20s" }}>
                    <circle cx="360" cy="200" r="8" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <path d="M357 197L361 197M359 195L359 199M358 198L360 200M360 198L358 200" stroke="hsl(var(--background))" strokeWidth="1" />
                  </g>
                  
                  <g className="animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }}>
                    <circle cx="40" cy="200" r="6" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <text x="40" y="204" textAnchor="middle" fill="hsl(var(--background))" fontSize="6" fontWeight="bold">∞</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="animate-fade-in">

          {/* Mission & Vision Cards */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <div className="group bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-3xl border border-primary/20 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
              </div>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                At NexusLab, we bridge the gap between innovative technology and practical business solutions. Our team
                of expert engineers, data scientists, and cloud architects work together to create transformative
                digital experiences that drive real results.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We believe in the power of emerging technologies like AI, machine learning, blockchain, and quantum
                computing to solve complex real-world problems and drive sustainable growth for businesses worldwide.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-secondary/5 to-secondary/10 p-8 rounded-3xl border border-secondary/20 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-foreground">Our Vision</h2>
              </div>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                To become the leading technology partner for businesses seeking to leverage artificial intelligence,
                cloud computing, and advanced software engineering to achieve unprecedented growth and efficiency.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We envision a future where intelligent systems seamlessly integrate with human creativity to unlock new
                possibilities and drive innovation across all industries globally.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <section className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-3xl p-8 mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Impact in Numbers</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These numbers reflect our commitment to excellence and the trust our clients place in us.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">150+</div>
                <div className="text-muted-foreground font-medium">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">50+</div>
                <div className="text-muted-foreground font-medium">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">4+</div>
                <div className="text-muted-foreground font-medium">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">99%</div>
                <div className="text-muted-foreground font-medium">Client Satisfaction</div>
              </div>
            </div>
          </section>

          {/* Technologies Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-3xl border border-primary/20 hover:shadow-xl transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center">
                <div className="w-10 h-10 bg-primary/20 rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                Core Technologies
              </h3>
              <div className="space-y-4">
                {[
                  'Artificial Intelligence & Machine Learning',
                  'Cloud-Native Architecture (AWS, Azure, GCP)',
                  'Microservices & Containerization',
                  'Blockchain & Distributed Systems',
                  'DevOps & Infrastructure as Code',
                  'Quantum Computing Research'
                ].map((tech, index) => (
                  <div key={index} className="flex items-center group">
                    <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary/5 to-secondary/10 p-8 rounded-3xl border border-secondary/20 hover:shadow-xl transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center">
                <div className="w-10 h-10 bg-secondary/20 rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                Innovation Areas
              </h3>
              <div className="space-y-4">
                {[
                  'Generative AI & Large Language Models',
                  'Computer Vision & Neural Networks',
                  'Edge Computing & IoT Solutions',
                  'Cybersecurity & Zero-Trust Architecture',
                  'Real-time Data Processing',
                  'Augmented & Virtual Reality'
                ].map((area, index) => (
                  <div key={index} className="flex items-center group">
                    <div className="w-8 h-8 bg-secondary/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-secondary/20 transition-colors">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team Values */}
          <section className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-3xl p-8 mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These core values guide everything we do and shape how we work with our clients and each other.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Excellence</h3>
                <p className="text-muted-foreground">We strive for perfection in every project, delivering solutions that exceed expectations.</p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-secondary/10 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Innovation</h3>
                <p className="text-muted-foreground">We embrace cutting-edge technologies to create groundbreaking solutions.</p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Collaboration</h3>
                <p className="text-muted-foreground">We work closely with our clients as partners to achieve shared success.</p>
              </div>
            </div>
          </section>

          {/* Current App State - More subtle */}
          <div className="bg-card/50 p-6 rounded-2xl border border-border/50 text-center">
            <div className="flex items-center justify-center mb-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm text-muted-foreground font-medium">Live Application Status</span>
            </div>
            <p className="text-muted-foreground text-sm mb-2">
              This React SPA demonstrates our modern development capabilities with real-time state management.
            </p>
            <div className="inline-flex items-center text-sm">
              <span className="text-muted-foreground">Current page:</span>
              <span className="font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full ml-2 text-xs">{currentPage}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
