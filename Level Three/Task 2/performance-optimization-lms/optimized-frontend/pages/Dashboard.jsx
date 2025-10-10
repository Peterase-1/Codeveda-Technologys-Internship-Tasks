/**
 * Optimized Dashboard Component
 * Performance-optimized with lazy loading and memoization
 */

import React, { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Memoized components for performance
const StatsCard = memo(({ title, value, icon, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
  >
    <div className="flex items-center">
      <div className={`p-3 rounded-full ${color}`}>
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  </motion.div>
));

const CourseCard = memo(({ course, onEnroll }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
  >
    <div className="aspect-w-16 aspect-h-9">
      <img
        src={course.image}
        alt={course.title}
        loading="lazy"
        className="w-full h-48 object-cover"
      />
    </div>
    <div className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {course.title}
      </h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {course.description}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {course.duration} • {course.level}
        </span>
        <button
          onClick={() => onEnroll(course.id)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Enroll
        </button>
      </div>
    </div>
  </motion.div>
));

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    inProgress: 0,
    achievements: 0
  });

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulate data loading with performance optimization
  useEffect(() => {
    const loadData = async () => {
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      setStats({
        totalCourses: 24,
        completedCourses: 8,
        inProgress: 3,
        achievements: 12
      });

      setCourses([
        {
          id: 1,
          title: 'Advanced React Performance',
          description: 'Learn advanced React optimization techniques',
          image: '/api/placeholder/300/200',
          duration: '4 weeks',
          level: 'Advanced'
        },
        {
          id: 2,
          title: 'Web Performance Optimization',
          description: 'Master web performance optimization strategies',
          image: '/api/placeholder/300/200',
          duration: '6 weeks',
          level: 'Intermediate'
        },
        {
          id: 3,
          title: 'Modern JavaScript Patterns',
          description: 'Explore modern JavaScript development patterns',
          image: '/api/placeholder/300/200',
          duration: '3 weeks',
          level: 'Beginner'
        }
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  const handleEnroll = (courseId) => {
    console.log(`Enrolling in course ${courseId}`);
    // Handle enrollment logic
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's your learning progress.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Courses"
          value={stats.totalCourses}
          icon="📚"
          color="bg-blue-100 text-blue-600"
        />
        <StatsCard
          title="Completed"
          value={stats.completedCourses}
          icon="✅"
          color="bg-green-100 text-green-600"
        />
        <StatsCard
          title="In Progress"
          value={stats.inProgress}
          icon="🔄"
          color="bg-yellow-100 text-yellow-600"
        />
        <StatsCard
          title="Achievements"
          value={stats.achievements}
          icon="🏆"
          color="bg-purple-100 text-purple-600"
        />
      </div>

      {/* Featured Courses */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Featured Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={handleEnroll}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
