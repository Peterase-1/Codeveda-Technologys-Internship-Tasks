/**
 * Optimized Learning Card Component
 * Performance-optimized with lazy loading and intersection observer
 */

import React, { memo, useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// Intersection Observer for lazy loading
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasIntersected) {
        setIsIntersecting(true);
        setHasIntersected(true);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasIntersected, options]);

  return [ref, isIntersecting];
};

// Memoized progress bar component
const ProgressBar = memo(({ progress, animated = true }) => (
  <div className="w-full bg-gray-200 rounded-full h-2">
    <motion.div
      className="bg-blue-600 h-2 rounded-full"
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      transition={{ duration: animated ? 1 : 0 }}
    />
  </div>
));

// Memoized learning card component
const LearningCard = memo(({
  title,
  description,
  progress,
  duration,
  level,
  image,
  onStart,
  onContinue
}) => {
  const [ref, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '50px'
  });

  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300"
    >
      {/* Image with lazy loading */}
      <div className="relative aspect-w-16 aspect-h-9">
        {isIntersecting && (
          <img
            src={image}
            alt={title}
            onLoad={handleImageLoad}
            className={`w-full h-48 object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            loading="lazy"
            decoding="async"
          />
        )}
        {!imageLoaded && isIntersecting && (
          <div className="w-full h-48 bg-gray-200 animate-pulse flex items-center justify-center">
            <div className="text-gray-400">Loading...</div>
          </div>
        )}

        {/* Level badge */}
        <div className="absolute top-4 right-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${level === 'Beginner' ? 'bg-green-100 text-green-800' :
              level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
            }`}>
            {level}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {description}
        </p>

        {/* Progress section */}
        {progress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm text-gray-500">{progress}%</span>
            </div>
            <ProgressBar progress={progress} animated={isIntersecting} />
          </div>
        )}

        {/* Duration */}
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <span className="mr-2">⏱️</span>
          <span>{duration}</span>
        </div>

        {/* Action buttons */}
        <div className="flex space-x-3">
          {progress > 0 ? (
            <button
              onClick={() => onContinue && onContinue()}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={() => onStart && onStart()}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Start Course
            </button>
          )}

          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500">
            Preview
          </button>
        </div>
      </div>
    </motion.div>
  );
});

// Main component with performance optimizations
const LearningCardContainer = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      setCourses([
        {
          id: 1,
          title: 'Advanced React Performance Optimization',
          description: 'Master advanced React optimization techniques including memoization, code splitting, and virtual scrolling for maximum performance.',
          progress: 0,
          duration: '4 weeks',
          level: 'Advanced',
          image: '/api/placeholder/400/300'
        },
        {
          id: 2,
          title: 'Web Performance Best Practices',
          description: 'Learn comprehensive web performance optimization strategies including image optimization, caching, and Core Web Vitals.',
          progress: 65,
          duration: '6 weeks',
          level: 'Intermediate',
          image: '/api/placeholder/400/300'
        },
        {
          id: 3,
          title: 'Modern JavaScript Development',
          description: 'Explore modern JavaScript patterns, ES6+ features, and performance optimization techniques for web applications.',
          progress: 0,
          duration: '3 weeks',
          level: 'Beginner',
          image: '/api/placeholder/400/300'
        },
        {
          id: 4,
          title: 'CSS Performance Optimization',
          description: 'Optimize CSS for maximum performance including critical CSS, unused CSS removal, and modern CSS techniques.',
          progress: 30,
          duration: '2 weeks',
          level: 'Intermediate',
          image: '/api/placeholder/400/300'
        }
      ]);

      setLoading(false);
    };

    loadCourses();
  }, []);

  const handleStart = (courseId) => {
    console.log(`Starting course ${courseId}`);
    // Handle course start logic
  };

  const handleContinue = (courseId) => {
    console.log(`Continuing course ${courseId}`);
    // Handle course continue logic
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-6">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Courses</h1>
        <p className="text-gray-600">
          Discover and continue your learning journey with our optimized courses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <LearningCard
            key={course.id}
            title={course.title}
            description={course.description}
            progress={course.progress}
            duration={course.duration}
            level={course.level}
            image={course.image}
            onStart={() => handleStart(course.id)}
            onContinue={() => handleContinue(course.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default LearningCardContainer;
