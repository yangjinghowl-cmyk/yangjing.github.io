import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import React, { useRef, useState } from 'react';
import { FadeIn, LiveProjectButton } from './Common';

const PROJECTS = [
  {
    id: 1,
    title: "Autonomous Concept Vehicle",
    titleCn: "“春曦·刺桐智乘”观光无人驾驶概念车",
    tags: ["Automotive", "Product Design"],
    video: "/毕设视频.mp4",
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=1200",
    color: "#1a1a1a",
    boardImage: "/board.jpg"
  },
  {
    id: 2,
    title: "Shared Bus Stop",
    titleCn: "共享式一公交站牌",
    tags: ["Product Design", "Public Facility Design"],
    image: "/work/work12.jpg",
    boardImage: "/board2.jpg",
    color: "#222222"
  },
  {
    id: 3,
    title: "Jellyfish Folding Umbrella",
    titleCn: "水母伞一折叠伞",
    tags: ["Product Design", "Umbrella Redesign"],
    image: "/work/work11.jpg",
    boardImage: "/board3.jpg",
    color: "#0a0a0a"
  },
  {
    id: 4,
    title: "A+ Page Visual Creation",
    titleCn: "A + 页面视觉创作专区",
    tags: ["Visual Design", "E-commerce"],
    image: "/polo封面.jpg",
    boardImage: "/board2.jpg",
    color: "#222222"
  }
];

const poloaFiles = import.meta.glob('/public/polo a+/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', { eager: true });
const POLOA_IMAGES = Object.values(poloaFiles).map((mod: any) => mod.default);

const ImageLoader = ({ src, alt }: { src: string; alt: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full">
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-dark/20 py-24">
          <div className="w-12 h-12 border-2 border-pink-500/30 border-t-pink-500 rounded-full animate-spin mb-4"></div>
          <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] animate-pulse">
            正在加载高清展板...
          </p>
        </div>
      )}
      
      {hasError && (
        <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
          <p className="text-pink-500 font-bold mb-2">图片加载失败</p>
          <p className="text-white/40 text-xs max-w-md">
            加载图片时出现问题，请稍后再试。
          </p>
        </div>
      )}

      <img
        src={src}
        alt={alt}
        className={`w-full h-auto transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${hasError ? 'hidden' : 'block'}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />
    </div>
  );
};

const ProjectCard = ({ project, index, range, targetScale, setSelectedProject }: any) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"]
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(scrollYProgress, range, [1, targetScale]);

  return (
    <div ref={containerRef} className="mb-24 last:mb-0 px-6">
      <motion.div
        onClick={() => {
          if (project.boardImage) {
            setSelectedProject(project);
          }
        }}
        style={{
          backgroundColor: project.color,
        }}
        whileHover={{ y: -10 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`relative h-[600px] w-full max-w-5xl mx-auto rounded-[40px] overflow-hidden border border-white/10 shadow-2xl hover:shadow-[0_0_40px_-5px_rgba(236,72,153,0.8)] transition-all duration-500 flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} ${project.boardImage ? 'cursor-pointer' : ''}`}
      >
        <div className="w-full md:w-[45%] p-12 flex flex-col justify-between">
          <div>
            <div className="flex gap-2 mb-8">
              {project.tags.map((tag: any) => (
                <span key={tag} className="text-[10px] uppercase font-bold tracking-widest border border-white/20 px-3 py-1 rounded-full opacity-60">
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-4xl font-bold uppercase leading-tight mb-4">
              {project.title}
              <br />
              <span className="chinese-sub text-lg opacity-40">{project.titleCn}</span>
            </h3>
          </div>

          <div>
            <LiveProjectButton 
              onClick={(e) => {
                if (project.boardImage) {
                  e.stopPropagation();
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }} 
            />
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <motion.div style={{ scale: imageScale }} className="w-full h-full">
            {project.video ? (
              <video
                src={project.video}
                poster={project.image}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            )}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <section id="projects" className="bg-dark pt-32 md:pt-48 pb-32">
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col p-4 md:p-12 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-7xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="fixed top-8 right-8 z-[110] w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-3xl font-light transition-colors"
              >
                ×
              </button>
              
              <div className="flex flex-col gap-8">
                <div className="text-center">
                  <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
                    {selectedProject.title}
                  </h3>
                  <p className="chinese-sub text-lg opacity-40">{selectedProject.titleCn}</p>
                </div>
                
                {selectedProject.id === 4 ? (
                  <div className="columns-2 gap-4 max-w-7xl mx-auto px-4">
                    {POLOA_IMAGES.map((img, idx) => (
                      <div key={idx} className="break-inside-avoid relative rounded-xl overflow-hidden shadow-2xl bg-white/5 border border-white/10 group mb-4">
                        <img loading="lazy" src={img} alt={`${selectedProject.title} ${idx + 1}`} className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white/5 border border-white/10 min-h-[400px] flex items-center justify-center">
                    <ImageLoader src={selectedProject.boardImage} alt={selectedProject.title} />
                  </div>
                )}

                <div className="pb-12 text-center flex flex-col items-center gap-4">
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="glass px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-all font-sans"
                    >
                      Close Viewer 关闭
                    </button>
                    {selectedProject.externalBoardLink && (
                      <a 
                        href={selectedProject.externalBoardLink}
                        target="_blank"
                        rel="noreferrer"
                        className="glass-strong px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white/20 transition-all flex items-center gap-2 text-pink-400 border-pink-500/30"
                      >
                        Open Original ☁️
                      </a>
                    )}
                  </div>
                  <p className="text-white/20 text-[10px] uppercase tracking-widest">
                    If image doesn't load due to file size, use "Open Original"
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6 mb-24">
        <FadeIn>
          <h2 className="hero-heading text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            Projects <span className="chinese-sub text-lg ml-2 opacity-30">| 作品案例</span>
          </h2>
        </FadeIn>
      </div>

      <div className="relative">
        {PROJECTS.map((project, i) => {
          const targetScale = 1 - ((PROJECTS.length - i) * 0.05);
          return (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
              setSelectedProject={setSelectedProject}
            />
          );
        })}
      </div>

      <div className="container mx-auto px-6 mt-24 text-center">
        <FadeIn>
          <p className="text-white/40 uppercase tracking-[0.4em] text-xs mb-8 font-light">Interested in working together?</p>
          <h3 className="text-4xl md:text-7xl font-bold uppercase tracking-tighter mb-12">
            Let's talk
          </h3>
          <div className="flex justify-center">
            <motion.a
                href="#contact-card"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact-card')?.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-strong px-12 py-6 rounded-full text-xl font-bold tracking-widest uppercase hover:bg-white/20 transition-all flex items-center gap-4 group"
            >
                Contact me <span className="text-white/40 font-light ml-1 text-chinese">联络我</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
