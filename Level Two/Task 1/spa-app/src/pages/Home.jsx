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
                  {/* Base platform */}
                  <path
                    d="M200 320L120 280L120 240L200 200L280 240L280 280L200 320Z"
                    fill="hsl(var(--primary))"
                    fillOpacity="0.8"
                  />
                  <path
                    d="M200 200L280 240L280 200L200 160L120 200L120 240L200 200Z"
                    fill="hsl(var(--primary))"
                    fillOpacity="0.6"
                  />

                  {/* Second platform */}
                  <path
                    d="M200 260L140 230L140 200L200 170L260 200L260 230L200 260Z"
                    fill="hsl(var(--secondary))"
                    fillOpacity="0.8"
                  />
                  <path
                    d="M200 170L260 200L260 170L200 140L140 170L140 200L200 170Z"
                    fill="hsl(var(--secondary))"
                    fillOpacity="0.6"
                  />

                  {/* Top platform */}
                  <path
                    d="M200 200L160 180L160 160L200 140L240 160L240 180L200 200Z"
                    fill="hsl(var(--accent))"
                    fillOpacity="0.8"
                  />
                  <path
                    d="M200 140L240 160L240 140L200 120L160 140L160 160L200 140Z"
                    fill="hsl(var(--accent))"
                    fillOpacity="0.6"
                  />

                  {/* Laptop on base platform */}
                  <rect x="170" y="250" width="60" height="40" rx="4" fill="hsl(var(--foreground))" fillOpacity="0.8" />
                  <rect x="175" y="255" width="50" height="30" rx="2" fill="hsl(var(--primary))" fillOpacity="0.3" />

                  {/* Code blocks on laptop screen */}
                  <rect x="180" y="260" width="15" height="3" fill="hsl(var(--primary))" />
                  <rect x="180" y="265" width="25" height="3" fill="hsl(var(--secondary))" />
                  <rect x="180" y="270" width="20" height="3" fill="hsl(var(--accent))" />

                  {/* Gaming controller */}
                  <ellipse cx="250" cy="270" rx="20" ry="12" fill="hsl(var(--foreground))" fillOpacity="0.7" />
                  <circle cx="245" cy="268" r="3" fill="hsl(var(--primary))" />
                  <circle cx="255" cy="268" r="3" fill="hsl(var(--secondary))" />

                  {/* Mobile device on second platform */}
                  <rect x="185" y="190" width="30" height="50" rx="6" fill="hsl(var(--foreground))" fillOpacity="0.8" />
                  <rect x="190" y="195" width="20" height="35" rx="2" fill="hsl(var(--primary))" fillOpacity="0.4" />

                  {/* Cloud icons floating */}
                  <path
                    d="M120 120C120 115 124 111 129 111C131 108 135 106 139 106C144 106 148 109 150 113C153 113 156 116 156 120C156 124 153 127 150 127H129C124 127 120 124 120 120Z"
                    fill="hsl(var(--primary))"
                    fillOpacity="0.6"
                    className="animate-pulse"
                  />

                  <path
                    d="M280 100C280 96 283 93 287 93C289 91 292 90 295 90C299 90 302 92 304 95C306 95 308 97 308 100C308 103 306 105 304 105H287C283 105 280 103 280 100Z"
                    fill="hsl(var(--secondary))"
                    fillOpacity="0.6"
                    className="animate-pulse"
                    style={{ animationDelay: "1s" }}
                  />

                  {/* Data visualization elements */}
                  <circle cx="320" cy="180" r="8" fill="hsl(var(--primary))" fillOpacity="0.7" />
                  <circle cx="330" cy="170" r="6" fill="hsl(var(--secondary))" fillOpacity="0.7" />
                  <circle cx="340" cy="185" r="4" fill="hsl(var(--accent))" fillOpacity="0.7" />
                  <path d="M320 180L330 170L340 185" stroke="hsl(var(--primary))" strokeWidth="2" strokeOpacity="0.5" />

                  {/* Floating tech icons */}
                  <g className="animate-bounce" style={{ animationDuration: "3s", animationDelay: "0.5s" }}>
                    <rect x="80" y="200" width="16" height="16" rx="2" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <path d="M84 204L92 208L88 212L84 208V204Z" fill="hsl(var(--background))" />
                  </g>

                  <g className="animate-bounce" style={{ animationDuration: "3s", animationDelay: "1.5s" }}>
                    <circle cx="350" cy="250" r="12" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <path
                      d="M346 246L354 246M350 242L350 250M347 247L353 253M353 247L347 253"
                      stroke="hsl(var(--background))"
                      strokeWidth="1.5"
                    />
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
