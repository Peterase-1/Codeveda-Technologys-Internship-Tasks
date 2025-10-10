/**
 * Scroll Reveal Animation Component
 * Advanced scroll-based animations with intersection observer
 */

import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '../utils';

/**
 * Scroll Reveal Animation Component
 * @param {Object} props - Component props
 * @param {string} [props.animation='fadeUp'] - Animation type
 * @param {number} [props.delay=0] - Animation delay
 * @param {number} [props.duration=0.6] - Animation duration
 * @param {boolean} [props.once=true] - Animate only once
 * @param {number} [props.threshold=0.1] - Intersection threshold
 * @param {React.ReactNode} [props.children] - Content to animate
 * @param {string} [props.className] - Additional classes
 */
const ScrollReveal = ({
  animation = 'fadeUp',
  delay = 0,
  duration = 0.6,
  once = true,
  threshold = 0.1,
  children,
  className,
  ...props
}) => {
  const elementRef = useRef(null);
  const controls = useAnimation();
  const [hasAnimated, setHasAnimated] = useState(false);

  // Motion values for advanced effects
  const scrollY = useMotionValue(0);
  const elementY = useMotionValue(0);

  // Parallax transforms
  const y = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);

  const { ref, inView } = useInView({
    threshold,
    triggerOnce: once,
    rootMargin: '0px 0px -50px 0px'
  });

  // Check for reduced motion preference
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Scroll-based parallax effect
  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (elementRef.current) {
        const rect = elementRef.current.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const scrollPosition = window.scrollY;

        scrollY.set(scrollPosition);
        elementY.set(elementTop);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY, elementY, prefersReducedMotion]);

  // Intersection observer animation
  useEffect(() => {
    if (inView && !hasAnimated && !prefersReducedMotion) {
      controls.start({
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94] // Custom cubic-bezier
        }
      });
      setHasAnimated(true);
    } else if (inView && prefersReducedMotion) {
      // Simple fade for reduced motion
      controls.start({
        opacity: 1,
        transition: { duration: 0.3 }
      });
    }
  }, [inView, hasAnimated, controls, delay, duration, prefersReducedMotion]);

  // Animation variants based on type
  const getAnimationVariants = () => {
    if (prefersReducedMotion) {
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 }
      };
    }

    const variants = {
      fadeUp: {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 }
      },
      fadeDown: {
        initial: { opacity: 0, y: -60 },
        animate: { opacity: 1, y: 0 }
      },
      fadeLeft: {
        initial: { opacity: 0, x: 60 },
        animate: { opacity: 1, x: 0 }
      },
      fadeRight: {
        initial: { opacity: 0, x: -60 },
        animate: { opacity: 1, x: 0 }
      },
      scaleUp: {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 }
      },
      scaleDown: {
        initial: { opacity: 0, scale: 1.2 },
        animate: { opacity: 1, scale: 1 }
      },
      rotate: {
        initial: { opacity: 0, rotate: -180 },
        animate: { opacity: 1, rotate: 0 }
      },
      slideUp: {
        initial: { opacity: 0, y: '100%' },
        animate: { opacity: 1, y: 0 }
      },
      slideDown: {
        initial: { opacity: 0, y: '-100%' },
        animate: { opacity: 1, y: 0 }
      },
      flip: {
        initial: { opacity: 0, rotateY: -90 },
        animate: { opacity: 1, rotateY: 0 }
      },
      bounce: {
        initial: { opacity: 0, y: 100 },
        animate: {
          opacity: 1,
          y: 0,
          transition: {
            type: "spring",
            stiffness: 300,
            damping: 20
          }
        }
      }
    };

    return variants[animation] || variants.fadeUp;
  };

  const variants = getAnimationVariants();

  return (
    <motion.div
      ref={(node) => {
        elementRef.current = node;
        ref(node);
      }}
      className={cn('scroll-reveal', className)}
      variants={variants}
      initial="initial"
      animate={controls}
      style={prefersReducedMotion ? {} : {
        y: animation.includes('parallax') ? y : undefined,
        opacity: animation.includes('fade') ? opacity : undefined,
        scale: animation.includes('scale') ? scale : undefined
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Staggered Scroll Reveal for multiple children
 * @param {Object} props - Component props
 * @param {number} [props.stagger=0.1] - Stagger delay between children
 * @param {React.ReactNode} [props.children] - Children to stagger
 */
export const StaggeredScrollReveal = ({ stagger = 0.1, children, ...props }) => {
  const childrenArray = React.Children.toArray(children);

  return (
    <div className="staggered-reveal">
      {childrenArray.map((child, index) => (
        <ScrollReveal
          key={index}
          delay={index * stagger}
          {...props}
        >
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
};

/**
 * Parallax Scroll Component
 * @param {Object} props - Component props
 * @param {number} [props.speed=0.5] - Parallax speed (0-1)
 * @param {React.ReactNode} [props.children] - Content to parallax
 */
export const ParallaxScroll = ({ speed = 0.5, children, className, ...props }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn('parallax-element', className)}
      style={{
        y: useTransform(
          useMotionValue(0),
          [0, 1000],
          [0, -1000 * speed]
        )
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
