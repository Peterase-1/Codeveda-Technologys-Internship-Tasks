/**
 * Optimized Smart LMS Frontend Application
 * Advanced performance optimizations implemented
 */

import React, { Suspense, lazy, memo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';

// Lazy loading for code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));
const LearningCard = lazy(() => import('./components/LearningCard'));
const AIAssistant = lazy(() => import('./components/AIAssistant'));

// Memoized components for performance
const Header = memo(() => (
  <header className="bg-white shadow-sm border-b">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center">
          <h1 className="text-xl font-semibold text-gray-900">
            Smart LMS - Optimized
          </h1>
        </div>
        <nav className="flex space-x-4">
          <a href="/dashboard" className="text-gray-700 hover:text-gray-900">
            Dashboard
          </a>
          <a href="/courses" className="text-gray-700 hover:text-gray-900">
            Courses
          </a>
        </nav>
      </div>
    </div>
  </header>
));

// Error boundary for graceful error handling
const ErrorFallback = ({ error }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
            <span className="text-red-600 text-sm">⚠️</span>
          </div>
        </div>
        <div className="ml-3">
          <h3 className="text-lg font-medium text-gray-900">
            Something went wrong
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {error.message}
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Loading component with skeleton
const LoadingSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
  </div>
);

const App = () => {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />

          <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <Suspense fallback={<LoadingSkeleton />}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/courses" element={<LearningCard />} />
                <Route path="/ai-assistant" element={<AIAssistant />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </Router>
    </ErrorBoundary>
  );
};

export default App;
