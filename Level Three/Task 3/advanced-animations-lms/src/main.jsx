/**
 * Main entry point for Advanced Animations LMS
 * Performance-optimized with animation preloading
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

// Preload animation libraries for better performance
const preloadAnimations = () => {
  // Preload GSAP
  import('gsap').then(() => {
    console.log('GSAP preloaded');
  });

  // Preload Framer Motion
  import('framer-motion').then(() => {
    console.log('Framer Motion preloaded');
  });

  // Preload React Spring
  import('react-spring').then(() => {
    console.log('React Spring preloaded');
  });
};

// Performance monitoring
const startPerformanceMonitoring = () => {
  if ('performance' in window) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'measure') {
          console.log(`Performance: ${entry.name} took ${entry.duration}ms`);
        }
      }
    });

    observer.observe({ entryTypes: ['measure'] });
  }
};

// Accessibility check
const checkAccessibility = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;

  if (prefersReducedMotion) {
    document.documentElement.style.setProperty('--animation-duration', '0.1s');
    document.documentElement.style.setProperty('--animation-easing', 'linear');
  }

  if (prefersHighContrast) {
    document.documentElement.classList.add('high-contrast');
  }
};

// Initialize application
const initializeApp = () => {
  // Preload animations
  preloadAnimations();

  // Start performance monitoring
  startPerformanceMonitoring();

  // Check accessibility preferences
  checkAccessibility();

  // Create root and render
  const root = ReactDOM.createRoot(document.getElementById('root'));

  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

// Start the application
initializeApp();
