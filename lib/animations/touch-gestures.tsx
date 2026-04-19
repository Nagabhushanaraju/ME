/**
 * 👆 Touch Gesture Animations
 * Swipe, pinch, rotate, long-press, multi-touch support
 * Works on mobile and desktop with mouse events
 */

"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface TouchGestureProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onLongPress?: () => void;
  className?: string;
}

export function TouchGestureDetector({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  onLongPress,
  className = "",
}: TouchGestureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const touchStart = useRef({ x: 0, y: 0, time: 0 });
  const [isLongPressed, setIsLongPressed] = useState(false);
  const longPressTimer = useRef<NodeJS.Timeout>();

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      touchStart.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };

      // Start long press timer
      longPressTimer.current = setTimeout(() => {
        setIsLongPressed(true);
        onLongPress?.();
      }, 500);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
    setIsLongPressed(false);

    if (e.changedTouches.length === 1 && !isLongPressed) {
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStart.current.x;
      const deltaY = touch.clientY - touchStart.current.y;
      const deltaTime = Date.now() - touchStart.current.time;

      const minDistance = 50;
      const maxTime = 300;

      if (Math.abs(deltaX) > minDistance && deltaTime < maxTime) {
        if (deltaX > 0) {
          onSwipeRight?.();
        } else {
          onSwipeLeft?.();
        }
      }

      if (Math.abs(deltaY) > minDistance && deltaTime < maxTime) {
        if (deltaY > 0) {
          onSwipeDown?.();
        } else {
          onSwipeUp?.();
        }
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    touchStart.current = { x: e.clientX, y: e.clientY, time: Date.now() };

    longPressTimer.current = setTimeout(() => {
      setIsLongPressed(true);
      onLongPress?.();
    }, 500);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
    setIsLongPressed(false);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {children}
    </motion.div>
  );
}

/**
 * Swipeable Carousel
 */
interface SwipeableCarouselProps {
  items: React.ReactNode[];
  onSwipe?: (direction: "left" | "right") => void;
}

export function SwipeableCarousel({
  items,
  onSwipe,
}: SwipeableCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleSwipeLeft = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % items.length);
    onSwipe?.("left");
  };

  const handleSwipeRight = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    onSwipe?.("right");
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <TouchGestureDetector
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
      className="relative w-full h-96 overflow-hidden rounded-lg"
    >
      <motion.div
        key={currentIndex}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          x: { type: "spring", stiffness: 300, damping: 30 },
          opacity: { duration: 0.2 },
        }}
        className="absolute inset-0"
      >
        {items[currentIndex]}
      </motion.div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {items.map((_, idx) => (
          <motion.button
            key={idx}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === currentIndex ? "bg-white" : "bg-white/40"
            }`}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </TouchGestureDetector>
  );
}

/**
 * Pinch to Zoom
 */
interface PinchToZoomProps {
  children: React.ReactNode;
  className?: string;
  minZoom?: number;
  maxZoom?: number;
}

export function PinchToZoom({
  children,
  className = "",
  minZoom = 1,
  maxZoom = 4,
}: PinchToZoomProps) {
  const [scale, setScale] = useState(1);
  const touchDistanceRef = useRef(0);

  const getDistance = (touches: any) => {
    if (touches.length < 2) return 0;
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      touchDistanceRef.current = getDistance(e.touches);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const currentDistance = getDistance(e.touches);
      const diff = currentDistance - touchDistanceRef.current;
      const newScale = Math.max(minZoom, Math.min(maxZoom, scale + diff * 0.01));
      setScale(newScale);
    }
  };

  const handleTouchEnd = () => {
    touchDistanceRef.current = 0;
  };

  return (
    <motion.div
      className={className}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ scale }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Rotate on Gesture
 */
export function RotateOnGesture({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [rotation, setRotation] = useState(0);
  const touchStartRef = useRef({ angle: 0, initialAngle: 0 });

  const getAngle = (touches: any) => {
    if (touches.length < 2) return 0;
    const dx = touches[1].clientX - touches[0].clientX;
    const dy = touches[1].clientY - touches[0].clientY;
    return Math.atan2(dy, dx) * (180 / Math.PI);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const angle = getAngle(e.touches);
      touchStartRef.current = {
        angle,
        initialAngle: rotation,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const angle = getAngle(e.touches);
      const diff = angle - touchStartRef.current.angle;
      setRotation(touchStartRef.current.initialAngle + diff);
    }
  };

  return (
    <motion.div
      className={className}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      animate={{ rotate: rotation }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Draggable Element
 */
interface DraggableProps {
  children: React.ReactNode;
  onDragEnd?: (info: { x: number; y: number }) => void;
  className?: string;
  constraint?: "horizontal" | "vertical" | "none";
}

export function Draggable({
  children,
  onDragEnd,
  className = "",
  constraint = "none",
}: DraggableProps) {
  const dragVariants = {
    horizontal: {
      x: [-500, 500],
    },
    vertical: {
      y: [-500, 500],
    },
    none: {
      x: [-500, 500],
      y: [-500, 500],
    },
  };

  return (
    <motion.div
      className={`cursor-grab active:cursor-grabbing ${className}`}
      drag={constraint === "none" ? true : constraint === "horizontal" ? "x" : "y"}
      dragElastic={0.2}
      dragTransition={{ power: 0.3, restDelta: 0.001 }}
      onDragEnd={(_, info) => {
        onDragEnd?.({ x: info.offset.x, y: info.offset.y });
      }}
      whileDrag={{ scale: 1.05 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Haptic Feedback Simulation (visual pulse)
 */
export function HapticFeedback({
  children,
  className = "",
  intensity = "medium",
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: "light" | "medium" | "heavy";
}) {
  const [trigger, setTrigger] = useState(false);

  const pulseVariants = {
    light: { scale: [1, 1.05, 1], duration: 0.15 },
    medium: { scale: [1, 1.1, 1], duration: 0.2 },
    heavy: { scale: [1, 1.15, 0.95, 1], duration: 0.3 },
  };

  const handleInteraction = () => {
    // Trigger haptic feedback if available
    if ("vibrate" in navigator) {
      const pattern =
        intensity === "light" ? 10 : intensity === "medium" ? 20 : [30, 10, 30];
      navigator.vibrate(pattern);
    }
    setTrigger(!trigger);
  };

  return (
    <motion.div
      className={className}
      onClick={handleInteraction}
      animate={trigger ? pulseVariants[intensity] : {}}
    >
      {children}
    </motion.div>
  );
}

/**
 * Multi-touch aware component
 */
export function MultiTouchResponsive({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [touchCount, setTouchCount] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchCount(e.touches.length);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchCount(Math.max(0, e.touches.length));
  };

  return (
    <motion.div
      className={className}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      animate={{
        scale: 1 + (touchCount - 1) * 0.1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}
