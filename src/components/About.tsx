import { motion } from 'motion/react';
import React from 'react';
import { FadeIn, ContactButton } from './Common';

export const AboutSection = () => {
  return (
    <section id="about" className="pt-32 pb-0 relative bg-dark">
      {/* 4 corner 3D decorations (Subtle floating shapes) */}
      <div className="absolute top-20 left-20 w-32 h-32 glass rounded-full blur-2xl opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-40 w-40 h-40 glass rounded-full blur-3xl opacity-10"></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 glass rounded-full blur-xl opacity-10"></div>
      <div className="absolute bottom-40 right-20 w-36 h-36 glass rounded-full blur-2xl opacity-15"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="hero-heading text-6xl md:text-[80px] font-bold uppercase mb-16 flex items-baseline gap-4 drop-shadow-[0_0_15px_rgba(255,61,158,0.8)]">
              About me <span className="chinese-sub text-base ml-2">| 关于我</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mb-16">
              <p className="text-2xl md:text-3xl font-light leading-snug text-white/90 mb-6 uppercase tracking-tight">
                I am a passionate designer with 1 year of working experience. I focus on pattern design, graphic design, and e-commerce visual creation.
              </p>
              <p className="chinese-sub text-base leading-relaxed border-l border-white/10 pl-6 py-2">
                我是一名充满热情的设计师，拥有1年工作经验，专注图案设计、平面视觉与电商创意设计，擅长独立对接需求、原创图案开发与全链路视觉输出，坚持以人为本的设计理念，期待与你共创精彩作品。
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
              {[
                { label: "Location", value: "Xiamen", labelCn: "福建·厦门" },
                { label: "Phone", value: "18959717793", labelCn: "18959717793" },
                { label: "Software", value: "PS/AI/Rhino", labelCn: "常用软件工具" },
                { label: "AIGC", value: "MJ/Gemini", labelCn: "生成式AI工具" }
              ].map((stat, i) => (
                <div key={i} className="glass p-6 rounded-2xl relative group transition-all duration-500 hover:-translate-y-1 hover:border-[#ff3d9e]/30">
                  <div className="absolute inset-0 bg-[#ff3d9e] opacity-0 group-hover:opacity-15 blur-2xl rounded-2xl transition-opacity duration-500 -z-10"></div>
                  <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">{stat.label}</p>
                  <p className="chinese-sub text-[8px] opacity-40 mb-4">{stat.labelCn}</p>
                  <p className="text-base font-bold tracking-tighter text-white drop-shadow-[0_0_8px_#ff3d9e]">{stat.value}</p>
                </div>
              ))}
            </div>
          </FadeIn>


        </div>
      </div>
    </section>
  );
};
