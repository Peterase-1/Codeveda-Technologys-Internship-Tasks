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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="animate-fade-in">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-6">About NexusLab</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We are a cutting-edge technology company specializing in AI-driven solutions, cloud architecture, and
              next-generation software development.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-card p-8 rounded-2xl border border-border">
              <h2 className="text-3xl font-semibold mb-6 text-foreground">Our Mission</h2>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                At NexusLab, we bridge the gap between innovative technology and practical business solutions. Our team
                of expert engineers, data scientists, and cloud architects work together to create transformative
                digital experiences.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We believe in the power of emerging technologies like AI, machine learning, blockchain, and quantum
                computing to solve complex real-world problems and drive sustainable growth.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <h2 className="text-3xl font-semibold mb-6 text-foreground">Our Vision</h2>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                To become the leading technology partner for businesses seeking to leverage artificial intelligence,
                cloud computing, and advanced software engineering to achieve unprecedented growth and efficiency.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We envision a future where intelligent systems seamlessly integrate with human creativity to unlock new
                possibilities and drive innovation across all industries.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
                <svg className="w-8 h-8 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                Core Technologies
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-4"></span>
                  Artificial Intelligence & Machine Learning
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-secondary rounded-full mr-4"></span>
                  Cloud-Native Architecture (AWS, Azure, GCP)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                  Microservices & Containerization
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-4"></span>
                  Blockchain & Distributed Systems
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-secondary rounded-full mr-4"></span>
                  DevOps & Infrastructure as Code
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                  Quantum Computing Research
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-secondary/10 to-accent/10 p-8 rounded-2xl border border-secondary/20">
              <h3 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
                <svg className="w-8 h-8 text-secondary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Innovation Areas
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-secondary rounded-full mr-4"></span>
                  Generative AI & Large Language Models
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                  Computer Vision & Neural Networks
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-4"></span>
                  Edge Computing & IoT Solutions
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-secondary rounded-full mr-4"></span>
                  Cybersecurity & Zero-Trust Architecture
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                  Real-time Data Processing
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-4"></span>
                  Augmented & Virtual Reality
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border text-center">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">Current Application State</h3>
            <p className="text-muted-foreground mb-4">
              This React SPA demonstrates our modern development capabilities with real-time state management.
            </p>
            <p className="text-muted-foreground">
              Active page:{" "}
              <span className="font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{currentPage}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
