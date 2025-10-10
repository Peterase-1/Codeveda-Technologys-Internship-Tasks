/**
 * Custom Animation Hooks
 * Advanced animation hooks for React components
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useAnimation, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// import { useGesture } from '@use-gesture/react';
// import useMeasure from 'react-use-measure';

/**
 * Hook for scroll-based animations
 * @param {Object} options - Animation options
 * @returns {Object} Animation controls and values
 */
export const useScrollAnimation = (options = {}) => {
  const {
    threshold = 0.1,
    triggerOnce = true,
    rootMargin = '0px 0px -50px 0px'
  } = options;

  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold,
    triggerOnce,
    rootMargin
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (inView && !prefersReducedMotion) {
      controls.start({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 30
        }
      });
    } else if (inView && prefersReducedMotion) {
      controls.start({ opacity: 1 });
    }
  }, [inView, controls, prefersReducedMotion]);

  return { ref, controls, inView };
};

/**
 * Hook for gesture-based animations (simplified version)
 * @param {Object} options - Gesture options
 * @returns {Object} Gesture handlers and values
 */
export const useGestureAnimation = (options = {}) => {
  const {
    drag = true,
    hover = true,
    tap = true
  } = options;

  const [ref, setRef] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const rotate = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });
  const springScale = useSpring(scale, { stiffness: 300, damping: 30 });

  // Simple gesture handlers
  const handleMouseDown = (e) => {
    if (!drag) return;
    setIsDragging(true);
    const startX = e.clientX;
    const startY = e.clientY;

    const handleMouseMove = (e) => {
      x.set(e.clientX - startX);
      y.set(e.clientY - startY);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      x.set(0);
      y.set(0);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseEnter = () => {
    if (hover) {
      setIsHovered(true);
      scale.set(1.05);
    }
  };

  const handleMouseLeave = () => {
    if (hover) {
      setIsHovered(false);
      scale.set(1);
    }
  };

  const handleClick = () => {
    if (tap) {
      scale.set(0.95);
      setTimeout(() => scale.set(1), 100);
    }
  };

  // Update bounds when ref changes
  useEffect(() => {
    if (ref) {
      const updateBounds = () => {
        const rect = ref.getBoundingClientRect();
        setBounds({ width: rect.width, height: rect.height });
      };
      updateBounds();
      window.addEventListener('resize', updateBounds);
      return () => window.removeEventListener('resize', updateBounds);
    }
  }, [ref]);

  return {
    ref: setRef,
    bind: {
      onMouseDown: handleMouseDown,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onClick: handleClick
    },
    x: springX,
    y: springY,
    scale: springScale,
    rotate,
    isHovered,
    isDragging,
    bounds
  };
};

/**
 * Hook for parallax animations
 * @param {Object} options - Parallax options
 * @returns {Object} Parallax values and controls
 */
export const useParallax = (options = {}) => {
  const {
    speed = 0.5,
    direction = 'up',
    range = 100
  } = options;

  const [ref, inView] = useInView({
    threshold: 0,
    triggerOnce: false
  });

  const y = useMotionValue(0);
  const x = useMotionValue(0);
  const opacity = useMotionValue(1);

  const parallaxY = useTransform(y, [0, range], [0, -range * speed]);
  const parallaxX = useTransform(x, [0, range], [0, -range * speed]);

  useEffect(() => {
    if (!inView) return;

    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const scrolled = window.pageYOffset;
        const rate = scrolled * -speed;

        if (direction === 'up') {
          y.set(rate);
        } else if (direction === 'down') {
          y.set(-rate);
        } else if (direction === 'left') {
          x.set(rate);
        } else if (direction === 'right') {
          x.set(-rate);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [inView, ref, speed, direction, y, x]);

  return {
    ref,
    y: direction.includes('up') || direction.includes('down') ? parallaxY : y,
    x: direction.includes('left') || direction.includes('right') ? parallaxX : x,
    opacity,
    inView
  };
};

/**
 * Hook for timeline animations
 * @param {Array} steps - Animation steps
 * @returns {Object} Timeline controls
 */
export const useTimeline = (steps = []) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const controls = useAnimation();
  const timelineRef = useRef(null);

  const play = useCallback(() => {
    setIsPlaying(true);
    setIsPaused(false);
  }, []);

  const pause = useCallback(() => {
    setIsPaused(true);
    setIsPlaying(false);
  }, []);

  const stop = useCallback(() => {
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentStep(0);
    setProgress(0);
  }, []);

  const next = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, steps.length]);

  const previous = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const goToStep = useCallback((step) => {
    if (step >= 0 && step < steps.length) {
      setCurrentStep(step);
    }
  }, [steps.length]);

  useEffect(() => {
    if (isPlaying && !isPaused && currentStep < steps.length) {
      const step = steps[currentStep];
      if (step) {
        controls.start(step.animation).then(() => {
          if (step.duration) {
            setTimeout(() => {
              setProgress((currentStep + 1) / steps.length * 100);
              next();
            }, step.duration);
          } else {
            setProgress((currentStep + 1) / steps.length * 100);
            next();
          }
        });
      }
    }
  }, [currentStep, isPlaying, isPaused, steps, controls, next]);

  return {
    currentStep,
    isPlaying,
    isPaused,
    progress,
    play,
    pause,
    stop,
    next,
    previous,
    goToStep,
    controls
  };
};

/**
 * Hook for performance monitoring
 * @returns {Object} Performance metrics
 */
export const useAnimationPerformance = () => {
  const [fps, setFps] = useState(60);
  const [frameTime, setFrameTime] = useState(16);
  const [isMonitoring, setIsMonitoring] = useState(false);

  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());
  const animationId = useRef(null);

  const measurePerformance = useCallback(() => {
    const now = performance.now();
    const delta = now - lastTime.current;

    frameCount.current++;

    if (delta >= 1000) {
      const currentFps = Math.round((frameCount.current * 1000) / delta);
      const currentFrameTime = delta / frameCount.current;

      setFps(currentFps);
      setFrameTime(currentFrameTime);

      frameCount.current = 0;
      lastTime.current = now;
    }

    if (isMonitoring) {
      animationId.current = requestAnimationFrame(measurePerformance);
    }
  }, [isMonitoring]);

  const startMonitoring = useCallback(() => {
    setIsMonitoring(true);
    frameCount.current = 0;
    lastTime.current = performance.now();
    measurePerformance();
  }, [measurePerformance]);

  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false);
    if (animationId.current) {
      cancelAnimationFrame(animationId.current);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (animationId.current) {
        cancelAnimationFrame(animationId.current);
      }
    };
  }, []);

  return {
    fps,
    frameTime,
    isMonitoring,
    startMonitoring,
    stopMonitoring
  };
};

/**
 * Hook for accessibility-aware animations
 * @returns {Object} Accessibility settings
 */
export const useAccessibleAnimations = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [prefersHighContrast, setPrefersHighContrast] = useState(false);
  const [prefersDarkMode, setPrefersDarkMode] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)');
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');

    setPrefersReducedMotion(reducedMotionQuery.matches);
    setPrefersHighContrast(highContrastQuery.matches);
    setPrefersDarkMode(darkModeQuery.matches);

    const handleReducedMotionChange = (e) => setPrefersReducedMotion(e.matches);
    const handleHighContrastChange = (e) => setPrefersHighContrast(e.matches);
    const handleDarkModeChange = (e) => setPrefersDarkMode(e.matches);

    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    highContrastQuery.addEventListener('change', handleHighContrastChange);
    darkModeQuery.addEventListener('change', handleDarkModeChange);

    return () => {
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      highContrastQuery.removeEventListener('change', handleHighContrastChange);
      darkModeQuery.removeEventListener('change', handleDarkModeChange);
    };
  }, []);

  const getAnimationProps = (defaultProps, reducedMotionProps = {}) => {
    if (prefersReducedMotion) {
      return {
        ...defaultProps,
        ...reducedMotionProps,
        transition: { duration: 0.1 }
      };
    }
    return defaultProps;
  };

  return {
    prefersReducedMotion,
    prefersHighContrast,
    prefersDarkMode,
    getAnimationProps
  };
};

export default {
  useScrollAnimation,
  useGestureAnimation,
  useParallax,
  useTimeline,
  useAnimationPerformance,
  useAccessibleAnimations
};
