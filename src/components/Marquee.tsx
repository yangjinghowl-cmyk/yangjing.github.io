import { motion, useScroll, useTransform } from 'motion/react';
import React, { useRef } from 'react';

const GIFS_ROW_1 = [
  "/work/work6.jpg",
  "/work/work7.jpg",
  "/work/work3.jpg",
  "/work/work2.jpg",
  "/work/work5.jpg",
  "/work/work11.jpg",
];

const GIFS_ROW_2 = [
  "/work/work7.jpg",
  "/work/work8.jpg",
  "/work/work9.jpg",
  "/work/work10.jpg",
  "/work/work1.jpg",
  "/work/work12.jpg",
  "/work/work13.jpg",
];

export const MarqueeSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-500, 0]);

  return (
    <section ref={containerRef} className="py-24 bg-dark overflow-hidden flex flex-col gap-8">
      <motion.div style={{ x: x1 }} className="flex gap-8 whitespace-nowrap px-4 translate-x-1/4">
        {[...GIFS_ROW_1, ...GIFS_ROW_1].map((gif, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 5) * 0.1 }}
            whileHover={{ scale: 1.05, rotate: 1, zIndex: 10 }}
            className="flex-none w-[300px] h-[200px] rounded-2xl overflow-hidden glass p-1 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-[0_0_40px_-5px_rgba(236,72,153,0.8)]"
          >
            <img 
              src={gif} 
              alt="Portfolio Work" 
              className="w-full h-full object-cover rounded-xl transition-all duration-700" 
            />
          </motion.div>
        ))}
      </motion.div>

      <motion.div style={{ x: x2 }} className="flex gap-8 whitespace-nowrap px-4 -translate-x-1/4">
        {[...GIFS_ROW_2, ...GIFS_ROW_2].map((gif, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 5) * 0.1 }}
            whileHover={{ scale: 1.05, rotate: -1, zIndex: 10 }}
            className="flex-none w-[300px] h-[200px] rounded-2xl overflow-hidden glass p-1 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-[0_0_40px_-5px_rgba(236,72,153,0.8)]"
          >
            <img 
              src={gif} 
              alt="Portfolio Work" 
              className="w-full h-full object-cover rounded-xl transition-all duration-700" 
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
