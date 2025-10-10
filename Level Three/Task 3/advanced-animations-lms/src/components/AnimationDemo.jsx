/**
 * Animation Demo Component
 * Shows various animation types in action
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedButton from './AnimatedButton';
import ScrollReveal from './ScrollReveal';
import { useGestureAnimation } from '../hooks/useAnimation';

const AnimationDemo = () => {
  const [activeDemo, setActiveDemo] = useState('buttons');

  const gestureProps = useGestureAnimation({
    drag: true,
    hover: true,
    tap: true
  });

  const demos = [
    {
      id: 'buttons',
      title: 'Animated Buttons',
      description: 'Interactive buttons with ripple effects and 3D tilt'
    },
    {
      id: 'scroll',
      title: 'Scroll Animations',
      description: 'Elements that animate as they enter the viewport'
    },
    {
      id: 'gestures',
      title: 'Gesture Animations',
      description: 'Drag, hover, and tap interactions'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <ScrollReveal animation="fadeUp" className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Animation Demo
          </h1>
          <p className="text-xl text-gray-600">
            Experience smooth, performant, and accessible animations
          </p>
        </ScrollReveal>

        {/* Demo Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {demos.map((demo) => (
            <AnimatedButton
              key={demo.id}
              variant={activeDemo === demo.id ? 'primary' : 'outline'}
              onClick={() => setActiveDemo(demo.id)}
              className="px-6 py-3"
            >
              {demo.title}
            </AnimatedButton>
          ))}
        </div>

        {/* Demo Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {activeDemo === 'buttons' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-center mb-8">Animated Buttons</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-4">Ripple Effect</h3>
                  <AnimatedButton
                    variant="primary"
                    animationType="ripple"
                    className="w-full"
                  >
                    Click Me
                  </AnimatedButton>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-4">Scale Animation</h3>
                  <AnimatedButton
                    variant="secondary"
                    animationType="scale"
                    className="w-full"
                  >
                    Hover Me
                  </AnimatedButton>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-4">3D Tilt</h3>
                  <AnimatedButton
                    variant="outline"
                    animationType="tilt"
                    className="w-full"
                  >
                    Move Mouse
                  </AnimatedButton>
                </div>
              </div>
            </div>
          )}

          {activeDemo === 'scroll' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-center mb-8">Scroll Animations</h2>

              <div className="space-y-12">
                <ScrollReveal animation="fadeUp">
                  <div className="bg-blue-100 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-2">Fade Up Animation</h3>
                    <p>This element fades in from the bottom as you scroll.</p>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="scaleUp">
                  <div className="bg-green-100 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-2">Scale Up Animation</h3>
                    <p>This element scales up as it enters the viewport.</p>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="rotate">
                  <div className="bg-purple-100 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-2">Rotate Animation</h3>
                    <p>This element rotates as it comes into view.</p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          )}

          {activeDemo === 'gestures' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-center mb-8">Gesture Animations</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-4">Drag & Drop</h3>
                  <motion.div
                    ref={gestureProps.ref}
                    {...gestureProps.bind}
                    style={{
                      x: gestureProps.x,
                      y: gestureProps.y,
                      scale: gestureProps.scale
                    }}
                    className="w-32 h-32 bg-gradient-to-br from-pink-400 to-red-500 rounded-lg mx-auto cursor-grab active:cursor-grabbing flex items-center justify-center text-white font-semibold"
                  >
                    Drag Me
                  </motion.div>
                  <p className="text-sm text-gray-600 mt-2">
                    Drag this element around
                  </p>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-4">Hover Effects</h3>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mx-auto cursor-pointer flex items-center justify-center text-white font-semibold"
                  >
                    Hover Me
                  </motion.div>
                  <p className="text-sm text-gray-600 mt-2">
                    Hover and click this element
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Performance Info */}
        <div className="mt-12 bg-gray-900 text-white rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-center mb-6">Performance Features</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="text-lg font-semibold mb-2">60fps Animations</h3>
              <p className="text-sm text-gray-300">
                Hardware-accelerated animations for smooth performance
              </p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-2">♿</div>
              <h3 className="text-lg font-semibold mb-2">Accessible</h3>
              <p className="text-sm text-gray-300">
                Respects user preferences and WCAG guidelines
              </p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-2">📱</div>
              <h3 className="text-lg font-semibold mb-2">Responsive</h3>
              <p className="text-sm text-gray-300">
                Works perfectly on all devices and screen sizes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimationDemo;
