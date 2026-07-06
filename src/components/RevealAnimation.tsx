import React from 'react';
import { motion } from 'motion/react';

interface RevealAnimationProps {
  children: React.ReactNode;
  variant?: 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale-in';
  delay?: number;
  duration?: number;
  className?: string;
  key?: any;
}

export default function RevealAnimation({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.8,
  className = ""
}: RevealAnimationProps) {
  const getVariants = () => {
    switch (variant) {
      case 'fade-in':
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 }
        };
      case 'fade-left':
        return {
          hidden: { opacity: 0, x: 40 },
          visible: { opacity: 1, x: 0 }
        };
      case 'fade-right':
        return {
          hidden: { opacity: 0, x: -40 },
          visible: { opacity: 1, x: 0 }
        };
      case 'scale-in':
        return {
          hidden: { opacity: 0, scale: 0.95 },
          visible: { opacity: 1, scale: 1 }
        };
      case 'fade-up':
      default:
        return {
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 }
        };
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }} // Elegant ease-out-expo
      variants={getVariants()}
      className={className}
    >
      {children}
    </motion.div>
  );
}
