/**
 * 🌊 Liquid Glass Animation
 * SVG blob morphing with fluid dynamics and glassmorphic effect
 * Creates organic, smooth shape transitions
 */

"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface LiquidGlassProps {
  width?: number;
  height?: number;
  colors?: [string, string];
  speed?: "slow" | "medium" | "fast";
  complexity?: "simple" | "medium" | "complex";
  className?: string;
  interactive?: boolean;
}

export const LiquidGlass = React.forwardRef<SVGSVGElement, LiquidGlassProps>(
  (
    {
      width = 200,
      height = 200,
      colors = ["#8B5CF6", "#3B82F6"],
      speed = "medium",
      complexity = "medium",
      className = "",
      interactive = false,
    },
    ref
  ) => {
    const svgRef = useRef<SVGSVGElement>(ref as any);
    const pathRef = useRef<SVGPathElement>(null);

    const speedValues = { slow: 8, medium: 5, fast: 3 };
    const duration = speedValues[speed];

    // Generate morphing path keyframes
    const generateBlobs = () => {
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) / 3;

      const createBlob = (
        offset: number,
        variation: number
      ): string => {
        let path = `M ${centerX} ${centerY - radius - variation}`;

        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const nextAngle = ((i + 1) / 8) * Math.PI * 2;

          const r = radius + Math.sin(angle * 3 + offset) * (radius * 0.3 * variation);
          const x = centerX + Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;

          const nr =
            radius +
            Math.sin(nextAngle * 3 + offset) * (radius * 0.3 * variation);
          const nx = centerX + Math.cos(nextAngle) * nr;
          const ny = centerY + Math.sin(nextAngle) * nr;

          const cpx =
            centerX +
            Math.cos(angle + Math.PI / 8) *
              (radius * 1.2 + Math.sin(angle * 2 + offset) * radius * 0.2);
          const cpy =
            centerY +
            Math.sin(angle + Math.PI / 8) *
              (radius * 1.2 + Math.sin(angle * 2 + offset) * radius * 0.2);

          path += ` Q ${cpx} ${cpy}, ${nx} ${ny}`;
        }

        path += " Z";
        return path;
      };

      return [
        createBlob(0, 1),
        createBlob(Math.PI / 4, 0.8),
        createBlob(Math.PI / 2, 0.9),
        createBlob((Math.PI * 3) / 4, 0.85),
      ];
    };

    const blobs = generateBlobs();

    const keyframes: string[] = blobs;

    const containerVariants = {
      animate: {
        scale: [1, 1.05, 1],
        transition: {
          duration: duration,
          repeat: Infinity,
          ease: "easeInOut",
        },
      },
    };

    return (
      <motion.svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={`drop-shadow-lg ${className}`}
        variants={containerVariants}
        animate="animate"
      >
        {/* Background gradient */}
        <defs>
          <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors[0]} stopOpacity="0.8" />
            <stop offset="100%" stopColor={colors[1]} stopOpacity="0.6" />
          </linearGradient>

          <filter id="liquidGlassFilter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.9" />
            </feComponentTransfer>
          </filter>

          {/* Morphing filter */}
          <feDisplacementMap
            id="liquidDisplace"
            in="SourceGraphic"
            scale="2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </defs>

        {/* Animated blob path */}
        <motion.path
          ref={pathRef}
          d={keyframes[0]}
          fill="url(#liquidGradient)"
          filter="url(#liquidGlassFilter)"
          animate={{
            d: keyframes,
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Glass highlight overlay */}
        <ellipse
          cx={width / 2 - 20}
          cy={height / 2 - 20}
          rx="30"
          ry="35"
          fill="white"
          opacity="0.3"
          filter="url(#liquidGlassFilter)"
        />
      </motion.svg>
    );
  }
);

LiquidGlass.displayName = "LiquidGlass";

/**
 * Liquid Glass Background - Full viewport version
 */
export function LiquidGlassBackground({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Multiple blobs layered */}
      <motion.div
        className="absolute top-1/4 left-1/4 opacity-30"
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <LiquidGlass
          width={300}
          height={300}
          colors={["#8B5CF6", "#EC4899"]}
          speed="slow"
        />
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 right-1/4 opacity-20"
        animate={{
          x: [0, -60, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <LiquidGlass
          width={400}
          height={400}
          colors={["#3B82F6", "#06B6D4"]}
          speed="slow"
        />
      </motion.div>

      <motion.div
        className="absolute top-1/2 right-1/3 opacity-25"
        animate={{
          x: [0, 40, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      >
        <LiquidGlass
          width={250}
          height={250}
          colors={["#10B981", "#14B8A6"]}
          speed="slow"
        />
      </motion.div>
    </div>
  );
}

/**
 * Interactive Liquid Glass - follows mouse
 */
export function InteractiveLiquidGlass({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setPosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className={`cursor-pointer ${className}`}
      animate={{
        x: position.x * 0.1,
        y: position.y * 0.1,
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <LiquidGlass
        ref={ref}
        width={200}
        height={200}
        colors={["#8B5CF6", "#3B82F6"]}
        speed="medium"
        interactive
      />
    </motion.div>
  );
}
