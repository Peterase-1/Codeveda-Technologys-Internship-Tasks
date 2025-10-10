/**
 * Advanced Animations LMS Application
 * Demonstrates comprehensive animation techniques
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useAccessibleAnimations, useAnimationPerformance } from './hooks/useAnimation';
import AnimatedButton from './components/AnimatedButton';
import ScrollReveal, { StaggeredScrollReveal, ParallaxScroll } from './components/ScrollReveal';
import AnimationDemo from './components/AnimationDemo';
import './styles/App.css';

// Page components
const HomePage = () => {
  const { getAnimationProps } = useAccessibleAnimations();
  const { fps, startMonitoring, stopMonitoring } = useAnimationPerformance();

  useEffect(() => {
    startMonitoring();
    return () => stopMonitoring();
  }, [startMonitoring, stopMonitoring]);

  const containerVariants = getAnimationProps({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  });

  const heroVariants = getAnimationProps({
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.8, ease: "easeOut" }
  });

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Performance Monitor */}
      <div className="fixed top-4 right-4 bg-black bg-opacity-75 text-white px-3 py-2 rounded-lg text-sm z-50">
        FPS: {fps} | Performance: {fps >= 55 ? 'Excellent' : fps >= 45 ? 'Good' : 'Poor'}
      </div>

      {/* Hero Section */}
      <motion.section
        className="relative h-screen flex items-center justify-center overflow-hidden"
        variants={heroVariants}
      >
        <ParallaxScroll speed={0.3}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-20"></div>
        </ParallaxScroll>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.h1
            className="text-6xl md:text-8xl font-bold text-gray-900 mb-6"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "back.out(1.7)" }}
          >
            Advanced Animations
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-8"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Experience smooth, performant, and accessible animations
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <AnimatedButton
              variant="primary"
              size="lg"
              animationType="ripple"
              className="px-8 py-4"
            >
              Get Started
            </AnimatedButton>

            <AnimatedButton
              variant="outline"
              size="lg"
              animationType="scale"
              className="px-8 py-4"
            >
              Learn More
            </AnimatedButton>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal animation="fadeUp" className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Animation Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the power of modern web animations with our comprehensive toolkit
            </p>
          </ScrollReveal>

          <StaggeredScrollReveal stagger={0.2}>
            {[
              {
                title: "Smooth Performance",
                description: "60fps animations with hardware acceleration",
                icon: "⚡"
              },
              {
                title: "Accessibility First",
                description: "Respects user preferences and WCAG guidelines",
                icon: "♿"
              },
              {
                title: "Interactive Gestures",
                description: "Touch, drag, and swipe animations",
                icon: "👆"
              },
              {
                title: "Scroll Animations",
                description: "Viewport-triggered reveal effects",
                icon: "📜"
              },
              {
                title: "Timeline Control",
                description: "Complex orchestrated sequences",
                icon: "🎬"
              },
              {
                title: "Performance Monitoring",
                description: "Real-time FPS and performance metrics",
                icon: "📊"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </StaggeredScrollReveal>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-20 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal animation="fadeUp" className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Interactive Demos
            </h2>
            <p className="text-xl text-gray-300">
              Try out different animation types and see the performance in real-time
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ScrollReveal animation="scaleUp">
              <motion.div
                className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-8 h-64 flex items-center justify-center"
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <h3 className="text-2xl font-bold">Hover & Tap</h3>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal animation="rotate">
              <motion.div
                className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-8 h-64 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <h3 className="text-2xl font-bold">Continuous Rotation</h3>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal animation="bounce">
              <motion.div
                className="bg-gradient-to-br from-red-500 to-pink-600 rounded-xl p-8 h-64 flex items-center justify-center"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <h3 className="text-2xl font-bold">Bouncing</h3>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const AboutPage = () => (
  <motion.div
    className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="max-w-4xl mx-auto text-center px-6">
      <ScrollReveal animation="fadeUp">
        <h1 className="text-6xl font-bold text-gray-900 mb-8">
          About Advanced Animations
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          This project demonstrates the latest techniques in web animation,
          combining performance, accessibility, and user experience to create
          engaging and smooth interactions.
        </p>
      </ScrollReveal>
    </div>
  </motion.div>
);

const DemoPage = () => <AnimationDemo />;

// Page transition component
const PageTransition = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Main App component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <Router>
      <div className="App">
        {/* Navigation */}
        <motion.nav
          className="fixed top-0 left-0 right-0 z-40 bg-white bg-opacity-90 backdrop-blur-md border-b border-gray-200"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <motion.h1
                className="text-2xl font-bold text-gray-900"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                Advanced Animations
              </motion.h1>

              <div className="flex space-x-4">
                <AnimatedButton
                  variant="ghost"
                  onClick={() => setCurrentPage('home')}
                  className={currentPage === 'home' ? 'bg-blue-100' : ''}
                >
                  Home
                </AnimatedButton>
                <AnimatedButton
                  variant="ghost"
                  onClick={() => setCurrentPage('demo')}
                  className={currentPage === 'demo' ? 'bg-blue-100' : ''}
                >
                  Demo
                </AnimatedButton>
                <AnimatedButton
                  variant="ghost"
                  onClick={() => setCurrentPage('about')}
                  className={currentPage === 'about' ? 'bg-blue-100' : ''}
                >
                  About
                </AnimatedButton>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Main Content */}
        <PageTransition>
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'demo' && <DemoPage />}
          {currentPage === 'about' && <AboutPage />}
        </PageTransition>
      </div>
    </Router>
  );
};

export default App;
