"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useApp } from "../context/AppContext"

const Blog = () => {
  const { addNotification } = useApp()
  const [selectedCategory, setSelectedCategory] = useState("all")
  
  useEffect(() => {
    addNotification({
      type: "success",
      message: "Welcome to our Blog - Discover insights and innovations!",
    })
  }, [addNotification])

  const blogPosts = [
    {
      id: 1,
      title: "The Future of Web Development in 2024",
      slug: "future-web-development-2024",
      excerpt:
        "Exploring the latest trends and technologies shaping the future of web development, from AI integration to progressive web apps.",
      category: "technology",
      author: "John Smith",
      date: "2024-01-15",
      readTime: "5 min read",
      image: "/futuristic-web-development.png",
      featured: true,
    },
    {
      id: 2,
      title: "Building Scalable React Applications",
      slug: "building-scalable-react-applications",
      excerpt:
        "Best practices and architectural patterns for creating maintainable and scalable React applications that grow with your business.",
      category: "development",
      author: "Sarah Johnson",
      date: "2024-01-10",
      readTime: "8 min read",
      image: "/react-application-architecture.jpg",
      featured: false,
    },
    {
      id: 3,
      title: "UX Design Principles That Drive Conversions",
      slug: "ux-design-principles-conversions",
      excerpt:
        "How thoughtful UX design can significantly impact your conversion rates and create better user experiences.",
      category: "design",
      author: "Mike Chen",
      date: "2024-01-05",
      readTime: "6 min read",
      image: "/ux-design-conversion-optimization.jpg",
      featured: true,
    },
    {
      id: 4,
      title: "Mobile-First Development Strategy",
      slug: "mobile-first-development-strategy",
      excerpt:
        "Why mobile-first approach is crucial in today's development landscape and how to implement it effectively.",
      category: "development",
      author: "Emily Davis",
      date: "2024-01-01",
      readTime: "7 min read",
      image: "/mobile-first-responsive-design.jpg",
      featured: false,
    },
    {
      id: 5,
      title: "AI and Machine Learning in Business",
      slug: "ai-machine-learning-business",
      excerpt:
        "Practical applications of AI and ML in modern business operations and how they're transforming industries.",
      category: "technology",
      author: "David Wilson",
      date: "2023-12-28",
      readTime: "10 min read",
      image: "/ai-business-applications.jpg",
      featured: false,
    },
    {
      id: 6,
      title: "The Art of Minimalist Design",
      slug: "art-minimalist-design",
      excerpt: "Exploring how minimalist design principles can create powerful and effective user interfaces.",
      category: "design",
      author: "Lisa Anderson",
      date: "2023-12-25",
      readTime: "4 min read",
      image: "/minimalist-design-interface.jpg",
      featured: false,
    },
  ]

  const categories = [
    { id: "all", name: "All Posts" },
    { id: "technology", name: "Technology" },
    { id: "development", name: "Development" },
    { id: "design", name: "Design" },
  ]

  const filteredPosts =
    selectedCategory === "all" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)

  const featuredPosts = blogPosts.filter((post) => post.featured)

  const handlePostClick = (post) => {
    addNotification(`Opening "${post.title}"`, "info")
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
                Knowledge
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary block">
                  Hub
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl animate-slide-up">
                Insights, tutorials, and industry trends from our team of experts. Discover the latest innovations
                in technology, design, and development.
              </p>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 flex items-center justify-center">
                <svg className="w-96 h-96" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background gradient circles */}
                  <defs>
                    <linearGradient id="blogPrimaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                    </linearGradient>
                    <linearGradient id="blogSecondaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background orbs */}
                  <circle cx="150" cy="150" r="80" fill="url(#blogPrimaryGrad)" className="animate-pulse" />
                  <circle cx="280" cy="200" r="60" fill="url(#blogSecondaryGrad)" className="animate-pulse" style={{animationDelay: '1s'}} />
                  <circle cx="200" cy="300" r="40" fill="hsl(var(--accent))" fillOpacity="0.4" className="animate-pulse" style={{animationDelay: '2s'}} />
                  
                  {/* Central blog/content illustration */}
                  <g className="animate-bounce" style={{ animationDuration: "6s" }}>
                    {/* Blog post card */}
                    <rect x="170" y="160" width="100" height="80" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
                    
                    {/* Blog content lines */}
                    <rect x="180" y="175" width="80" height="3" rx="1" fill="hsl(var(--primary))" fillOpacity="0.8" />
                    <rect x="180" y="185" width="60" height="2" rx="1" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="180" y="192" width="70" height="2" rx="1" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <rect x="180" y="199" width="45" height="2" rx="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.5" />
                    <rect x="180" y="206" width="55" height="2" rx="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.5" />
                    <rect x="180" y="213" width="35" height="2" rx="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.5" />
                    
                    {/* Author avatar */}
                    <circle cx="190" cy="225" r="8" fill="hsl(var(--primary))" fillOpacity="0.7" />
                    <circle cx="190" cy="225" r="5" fill="hsl(var(--background))" />
                  </g>
                  
                  {/* Floating article icons */}
                  <g className="animate-bounce" style={{ animationDuration: "4s", animationDelay: "0.5s" }}>
                    <rect x="100" y="100" width="30" height="40" rx="4" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <rect x="105" y="110" width="20" height="2" fill="hsl(var(--primary))" fillOpacity="0.6" />
                    <rect x="105" y="115" width="15" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
                    <rect x="105" y="119" width="18" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
                  </g>
                  
                  <g className="animate-bounce" style={{ animationDuration: "5s", animationDelay: "1s" }}>
                    <rect x="320" y="280" width="25" height="35" rx="3" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                    <rect x="324" y="288" width="17" height="2" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <rect x="324" y="293" width="12" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
                    <rect x="324" y="297" width="15" height="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
                  </g>
                  
                  {/* Connection lines representing content flow */}
                  <g stroke="hsl(var(--primary))" strokeOpacity="0.3" strokeWidth="2" className="animate-pulse">
                    <path d="M220 200L115 125" strokeDasharray="3,3" />
                    <path d="M220 200L332 297" strokeDasharray="3,3" />
                  </g>
                  
                  {/* Floating knowledge symbols */}
                  <g className="animate-spin" style={{ animationDuration: "20s" }}>
                    <circle cx="350" cy="120" r="15" fill="hsl(var(--secondary))" fillOpacity="0.6" />
                    <text x="350" y="126" textAnchor="middle" fill="hsl(var(--background))" fontSize="14" fontWeight="bold">?</text>
                  </g>
                  
                  <g className="animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }}>
                    <circle cx="80" cy="320" r="12" fill="hsl(var(--accent))" fillOpacity="0.6" />
                    <text x="80" y="326" textAnchor="middle" fill="hsl(var(--background))" fontSize="12" fontWeight="bold">!</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Articles</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Our most popular and impactful content, curated for maximum value.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {featuredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                onClick={() => handlePostClick(post)}
                className="group block bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-primary/50"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgMTIwSDE1MFYxNDBIMTc1VjEyMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTIyNSAxMjBIMjAwVjE0MEgyMjVWMTIwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMjc1IDEyMEgyNTBWMTQwSDI3NVYxMjBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0xNzUgMTUwSDE1MFYxNzBIMTc1VjE1MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTIyNSAxNTBIMjAwVjE3MEgyMjVWMTUwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMjc1IDE1MEgyNTBWMTcwSDI3NVYxNTBaIiBmaWxsPSIjOUNBM0FGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTkwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkJsb2cgSW1hZ2U8L3RleHQ+Cjwvc3ZnPg=="
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="capitalize bg-secondary text-secondary-foreground px-2 py-1 rounded">
                      {post.category}
                    </span>
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">By {post.author}</span>
                    <span className="text-primary font-medium group-hover:underline">Read More →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-8">Explore by Category</h2>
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

          {/* All Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                onClick={() => handlePostClick(post)}
                className="group block bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-primary/50"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgMTIwSDE1MFYxNDBIMTc1VjEyMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTIyNSAxMjBIMjAwVjE0MEgyMjVWMTIwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMjc1IDEyMEgyNTBWMTQwSDI3NVYxMjBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0xNzUgMTUwSDE1MFYxNzBIMTc1VjE1MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTIyNSAxNTBIMjAwVjE3MEgyMjVWMTUwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMjc1IDE1MEgyNTBWMTcwSDI3NVYxNTBaIiBmaWxsPSIjOUNBM0FGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTkwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkJsb2cgSW1hZ2U8L3RleHQ+Cjwvc3ZnPg=="
                    }}
                  />
                  {post.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span className="capitalize bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{post.author}</span>
                    <span className="text-muted-foreground">{post.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Ahead of the Curve</h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">Subscribe to our newsletter for the latest insights, tutorials, and industry updates delivered directly to your inbox.</p>
          <div className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-xl text-foreground border-0 focus:ring-2 focus:ring-white/20 transition-all"
            />
            <button
              onClick={() => addNotification({type: "success", message: "Successfully subscribed to newsletter!"})}
              className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-white/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
