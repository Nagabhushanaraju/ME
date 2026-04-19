/**
 * 🎨 Glass Morphism Component
 * Frosted glass effect with depth, blur, and light effects
 * Used for cards, panels, modals
 */

"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassMorphismProps {
  children: React.ReactNode;
  className?: string;
  intensity?: "light" | "medium" | "heavy";
  blur?: number;
  opacity?: number;
  depth?: "shallow" | "medium" | "deep";
  glowColor?: string;
  hoverEffect?: boolean;
  animated?: boolean;
}

export const GlassMorphism = React.forwardRef<
  HTMLDivElement,
  GlassMorphismProps
>(
  (
    {
      children,
      className = "",
      intensity = "medium",
      blur = 10,
      opacity = 0.7,
      depth = "medium",
      glowColor = "rgba(139, 92, 246, 0.3)",
      hoverEffect = true,
      animated = true,
    },
    ref
  ) => {
    const getIntensityStyles = () => {
      switch (intensity) {
        case "light":
          return { backdropFilter: `blur(${blur}px)`, opacity: 0.5 };
        case "heavy":
          return { backdropFilter: `blur(${Math.max(blur * 1.5, 15)}px)`, opacity };
        default:
          return { backdropFilter: `blur(${blur}px)`, opacity };
      }
    };

    const getDepthBorder = () => {
      switch (depth) {
        case "shallow":
          return "border border-white/10";
        case "deep":
          return "border border-white/30 shadow-2xl";
        default:
          return "border border-white/20 shadow-lg";
      }
    };

    const glassClasses = `
      relative rounded-2xl backdrop-blur-md
      ${getDepthBorder()}
      bg-gradient-to-br from-white/10 to-white/5
      ${className}
    `;

    const variants = {
      hidden: { opacity: 0, y: 20, scale: 0.95 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      },
      hover: hoverEffect
        ? { scale: 1.02, y: -4, boxShadow: `0 20px 40px ${glowColor}` }
        : {},
    };

    const content = (
      <motion.div
        ref={ref}
        className={glassClasses}
        initial={animated ? "hidden" : "visible"}
        animate="visible"
        whileHover={hoverEffect ? "hover" : undefined}
        variants={variants}
        style={getIntensityStyles()}
      >
        {/* Inner glow effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </motion.div>
    );

    return content;
  }
);

GlassMorphism.displayName = "GlassMorphism";

/**
 * Preset: Glass Card
 */
export function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <GlassMorphism
      className={`p-6 hover:shadow-xl transition-shadow ${className}`}
      intensity="medium"
      depth="medium"
      hoverEffect
    >
      {children}
    </GlassMorphism>
  );
}

/**
 * Preset: Glass Modal
 */
export function GlassModal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <GlassMorphism
      className={`p-8 max-w-2xl ${className}`}
      intensity="heavy"
      depth="deep"
      glowColor="rgba(99, 102, 241, 0.4)"
      hoverEffect={false}
    >
      {children}
    </GlassMorphism>
  );
}

/**
 * Preset: Glass Container (for layout)
 */
export function GlassContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <GlassMorphism
      className={`p-4 ${className}`}
      intensity="light"
      depth="shallow"
      hoverEffect={false}
      animated={false}
    >
      {children}
    </GlassMorphism>
  );
}
