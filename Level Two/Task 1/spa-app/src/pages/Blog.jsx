"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { useApp } from "../context/AppContext"

const Blog = () => {
  const { addNotification } = useApp()
  const [selectedCategory, setSelectedCategory] = useState("all")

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
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Our Blog</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Insights, tutorials, and industry trends from our team of experts. Stay updated with the latest in
              technology and design.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Featured Posts</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {featuredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                onClick={() => handlePostClick(post)}
                className="group block bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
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
      <section className="py-8 border-t border-border">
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

          {/* All Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                onClick={() => handlePostClick(post)}
                className="group block bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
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
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">Subscribe to our newsletter for the latest insights and updates</p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground"
            />
            <button
              onClick={() => addNotification("Subscribed to newsletter!", "success")}
              className="bg-background text-foreground px-6 py-3 rounded-lg font-medium hover:bg-background/90 transition-colors"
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
