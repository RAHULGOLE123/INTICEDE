"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

type CounterProps = {
  target: number;
  suffix?: string;
  prefix?: string;
};

const Counter = ({ target, suffix = "+", prefix }: CounterProps) => {
  const ref = useRef(null);

  // KEY CHANGE #1: Removed `once: true`.
  // This allows `isInView` to become `false` again when the element leaves the screen.
  const isInView = useInView(ref, {
    amount: 0.5,
  });

  const motionValue = useMotionValue(0);
  
  const spring = useSpring(motionValue, {
    stiffness: 100,
    damping: 30,
  });

  const rounded = useTransform(spring, (latest) => Math.round(latest));

  // KEY CHANGE #2: Added the `else` block back.
  // This resets the counter to 0 when it's no longer in view,
  // allowing the animation to restart from the beginning on the next scroll.
  useEffect(() => {
    if (isInView) {
      motionValue.set(target);
    } else {
      motionValue.set(0);
    }
  }, [isInView, motionValue, target]);

  return (
    <span className="font-Grown" ref={ref}>
      {prefix && <span>{prefix}</span>}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

export default Counter;