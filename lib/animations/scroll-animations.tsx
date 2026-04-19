/**
 * 📜 Advanced Scroll Animations
 * Parallax, scroll-triggered reveals, pinned elements, progress bars
 * High-precision scroll-based interactions at 60 FPS
 */

"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface ScrollParallaxProps {
  children: React.ReactNode;
  offset?: number;
  speed?: number;
  className?: string;
}

export function ScrollParallax({
  children,
  offset = 100,
  speed = 0.5,
  className = "",
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered reveal animation
 */
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.2"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll progress bar/indicator
 */
export function ScrollProgress({ color = "#8b5cf6" }: { color?: string }) {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-50"
      style={{
        background: color,
        scaleX: scrollYProgress,
        transformOrigin: "left",
      }}
    />
  );
}

/**
 * Sticky scroll animation (element follows scroll within bounds)
 */
interface StickyScrollProps {
  children: React.ReactNode;
  className?: string;
  endOffset?: number;
}

export function StickyScroll({
  children,
  className = "",
  endOffset = 500,
}: StickyScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      if (containerRef.current && ref.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const scrolled = window.scrollY;
        const containerTop =
          containerRef.current.offsetTop - window.innerHeight;

        if (scrolled > containerTop) {
          const distance = scrolled - containerTop;
          setOffset(Math.min(distance, endOffset));
        } else {
          setOffset(0);
        }
      }
    };

    window.addEventListener("scroll", updateOffset);
    return () => window.removeEventListener("scroll", updateOffset);
  }, [endOffset]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <motion.div
        ref={ref}
        style={{
          y: offset,
          position: "sticky",
          top: 0,
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-triggered counter animation
 */
interface ScrollCounterProps {
  from?: number;
  to: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export function ScrollCounter({
  from = 0,
  to,
  duration = 2,
  className = "",
  suffix = "",
  prefix = "",
}: ScrollCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.2"],
  });

  const count = useTransform(scrollYProgress, [0, 1], [from, to]);
  const [displayValue, setDisplayValue] = useState(from);

  useMotionValueEvent(count, "change", (latest) => {
    setDisplayValue(Math.round(latest));
  });

  return (
    <div ref={ref} className={className}>
      <span className="font-bold">
        {prefix}
        {displayValue}
        {suffix}
      </span>
    </div>
  );
}

/**
 * Parallax text effect (depth-based text animation)
 */
interface ParallaxTextProps {
  children: string;
  className?: string;
  speed?: number;
}

export function ParallaxText({
  children,
  className = "",
  speed = 0.8,
}: ParallaxTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{
          y: useTransform(scrollYProgress, [0, 1], [50, -50]),
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-triggered element pinning
 */
interface PinnedElementProps {
  children: React.ReactNode;
  duration?: number;
  className?: string;
}

export function PinnedElement({
  children,
  duration = 3,
  className = "",
}: PinnedElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", `end center`],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <div
      ref={ref}
      className={`sticky top-1/2 -translate-y-1/2 flex items-center justify-center ${className}`}
    >
      <motion.div
        style={{
          opacity,
          scale,
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Timeline element (scroll-based progress through steps)
 */
interface TimelineItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function ScrollTimeline({
  items,
  className = "",
}: {
  items: TimelineItemProps[];
  className?: string;
}) {
  return (
    <div className={`space-y-12 ${className}`}>
      {items.map((item, index) => (
        <ScrollReveal key={index} delay={index * 0.1}>
          <div className="flex gap-6">
            {/* Timeline dot */}
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white">
                {item.icon}
              </div>
              {index < items.length - 1 && (
                <div className="w-1 h-20 bg-gradient-to-b from-purple-500 to-transparent mt-4" />
              )}
            </motion.div>

            {/* Content */}
            <motion.div
              className="pt-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="font-bold text-xl mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}

/**
 * Horizontal scroll animation (carousel-like)
 */
export function HorizontalScroll({
  children,
  speed = 1,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${100 * speed}%`]
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ x }} className="flex will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
