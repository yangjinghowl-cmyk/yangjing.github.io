import { motion, useSpring, useTransform, useMotionValue } from 'motion/react';
import React, { useRef, useState } from 'react';

/**
 * Magnet Component
 * Makes children follow mouse movement with a magnetic pull effect.
 */
export const Magnet = ({ children, padding = 40 }: { children: React.ReactNode; padding?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    x.set(distanceX * 0.35);
    y.set(distanceY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="relative z-10"
    >
      {children}
    </motion.div>
  );
};

/**
 * FadeIn Component
 * Reveals content as it enters the viewport.
 */
export const FadeIn = ({ children, delay = 0, direction = 'up', className }: { children: React.ReactNode; delay?: number; direction?: 'up' | 'down' | 'left' | 'right' | 'none'; className?: string }) => {
  const directions = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * AnimatedText Component
 * Animates text words or characters.
 */
export const AnimatedText = ({ text, chineseText, className, delay = 0 }: { text: string; chineseText?: string; className?: string; delay?: number }) => {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i + delay },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <div className={className}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-wrap"
      >
        {words.map((word, index) => (
          <motion.span
            variants={child}
            key={index}
            className="mr-[0.25em]"
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
      {chineseText && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: delay + 0.5 }}
          className="chinese-sub mt-2"
        >
          {chineseText}
        </motion.p>
      )}
    </div>
  );
};

/**
 * Buttons with Glass Effects
 */
export const ContactButton = () => (
  <motion.a
    href="#contact-card"
    onClick={(e) => {
      e.preventDefault();
      document.getElementById('contact-card')?.scrollIntoView({ behavior: 'smooth' });
    }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="glass-strong px-8 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white/20 transition-colors flex items-center justify-center gap-2 group w-full md:w-auto cursor-pointer"
  >
    Let's Talk <span className="chinese-sub ml-1 !opacity-40">联络我</span>
    <motion.span
      animate={{ x: [0, 5, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
    >
      →
    </motion.span>
  </motion.a>
);

export const LiveProjectButton = ({ href = "#", onClick }: { href?: string; onClick?: (e: React.MouseEvent) => void }) => (
  <motion.a
    href={href}
    onClick={onClick}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="glass px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center gap-2 hover:bg-white/10 transition-colors cursor-pointer"
  >
    Live Project <span className="chinese-sub !opacity-40">在线预览</span>
  </motion.a>
);
