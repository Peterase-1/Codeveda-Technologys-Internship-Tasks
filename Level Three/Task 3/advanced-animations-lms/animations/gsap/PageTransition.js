/**
 * GSAP Page Transition Animations
 * Complex timeline animations for page transitions
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Page transition animation using GSAP timeline
 * @param {HTMLElement} container - Container element
 * @param {string} direction - Transition direction ('in' | 'out')
 * @param {Object} options - Animation options
 */
export const pageTransition = (container, direction = 'in', options = {}) => {
  const {
    duration = 0.8,
    ease = 'power2.inOut',
    delay = 0
  } = options;

  const tl = gsap.timeline({
    defaults: { ease, duration }
  });

  if (direction === 'out') {
    // Exit animation
    tl.to(container, {
      opacity: 0,
      y: -50,
      scale: 0.95,
      duration: duration * 0.6,
      delay
    })
      .to(container, {
        y: -100,
        duration: duration * 0.4
      }, '-=0.2');
  } else {
    // Enter animation
    tl.fromTo(container, {
      opacity: 0,
      y: 100,
      scale: 1.05
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration,
      delay
    });
  }

  return tl;
};

/**
 * Staggered card reveal animation
 * @param {NodeList} elements - Elements to animate
 * @param {Object} options - Animation options
 */
export const staggerCards = (elements, options = {}) => {
  const {
    duration = 0.6,
    stagger = 0.1,
    ease = 'back.out(1.7)',
    from = 'bottom'
  } = options;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: elements[0]?.parentElement,
      start: 'top 80%',
      end: 'bottom 20%',
      toggleActions: 'play none none reverse'
    }
  });

  const fromProps = {
    bottom: { y: 100, opacity: 0 },
    top: { y: -100, opacity: 0 },
    left: { x: -100, opacity: 0 },
    right: { x: 100, opacity: 0 }
  };

  tl.fromTo(elements, {
    ...fromProps[from],
    scale: 0.8
  }, {
    y: 0,
    x: 0,
    opacity: 1,
    scale: 1,
    duration,
    stagger,
    ease
  });

  return tl;
};

/**
 * Text reveal animation with typewriter effect
 * @param {HTMLElement} element - Text element
 * @param {Object} options - Animation options
 */
export const textReveal = (element, options = {}) => {
  const {
    duration = 1,
    delay = 0,
    typewriter = false,
    splitBy = 'words'
  } = options;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  });

  if (typewriter) {
    // Typewriter effect
    const text = element.textContent;
    element.textContent = '';

    tl.to(element, {
      duration: 0.1,
      delay
    })
      .to({}, {
        duration: duration / text.length,
        repeat: text.length - 1,
        onRepeat: () => {
          element.textContent = text.substring(0, element.textContent.length + 1);
        }
      });
  } else {
    // Split text animation
    const splitText = splitBy === 'words'
      ? element.textContent.split(' ')
      : element.textContent.split('');

    element.innerHTML = splitText
      .map(word => `<span class="text-reveal-word">${word}</span>`)
      .join(splitBy === 'words' ? ' ' : '');

    const words = element.querySelectorAll('.text-reveal-word');

    tl.fromTo(words, {
      y: 100,
      opacity: 0,
      rotationX: 90
    }, {
      y: 0,
      opacity: 1,
      rotationX: 0,
      duration,
      stagger: 0.05,
      delay,
      ease: 'back.out(1.7)'
    });
  }

  return tl;
};

/**
 * Morphing animation between shapes
 * @param {HTMLElement} fromElement - Source element
 * @param {HTMLElement} toElement - Target element
 * @param {Object} options - Animation options
 */
export const morphShape = (fromElement, toElement, options = {}) => {
  const {
    duration = 1,
    ease = 'power2.inOut'
  } = options;

  const tl = gsap.timeline();

  // Get initial positions and sizes
  const fromRect = fromElement.getBoundingClientRect();
  const toRect = toElement.getBoundingClientRect();

  // Create morphing element
  const morphElement = fromElement.cloneNode(true);
  morphElement.style.position = 'fixed';
  morphElement.style.zIndex = '9999';
  morphElement.style.pointerEvents = 'none';
  document.body.appendChild(morphElement);

  tl.to(morphElement, {
    x: toRect.left - fromRect.left,
    y: toRect.top - fromRect.top,
    width: toRect.width,
    height: toRect.height,
    duration,
    ease,
    onComplete: () => {
      document.body.removeChild(morphElement);
    }
  });

  return tl;
};

/**
 * Loading animation with progress bar
 * @param {HTMLElement} progressBar - Progress bar element
 * @param {HTMLElement} percentage - Percentage display element
 * @param {Object} options - Animation options
 */
export const loadingAnimation = (progressBar, percentage, options = {}) => {
  const {
    duration = 3,
    ease = 'power2.out',
    onComplete
  } = options;

  const tl = gsap.timeline({
    onComplete
  });

  tl.to(progressBar, {
    width: '100%',
    duration,
    ease
  })
    .to(percentage, {
      textContent: '100%',
      duration: 0.5,
      ease: 'none',
      snap: { textContent: 1 }
    }, '-=0.5');

  return tl;
};

/**
 * Scroll-triggered animations
 * @param {HTMLElement} element - Element to animate
 * @param {Object} options - Animation options
 */
export const scrollAnimation = (element, options = {}) => {
  const {
    trigger = element,
    start = 'top 80%',
    end = 'bottom 20%',
    animation = 'fadeIn',
    duration = 1,
    ease = 'power2.out'
  } = options;

  const animations = {
    fadeIn: { opacity: 0, y: 50 },
    slideIn: { x: -100, opacity: 0 },
    scaleIn: { scale: 0.8, opacity: 0 },
    rotateIn: { rotation: 180, opacity: 0 }
  };

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start,
      end,
      toggleActions: 'play none none reverse'
    }
  });

  tl.fromTo(element, animations[animation], {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
    duration,
    ease
  });

  return tl;
};

/**
 * Complex sequence animation
 * @param {Array} elements - Array of elements to animate
 * @param {Object} options - Animation options
 */
export const sequenceAnimation = (elements, options = {}) => {
  const {
    stagger = 0.2,
    duration = 0.6,
    ease = 'power2.out',
    delay = 0
  } = options;

  const tl = gsap.timeline({ delay });

  elements.forEach((element, index) => {
    tl.fromTo(element, {
      opacity: 0,
      y: 100,
      scale: 0.8
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration,
      ease
    }, index * stagger);
  });

  return tl;
};

export default {
  pageTransition,
  staggerCards,
  textReveal,
  morphShape,
  loadingAnimation,
  scrollAnimation,
  sequenceAnimation
};
