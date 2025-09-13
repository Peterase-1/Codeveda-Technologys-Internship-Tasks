"use client"

import { useParams, Link } from "react-router-dom"
import { useApp } from "../context/AppContext"

const BlogPost = () => {
  const { slug } = useParams()
  const { addNotification } = useApp()

  // Mock blog post data - in real app, this would come from API/CMS
  const blogPost = {
    title: "The Future of Web Development in 2024",
    author: "John Smith",
    date: "January 15, 2024",
    readTime: "5 min read",
    category: "Technology",
    image: "/futuristic-web-development.png",
    content: `
      <p>The landscape of web development continues to evolve at a rapid pace, with new technologies and methodologies emerging regularly. As we progress through 2024, several key trends are shaping the future of how we build and interact with web applications.</p>

      <h2>Artificial Intelligence Integration</h2>
      <p>AI is no longer just a buzzword in web development. From automated code generation to intelligent user interfaces that adapt to user behavior, AI is becoming an integral part of the development process. Tools like GitHub Copilot and ChatGPT are already transforming how developers write code, while AI-powered analytics help create more personalized user experiences.</p>

      <h2>Progressive Web Apps (PWAs)</h2>
      <p>Progressive Web Apps continue to bridge the gap between web and native applications. With improved offline capabilities, push notifications, and app-like experiences, PWAs are becoming the preferred choice for businesses looking to provide seamless cross-platform experiences without the overhead of maintaining separate native applications.</p>

      <h2>WebAssembly and Performance</h2>
      <p>WebAssembly (WASM) is revolutionizing web performance by allowing developers to run high-performance applications directly in the browser. This technology enables complex applications like video editors, games, and scientific simulations to run at near-native speeds in web browsers.</p>

      <h2>Serverless Architecture</h2>
      <p>The serverless paradigm continues to gain traction, allowing developers to focus on writing code without worrying about server management. Edge computing and serverless functions are enabling faster, more scalable applications with reduced operational overhead.</p>

      <h2>Enhanced Developer Experience</h2>
      <p>Developer tooling has never been better. From hot module replacement to advanced debugging tools, the developer experience continues to improve. Frameworks like Next.js, Nuxt.js, and SvelteKit are setting new standards for developer productivity and application performance.</p>

      <h2>Conclusion</h2>
      <p>The future of web development is bright, with technologies that promise to make development more efficient, applications more performant, and user experiences more engaging. As these trends continue to mature, developers who stay current with these technologies will be well-positioned to build the next generation of web applications.</p>
    `,
    tags: ["Web Development", "AI", "PWA", "WebAssembly", "Serverless"],
    relatedPosts: [
      {
        title: "Building Scalable React Applications",
        slug: "building-scalable-react-applications",
        image: "/react-application-concept.png",
      },
      {
        title: "Mobile-First Development Strategy",
        slug: "mobile-first-development-strategy",
        image: "/mobile-development-concept.png",
      },
    ],
  }

  const handleShare = (platform) => {
    addNotification(`Sharing on ${platform}`, "info")
  }

  const handleLike = () => {
    addNotification("Thanks for liking this post!", "success")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-foreground transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-foreground">{blogPost.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <article className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <header className="mb-8">
            <div className="mb-4">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                {blogPost.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">{blogPost.title}</h1>
            <div className="flex items-center gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-medium">
                  {blogPost.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <span>By {blogPost.author}</span>
              </div>
              <span>{blogPost.date}</span>
              <span>{blogPost.readTime}</span>
            </div>
            <img
              src={blogPost.image || "/placeholder.svg"}
              alt={blogPost.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
            />
          </header>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <div className="text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: blogPost.content }} />
          </div>

          {/* Tags */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {blogPost.tags.map((tag, index) => (
                <span key={index} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Social Share */}
          <div className="border-t border-b border-border py-8 mb-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-foreground font-medium">Share this article:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleShare("Twitter")}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Twitter
                  </button>
                  <button
                    onClick={() => handleShare("LinkedIn")}
                    className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    LinkedIn
                  </button>
                  <button
                    onClick={() => handleShare("Facebook")}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Facebook
                  </button>
                </div>
              </div>
              <button
                onClick={handleLike}
                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                ❤️ Like
              </button>
            </div>
          </div>

          {/* Author Bio */}
          <div className="bg-card p-6 rounded-lg mb-12">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xl font-bold">
                {blogPost.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">{blogPost.author}</h3>
                <p className="text-muted-foreground">
                  Senior Web Developer with over 8 years of experience in building scalable web applications. Passionate
                  about emerging technologies and sharing knowledge with the developer community.
                </p>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Related Posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPost.relatedPosts.map((post, index) => (
                <Link
                  key={index}
                  to={`/blog/${post.slug}`}
                  className="group block bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

export default BlogPost
