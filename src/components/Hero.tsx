import { motion } from 'motion/react';
import React from 'react';
import { Magnet, ContactButton, FadeIn } from './Common';

export const Navbar = () => {
  const [isBlackBg, setIsBlackBg] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const servicesElement = document.getElementById('services');
      const projectsElement = document.getElementById('projects');
      if (servicesElement) {
        const servicesRect = servicesElement.getBoundingClientRect();
        
        // Change background to black when entering 'services' and until leaving 'services'
        if (servicesRect.top <= 100 && servicesRect.bottom >= 100) {
          setIsBlackBg(true);
        } else {
          setIsBlackBg(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initially
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl px-8 py-4 rounded-full flex items-center justify-between transition-colors duration-500 scale-100 ${
        isBlackBg ? 'bg-black border border-white/10' : 'glass'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-xs">Y.</span>
        </div>
        <span className="font-semibold tracking-tighter text-lg uppercase">Jing <span className="chinese-sub ml-2">图案与产品设计</span></span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium">
        <a href="#about" className="hover:text-white/60 transition-colors">About 关于</a>
        <a href="#services" className="hover:text-white/60 transition-colors">Project 项目经历</a>
        <a href="#projects" className="hover:text-white/60 transition-colors">Projects 作品</a>
        <a href="#contact-card" className="hover:text-white/60 transition-colors font-bold">Contact 联络</a>
      </div>

      <div className="md:hidden">
        <button className="text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </div>
    </motion.nav>
  );
};

export const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        >
          <source src="/脉搏.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-transparent to-dark"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Glow Orbs from theme */}
        <div className="glow-orb top-[-100px] left-[-100px]"></div>
        <div className="glow-orb top-[400px] left-[600px] opacity-60" style={{ background: 'radial-gradient(circle, rgba(187, 204, 215, 0.1) 0%, transparent 70%)' }}></div>
      </div>

      <div className="container mx-auto px-10 relative z-10 flex flex-col md:grid md:grid-cols-12 md:gap-10">
        <div className="col-span-8 flex flex-col justify-center">
          <FadeIn delay={0.2}>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-white/30"></div>
              <div className="text-sm tracking-[0.3em] font-light uppercase">
                Pattern & Product Designer
                <span className="chinese-sub block mt-1">图案设计师｜视觉设计师｜产品设计专业</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <h1 className="hero-heading text-7xl md:text-[9rem] font-black uppercase leading-[0.85] tracking-tighter mb-12">
              Hi,<br /> i'm Jing
            </h1>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="flex gap-12 text-[11px] tracking-widest uppercase opacity-40">
              <div>(01) Pattern Design <span className="chinese-sub text-[8px] ml-1 opacity-50">图案设计</span></div>
              <div>(02) Graphic Visual <span className="chinese-sub text-[8px] ml-1 opacity-50">视觉设计</span></div>
              <div>(03) Product Creation <span className="chinese-sub text-[8px] ml-1 opacity-50">产品设计</span></div>
            </div>
          </FadeIn>
        </div>

        <div className="col-span-4 flex flex-col justify-center pt-20 md:pt-0">
          <FadeIn delay={0.8}>
            <div className="glass p-8 space-y-6">
              <div className="chinese-sub !opacity-40 uppercase">About Me | 关于我</div>
              <p className="text-sm leading-relaxed font-light opacity-80 uppercase tracking-wider">
                Pattern & Product Designer based in Xiamen｜专注图案原创与电商视觉设计
              </p>
              <p className="chinese-sub leading-relaxed">
                坚持以人为本的设计理念，专注图案创意与视觉输出
              </p>
              <div className="pt-4">
                <ContactButton />
              </div>
            </div>
          </FadeIn>
          
          <div className="mt-12 hidden md:block">
            <FadeIn delay={1}>
              <Magnet>
                <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden glass p-2 relative grayscale hover:grayscale-0 transition-all duration-700">
                  <img
                    src="/profile.jpg"
                    alt="Yang Jing Portrait"
                    className="w-full h-full object-cover rounded-2xl object-top shadow-inner"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (img.src.includes('profile.jpg')) {
                        console.warn("Avatar /profile.jpg not found, trying /input_file_0.png...");
                        img.src = "/input_file_0.png";
                      } else if (img.src.includes('input_file_0.png')) {
                        console.warn("Avatar /input_file_0.png not found, using fallback...");
                        img.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800";
                      }
                    }}
                  />
                </div>
              </Magnet>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Hero Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest opacity-40">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-full h-full bg-white origin-top"
          />
        </div>
      </motion.div>
    </section>
  );
};
