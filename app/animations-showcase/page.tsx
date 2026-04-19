"use client";

import { motion } from "framer-motion";
import {
  GlassCard,
  GlassModal,
  LiquidGlass,
  SkeuomorphicButton,
  SkeuomorphicCard,
  ScrollParallax,
  ScrollReveal,
  Bubble,
  BubbleGroup,
  SwipeableCarousel,
  HapticFeedback,
  ScrollProgress,
} from "@/lib/animations";
import { useState } from "react";

export default function AnimationsShowcase() {
  const [modalOpen, setModalOpen] = useState(false);
  const [touchDemo, setTouchDemo] = useState("idle");

  const bubbles = [
    { id: "1", label: "React", color: "#61dafb" },
    { id: "2", label: "Next.js", color: "#000000" },
    { id: "3", label: "Framer", color: "#0055ff" },
    { id: "4", label: "Tailwind", color: "#06b6d4" },
  ];

  const carouselItems = [
    <div key="1" className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
      Slide 1
    </div>,
    <div key="2" className="w-full h-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold">
      Slide 2
    </div>,
    <div key="3" className="w-full h-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold">
      Slide 3
    </div>,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <ScrollProgress color="#8b5cf6" />

      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Header */}
        <div className="mb-20 text-center">
          <motion.h1
            className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Phase 2: Premium Animations
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Glass morphism, liquid glass, skeuomorphism, scroll parallax, popups,
            and touch gestures
          </motion.p>
        </div>

        {/* Section 1: Glass Morphism */}
        <ScrollReveal className="mb-24">
          <h2 className="text-4xl font-bold mb-8">🔮 Glass Morphism</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard>
              <h3 className="text-xl font-bold mb-2">Light Blur</h3>
              <p className="text-gray-300 text-sm">
                Subtle frosted glass effect with minimal blur for delicate
                interfaces
              </p>
            </GlassCard>

            <GlassCard>
              <h3 className="text-xl font-bold mb-2">Medium Blur</h3>
              <p className="text-gray-300 text-sm">
                Perfect balance of opacity and blur for modern UI cards and
                panels
              </p>
            </GlassCard>

            <GlassCard>
              <h3 className="text-xl font-bold mb-2">Deep Blur</h3>
              <p className="text-gray-300 text-sm">
                Heavy glassmorphic effect for hero sections and modal backgrounds
              </p>
            </GlassCard>
          </div>
        </ScrollReveal>

        {/* Section 2: Liquid Glass */}
        <ScrollReveal className="mb-24">
          <h2 className="text-4xl font-bold mb-8">🌊 Liquid Glass</h2>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <LiquidGlass
                width={300}
                height={300}
                colors={["#8B5CF6", "#EC4899"]}
                speed="medium"
              />
            </div>
            <div className="flex-1">
              <p className="text-lg text-gray-300 mb-4">
                Organic SVG blob morphing with fluid dynamics. Creates smooth,
                flowing shape transitions that feel alive and responsive.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>✓ Smooth continuous morphing</li>
                <li>✓ Physics-based animation</li>
                <li>✓ Customizable colors and speed</li>
                <li>✓ Interactive variants available</li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Section 3: Skeuomorphism */}
        <ScrollReveal className="mb-24">
          <h2 className="text-4xl font-bold mb-8">🎭 Skeuomorphism</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SkeuomorphicCard
              title="Plastic Button"
              material="plastic"
            >
              <SkeuomorphicButton
                material="plastic"
                onClick={() =>
                  setTouchDemo("Plastic click!")
                }
              >
                Click Me
              </SkeuomorphicButton>
              <p className="text-gray-600 mt-4 text-sm">
                Classic plastic-like 3D buttons with tactile press effect
              </p>
            </SkeuomorphicCard>

            <SkeuomorphicCard
              title="Metal Button"
              material="metal"
            >
              <SkeuomorphicButton
                material="metal"
                onClick={() => setTouchDemo("Metal click!")}
              >
                Click Me
              </SkeuomorphicButton>
              <p className="text-gray-300 mt-4 text-sm">
                Metallic finish with realistic gradient and shadow layering
              </p>
            </SkeuomorphicCard>
          </div>
        </ScrollReveal>

        {/* Section 4: Scroll Parallax */}
        <ScrollReveal className="mb-24">
          <h2 className="text-4xl font-bold mb-8">📜 Scroll Parallax</h2>
          <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-b from-purple-600 to-blue-600">
            <ScrollParallax offset={50} speed={0.5} className="absolute inset-0">
              <div className="flex items-center justify-center h-full text-4xl font-bold">
                Parallax Content
              </div>
            </ScrollParallax>
          </div>
          <p className="text-gray-300 mt-6 text-center">
            Scroll down to see the parallax effect in action. Content moves at
            different speeds creating depth
          </p>
        </ScrollReveal>

        {/* Section 5: Bubble Animations */}
        <ScrollReveal className="mb-24">
          <h2 className="text-4xl font-bold mb-8">🫧 Bubble Animations</h2>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <BubbleGroup bubbles={bubbles} className="mx-auto" />
            </div>
            <div className="flex-1">
              <p className="text-lg text-gray-300 mb-4">
                Interactive bubbles with physics-based motion and responsive
                hover effects. Perfect for navigation, tags, and social proof.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold mb-2">Features</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>✓ Float animation</li>
                    <li>✓ Hover scaling</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Customization</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>✓ Custom colors</li>
                    <li>✓ Variable sizes</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Section 6: Carousel & Touch Gestures */}
        <ScrollReveal className="mb-24">
          <h2 className="text-4xl font-bold mb-8">👆 Swipe & Touch Gestures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-300 mb-4">
                Swipe through the carousel on mobile or click the dots to navigate
              </p>
              <SwipeableCarousel items={carouselItems} />
            </div>
            <div>
              <p className="text-gray-300 mb-4">
                Touch-enabled interactions with haptic feedback simulation
              </p>
              <HapticFeedback
                className="w-full p-8 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-center cursor-pointer"
                intensity="medium"
              >
                <p className="font-bold text-lg">Tap me!</p>
                <p className="text-sm text-gray-200">Feel the haptic feedback</p>
              </HapticFeedback>
              <p className="text-gray-400 mt-4 text-center">{touchDemo}</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Section 7: Modal/Popup */}
        <ScrollReveal className="mb-24">
          <h2 className="text-4xl font-bold mb-8">🪟 Spring Popups</h2>
          <div className="text-center">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-lg hover:shadow-xl transition-shadow"
            >
              Open Modal
            </button>
          </div>

          <SpringPopupDemo isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </ScrollReveal>

        {/* Footer */}
        <ScrollReveal className="py-20 text-center border-t border-white/10">
          <h2 className="text-3xl font-bold mb-4">Ready for Production</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            All Phase 2 animations are production-ready, fully typed with
            TypeScript, and optimized for 60 FPS performance on all devices.
          </p>
        </ScrollReveal>
      </motion.div>
    </div>
  );
}

function SpringPopupDemo({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 max-w-md"
            initial={{ scale: 0.3, opacity: 0, y: 20 }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
              transition: { type: "spring", stiffness: 300, damping: 25 },
            }}
            exit={{
              scale: 0.3,
              opacity: 0,
              y: 20,
              transition: { duration: 0.2 },
            }}
          >
            <GlassModal>
              <h3 className="text-2xl font-bold text-white mb-4">
                Spring Popup Demo
              </h3>
              <p className="text-gray-600 mb-6">
                This modal uses spring physics for smooth, satisfying animations
              </p>
              <button
                onClick={onClose}
                className="w-full px-4 py-2 bg-purple-600 rounded-lg text-white font-bold hover:bg-purple-700"
              >
                Close
              </button>
            </GlassModal>
          </motion.div>
        </>
      )}
    </>
  );
}
