/**
 * 🫧 Popup & Bubble Animations
 * Spring-based popups, bubble morphing, toast notifications, and floating elements
 * Ultra-responsive with physics-based motion
 */

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Spring Popup Component
 */
interface SpringPopupProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: "small" | "medium" | "large";
}

export function SpringPopup({
  isOpen,
  onClose,
  children,
  title,
  size = "medium",
}: SpringPopupProps) {
  const getSizeClass = () => {
    switch (size) {
      case "small":
        return "max-w-sm";
      case "large":
        return "max-w-2xl";
      default:
        return "max-w-lg";
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const popupVariants = {
    hidden: { scale: 0.3, opacity: 0, y: 20 },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
      },
    },
    exit: {
      scale: 0.3,
      opacity: 0,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          <motion.div
            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 ${getSizeClass()}`}
            variants={popupVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20">
              {/* Header */}
              {title && (
                <div className="border-b border-gray-200/20 px-8 py-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
                  <motion.button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </motion.button>
                </div>
              )}

              {/* Content */}
              <div className="px-8 py-6">{children}</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Bubble Element (morphing blobs)
 */
interface BubbleProps {
  children?: React.ReactNode;
  size?: number;
  color?: string;
  className?: string;
  interactive?: boolean;
}

export function Bubble({
  children,
  size = 60,
  color = "#8B5CF6",
  className = "",
  interactive = true,
}: BubbleProps) {
  const [isHovered, setIsHovered] = useState(false);

  const bubbleVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 15 },
    },
    hover: interactive ? { scale: 1.15 } : {},
    tap: interactive ? { scale: 0.95 } : {},
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      x: [0, 5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.div
      className={`relative flex items-center justify-center rounded-full cursor-pointer ${className}`}
      style={{
        width: size,
        height: size,
        background: color,
        boxShadow: `0 8px 24px ${color}40, inset -2px -2px 8px ${color}30`,
      }}
      variants={bubbleVariants}
      initial="initial"
      animate={["animate", "animate"]}
      whileHover={interactive ? "hover" : undefined}
      whileTap={interactive ? "tap" : undefined}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="w-full h-full flex items-center justify-center"
      >
        {children && (
          <div className="text-white text-center font-bold text-sm">
            {children}
          </div>
        )}

        {/* Shine effect */}
        <motion.div
          className="absolute inset-2 rounded-full opacity-0"
          animate={{
            opacity: isHovered ? 0.5 : 0,
          }}
          style={{
            background: `radial-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 70%)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Bubble Group (multiple bubbles with interactive physics)
 */
export function BubbleGroup({
  bubbles,
  className = "",
}: {
  bubbles: { id: string; label: string; color?: string }[];
  className?: string;
}) {
  return (
    <div className={`relative w-full h-96 ${className}`}>
      {bubbles.map((bubble, index) => (
        <motion.div
          key={bubble.id}
          className="absolute"
          initial={{
            x: Math.random() * 300 - 150,
            y: Math.random() * 300 - 150,
          }}
          animate={{
            x: [0, Math.cos((index / bubbles.length) * Math.PI * 2) * 120],
            y: [0, Math.sin((index / bubbles.length) * Math.PI * 2) * 120],
          }}
          transition={{
            duration: 3 + index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Bubble size={60 + index * 10} color={bubble.color}>
            {bubble.label}
          </Bubble>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Floating Action Bubble (FAB)
 */
export function FloatingActionBubble({
  onClick,
  icon: Icon,
  label,
  color = "#8B5CF6",
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label?: string;
  color?: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const expandVariants = {
    collapsed: { scale: 1 },
    expanded: { scale: 1.2 },
  };

  const labelVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      initial="collapsed"
      animate={isExpanded ? "expanded" : "collapsed"}
      variants={expandVariants}
    >
      <motion.button
        onClick={() => {
          onClick();
          setIsExpanded(false);
        }}
        className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow"
        style={{
          background: color,
          boxShadow: `0 8px 24px ${color}60`,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {Icon}
      </motion.button>

      {label && (
        <motion.div
          variants={labelVariants}
          initial="hidden"
          animate={isExpanded ? "visible" : "hidden"}
          className="absolute bottom-20 right-0 bg-gray-900/90 text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium"
        >
          {label}
        </motion.div>
      )}
    </motion.div>
  );
}

/**
 * Toast Notification (bubble-based)
 */
interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  duration?: number;
  onClose: () => void;
}

export function Toast({
  message,
  type = "info",
  duration = 4000,
  onClose,
}: ToastProps) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const bgColor = {
    success: "#10b981",
    error: "#ef4444",
    info: "#3b82f6",
    warning: "#f59e0b",
  }[type];

  const toastVariants = {
    initial: { scale: 0.8, opacity: 0, y: 20 },
    animate: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 25 },
    },
    exit: {
      scale: 0.8,
      opacity: 0,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-4 rounded-full text-white font-medium shadow-lg"
      style={{
        background: bgColor,
        boxShadow: `0 8px 24px ${bgColor}60`,
      }}
      variants={toastVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Icon */}
      <div>
        {type === "success" && "✓"}
        {type === "error" && "✕"}
        {type === "info" && "ℹ"}
        {type === "warning" && "⚠"}
      </div>

      {/* Message */}
      <span>{message}</span>

      {/* Progress bar */}
      <motion.div
        className="absolute inset-0 rounded-full h-1 bottom-0"
        style={{
          background: "rgba(255,255,255,0.4)",
          scaleX: 1,
          transformOrigin: "left",
        }}
        animate={{ scaleX: 0 }}
        transition={{ duration: duration / 1000 }}
      />
    </motion.div>
  );
}

/**
 * Bounce on Scroll (bubble bounces into view)
 */
export function BounceOnScroll({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const bounceVariants = {
    hidden: { scale: 0, y: 50, opacity: 0 },
    visible: {
      scale: 1,
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 15,
        delay: 0.2,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={bounceVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}
