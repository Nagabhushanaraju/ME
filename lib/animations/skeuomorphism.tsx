/**
 * 🎭 Skeuomorphism Animations
 * 3D depth, realistic shadows, beveled edges, haptic-like interactions
 * Creates tactile, physical interface feel
 */

"use client";

import React from "react";
import { motion } from "framer-motion";

interface SkeuomorphismProps {
  children: React.ReactNode;
  className?: string;
  depth?: "shallow" | "medium" | "deep";
  material?: "plastic" | "metal" | "glass" | "leather";
  color?: string;
  pressable?: boolean;
  interactive?: boolean;
}

export const SkeuomorphicElement = React.forwardRef<
  HTMLDivElement,
  SkeuomorphismProps
>(
  (
    {
      children,
      className = "",
      depth = "medium",
      material = "plastic",
      color = "bg-gradient-to-br from-gray-100 to-gray-200",
      pressable = true,
      interactive = true,
    },
    ref
  ) => {
    const getMaterialStyle = () => {
      switch (material) {
        case "metal":
          return {
            background:
              "linear-gradient(135deg, #e5e7eb 0%, #d1d5db 50%, #9ca3af 100%)",
            boxShadow:
              "inset -2px -2px 5px rgba(0,0,0,0.1), inset 2px 2px 5px rgba(255,255,255,0.7), 0px 10px 20px rgba(0,0,0,0.1)",
          };
        case "glass":
          return {
            background: "rgba(255, 255, 255, 0.1)",
            boxShadow:
              "inset -1px -1px 2px rgba(255,255,255,0.5), 0px 8px 16px rgba(0,0,0,0.1)",
            backdropFilter: "blur(10px)",
          };
        case "leather":
          return {
            background:
              "linear-gradient(135deg, #7c2d12 0%, #5a1f0a 50%, #431407 100%)",
            boxShadow:
              "inset -3px -3px 8px rgba(0,0,0,0.3), 0px 12px 24px rgba(0,0,0,0.2)",
            textShadow: "1px 1px 2px rgba(255,255,255,0.1)",
          };
        default:
          // plastic
          return {
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 50%)",
            boxShadow:
              "inset -1px -1px 3px rgba(0,0,0,0.1), inset 1px 1px 3px rgba(255,255,255,0.8), 0px 8px 16px rgba(0,0,0,0.15)",
          };
      }
    };

    const getDepthStyle = () => {
      switch (depth) {
        case "deep":
          return {
            borderRadius: "20px",
            padding: "20px",
            boxShadow: `0 20px 40px rgba(0,0,0,0.2), inset 0 2px 4px rgba(255,255,255,0.3)`,
          };
        case "shallow":
          return {
            borderRadius: "8px",
            padding: "10px",
            boxShadow: `0 4px 8px rgba(0,0,0,0.1), inset 0 1px 2px rgba(255,255,255,0.2)`,
          };
        default:
          return {
            borderRadius: "12px",
            padding: "14px",
            boxShadow: `0 10px 20px rgba(0,0,0,0.15), inset 0 1px 3px rgba(255,255,255,0.3)`,
          };
      }
    };

    const pressVariants = {
      rest: { scale: 1, y: 0 },
      pressed: {
        scale: 0.98,
        y: 2,
        boxShadow: `inset 0 4px 8px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.1)`,
      },
    };

    const hoverVariants = {
      rest: { scale: 1 },
      hover: { scale: 1.02 },
    };

    const baseStyle = {
      ...getMaterialStyle(),
      ...getDepthStyle(),
      border: "1px solid rgba(255, 255, 255, 0.2)",
      transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    };

    return (
      <motion.div
        ref={ref}
        className={`relative ${className}`}
        style={baseStyle}
        variants={pressable ? { ...pressVariants, ...hoverVariants } : undefined}
        initial="rest"
        whileHover={interactive ? "hover" : undefined}
        whileTap={pressable ? "pressed" : undefined}
      >
        {/* Highlight/shine */}
        <div
          className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity pointer-events-none"
          style={{
            borderRadius: "inherit",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);

SkeuomorphicElement.displayName = "SkeuomorphicElement";

/**
 * Skeuomorphic Button
 */
export function SkeuomorphicButton({
  children,
  onClick,
  material = "plastic",
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  material?: "plastic" | "metal" | "glass" | "leather";
  disabled?: boolean;
}) {
  return (
    <SkeuomorphicElement
      material={material}
      depth="medium"
      className={`px-6 py-3 font-semibold cursor-${disabled ? "not-allowed opacity-50" : "pointer"}`}
      pressable={!disabled}
      interactive={!disabled}
    >
      <button
        onClick={onClick}
        disabled={disabled}
        className="w-full text-center"
      >
        {children}
      </button>
    </SkeuomorphicElement>
  );
}

/**
 * Skeuomorphic Card
 */
export function SkeuomorphicCard({
  children,
  title,
  material = "plastic",
}: {
  children: React.ReactNode;
  title?: string;
  material?: "plastic" | "metal" | "glass" | "leather";
}) {
  return (
    <SkeuomorphicElement
      material={material}
      depth="deep"
      className="mb-4"
      interactive={false}
    >
      {title && <h3 className="font-bold text-lg mb-3">{title}</h3>}
      <div className="text-sm leading-relaxed">{children}</div>
    </SkeuomorphicElement>
  );
}

/**
 * Skeuomorphic Toggle Switch
 */
export function SkeuomorphicToggle({
  isOn,
  onChange,
}: {
  isOn: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <motion.button
      className="relative w-14 h-8 rounded-full focus:outline-none"
      style={{
        background: isOn
          ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
          : "linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)",
        boxShadow: isOn
          ? "inset -2px -2px 5px rgba(0,0,0,0.1), inset 2px 2px 5px rgba(255,255,255,0.3), 0 4px 8px rgba(0,0,0,0.1)"
          : "inset -2px -2px 5px rgba(0,0,0,0.1), inset 2px 2px 5px rgba(255,255,255,0.7), 0 4px 8px rgba(0,0,0,0.1)",
      }}
      onClick={() => onChange(!isOn)}
    >
      <motion.div
        className="absolute top-1 w-6 h-6 bg-white rounded-full"
        style={{
          boxShadow:
            "0 2px 4px rgba(0,0,0,0.2), inset -1px -1px 2px rgba(0,0,0,0.1)",
        }}
        animate={{
          x: isOn ? 28 : 2,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      />
    </motion.button>
  );
}

/**
 * Skeuomorphic Slider
 */
export function SkeuomorphicSlider({
  value,
  onChange,
  min = 0,
  max = 100,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="w-full px-4">
      <motion.div
        className="relative h-4 rounded-full bg-gradient-to-r from-gray-200 to-gray-300"
        style={{
          boxShadow:
            "inset -1px -1px 3px rgba(0,0,0,0.1), inset 1px 1px 3px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        {/* Progress fill */}
        <motion.div
          className="absolute h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{
            boxShadow:
              "0 2px 4px rgba(59, 130, 246, 0.3), inset -1px -1px 2px rgba(0,0,0,0.1)",
          }}
        />

        {/* Thumb */}
        <motion.input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-pointer"
          style={{
            WebkitAppearance: "none",
            appearance: "none",
          }}
        />

        {/* Visual thumb indicator */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white pointer-events-none"
          animate={{ left: `calc(${percentage}% - 12px)` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.2), inset -1px -1px 2px rgba(0,0,0,0.1), inset 1px 1px 2px rgba(255,255,255,0.5)",
          }}
        />
      </motion.div>

      {/* Value label */}
      <div className="text-center text-sm mt-2 font-semibold text-gray-600">
        {value}
      </div>
    </div>
  );
}
