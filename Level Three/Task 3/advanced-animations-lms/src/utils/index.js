/**
 * Animation Utility Functions
 * Performance-optimized utilities for animations
 */

import { clsx } from 'clsx';

/**
 * Combine class names with clsx
 * @param {...any} inputs - Class values to combine
 * @returns {string} Combined class names
 */
export function cn(...inputs) {
  return clsx(inputs);
}

/**
 * Check if user prefers reduced motion
 * @returns {boolean} True if prefers reduced motion
 */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Check if user prefers high contrast
 * @returns {boolean} True if prefers high contrast
 */
export function prefersHighContrast() {
  return window.matchMedia('(prefers-contrast: high)').matches;
}

/**
 * Check if user prefers dark mode
 * @returns {boolean} True if prefers dark mode
 */
export function prefersDarkMode() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Get animation duration based on user preferences
 * @param {number} [defaultDuration=0.3] - Default duration in seconds
 * @returns {number} Animation duration
 */
export function getAnimationDuration(defaultDuration = 0.3) {
  return prefersReducedMotion() ? 0.1 : defaultDuration;
}

/**
 * Get animation easing based on user preferences
 * @param {string} [defaultEasing='ease-out'] - Default easing
 * @returns {string} Animation easing
 */
export function getAnimationEasing(defaultEasing = 'ease-out') {
  return prefersReducedMotion() ? 'linear' : defaultEasing;
}

/**
 * Throttle function for performance
 * @param {Function} func - Function to throttle
 * @param {number} limit - Throttle limit in milliseconds
 * @returns {Function} Throttled function
 */
export function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Debounce function for performance
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

/**
 * Request animation frame with fallback
 * @param {Function} callback - Callback function
 * @returns {number} Animation frame ID
 */
export function requestAnimationFrame(callback) {
  return window.requestAnimationFrame ||
    window.webkitRequestAnimationFrame ||
    window.mozRequestAnimationFrame ||
    function (callback) {
      return window.setTimeout(callback, 1000 / 60);
    };
}

/**
 * Cancel animation frame with fallback
 * @param {number} id - Animation frame ID
 */
export function cancelAnimationFrame(id) {
  return window.cancelAnimationFrame ||
    window.webkitCancelAnimationFrame ||
    window.mozCancelAnimationFrame ||
    window.clearTimeout(id);
}

/**
 * Get element's position relative to viewport
 * @param {HTMLElement} element - Element to check
 * @returns {Object} Position object
 */
export function getElementPosition(element) {
  const rect = element.getBoundingClientRect();
  return {
    top: rect.top,
    left: rect.left,
    bottom: rect.bottom,
    right: rect.right,
    width: rect.width,
    height: rect.height,
    centerX: rect.left + rect.width / 2,
    centerY: rect.top + rect.height / 2
  };
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @param {number} [threshold=0] - Threshold percentage
 * @returns {boolean} True if in viewport
 */
export function isInViewport(element, threshold = 0) {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;

  const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
  const visibleWidth = Math.min(rect.right, windowWidth) - Math.max(rect.left, 0);

  const visibleArea = visibleHeight * visibleWidth;
  const totalArea = rect.width * rect.height;

  return visibleArea / totalArea >= threshold;
}

/**
 * Get scroll position
 * @returns {Object} Scroll position
 */
export function getScrollPosition() {
  return {
    x: window.pageXOffset || document.documentElement.scrollLeft,
    y: window.pageYOffset || document.documentElement.scrollTop
  };
}

/**
 * Smooth scroll to element
 * @param {HTMLElement} element - Element to scroll to
 * @param {number} [offset=0] - Scroll offset
 * @param {number} [duration=500] - Scroll duration
 */
export function smoothScrollTo(element, offset = 0, duration = 500) {
  if (prefersReducedMotion()) {
    element.scrollIntoView({ behavior: 'auto' });
    return;
  }

  const startPosition = window.pageYOffset;
  const targetPosition = element.getBoundingClientRect().top + startPosition - offset;
  const distance = targetPosition - startPosition;
  const startTime = performance.now();

  function animation(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo(0, startPosition + distance * ease);

    if (progress < 1) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

/**
 * Generate random number between min and max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number
 */
export function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Clamp value between min and max
 * @param {number} value - Value to clamp
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Clamped value
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation
 * @param {number} start - Start value
 * @param {number} end - End value
 * @param {number} factor - Interpolation factor (0-1)
 * @returns {number} Interpolated value
 */
export function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

/**
 * Easing functions
 */
export const easing = {
  linear: t => t,
  easeInQuad: t => t * t,
  easeOutQuad: t => t * (2 - t),
  easeInOutQuad: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  easeInCubic: t => t * t * t,
  easeOutCubic: t => (--t) * t * t + 1,
  easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
  easeInBack: t => 2.7 * t * t * t - 1.7 * t * t,
  easeOutBack: t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2),
  easeInOutBack: t => t < 0.5
    ? (2 * t) * (2 * t) * (3.5 * 2 * t - 2.5) / 2
    : (2 * t - 2) * (2 * t - 2) * (3.5 * (2 * t - 2) + 2.5) / 2 + 1,
  easeInElastic: t => t === 0 ? 0 : t === 1 ? 1 : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * (2 * Math.PI) / 3),
  easeOutElastic: t => t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1,
  easeInOutElastic: t => t === 0 ? 0 : t === 1 ? 1 : t < 0.5
    ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * (2 * Math.PI) / 4.5)) / 2
    : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * (2 * Math.PI) / 4.5)) / 2 + 1
};

/**
 * Create animation keyframes
 * @param {Object} keyframes - Keyframe object
 * @returns {string} CSS keyframes string
 */
export function createKeyframes(keyframes) {
  const name = `animation-${Math.random().toString(36).substr(2, 9)}`;
  const rules = Object.entries(keyframes)
    .map(([percentage, properties]) => {
      const props = Object.entries(properties)
        .map(([prop, value]) => `${prop}: ${value}`)
        .join('; ');
      return `${percentage} { ${props} }`;
    })
    .join(' ');

  return `@keyframes ${name} { ${rules} }`;
}

/**
 * Performance monitoring
 */
export class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.observers = [];
  }

  startTiming(name) {
    this.metrics[name] = { start: performance.now() };
  }

  endTiming(name) {
    if (this.metrics[name]) {
      this.metrics[name].end = performance.now();
      this.metrics[name].duration = this.metrics[name].end - this.metrics[name].start;
    }
  }

  getMetrics() {
    return this.metrics;
  }

  clear() {
    this.metrics = {};
  }
}

export default {
  cn,
  prefersReducedMotion,
  prefersHighContrast,
  prefersDarkMode,
  getAnimationDuration,
  getAnimationEasing,
  throttle,
  debounce,
  requestAnimationFrame,
  cancelAnimationFrame,
  getElementPosition,
  isInViewport,
  getScrollPosition,
  smoothScrollTo,
  randomBetween,
  clamp,
  lerp,
  easing,
  createKeyframes,
  PerformanceMonitor
};
