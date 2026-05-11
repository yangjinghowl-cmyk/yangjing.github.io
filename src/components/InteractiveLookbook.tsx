import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const xgtFiles = import.meta.glob('/public/qbh/zdxgt/*.{png,jpg,jpeg,webp}', { eager: true });
const dynamicXgtPages = Object.keys(xgtFiles)
  .filter(path => !path.includes('ss_07') && !path.includes('ss_08') && !path.includes('ss_09') && !path.includes('ss_10'))
  .map((path, index) => {
    let label = `最新效果图 ${index + 1}`;
    if (path.includes('ss_11')) label = "秋季专区";
    else if (path.includes('ss_12')) label = "冬季专区";
    return {
      img: (xgtFiles[path] as any).default,
      label
    };
  });

const zdxgtUploadedFiles = import.meta.glob('/public/zdxgt/*.{png,jpg,jpeg,webp}', { eager: true });
const uploadedXgtPages = Object.keys(zdxgtUploadedFiles)
  .sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.pop() || '0', 10);
    const numB = parseInt(b.match(/\d+/)?.pop() || '0', 10);
    return numA - numB;
  })
  .map((path, index) => {
  let label = `终端效果图 ${index + 1}`;
  if (path.includes('ss_07') || index === 0) label = "门店全景";
  if (path.includes('ss_08') || index === 1) label = "橱窗展示";
  if (path.includes('ss_09') || index === 2) label = "春季专区";
  if (path.includes('ss_10') || index === 3) label = "夏季专区";
  return {
    img: (zdxgtUploadedFiles[path] as any).default,
    label
  };
});

const xgtPagesToDisplay = [
  ...dynamicXgtPages
];

const cjxpFiles = import.meta.glob('/public/qbh/cjxp/*.{png,jpg,jpeg,webp}', { eager: true });
const cjxpFallbackFiles = import.meta.glob('/public/cjxp/*.{png,jpg,jpeg,webp}', { eager: true });
const dynamicCjxpPages = [
  ...Object.keys(cjxpFiles).map(path => (cjxpFiles[path] as any).default),
  ...Object.keys(cjxpFallbackFiles).map(path => (cjxpFallbackFiles[path] as any).default)
].map((resolvedUrl, index) => ({
  img: resolvedUrl,
  label: `春季新品主推 ${index + 1}`,
}));

const wlzsFolderFiles = import.meta.glob('/public/wlzs/*.{png,jpg,jpeg,webp}', { eager: true });

const dynamicWlzsPages = Object.keys(wlzsFolderFiles)
  .sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.pop() || '0', 10);
    const numB = parseInt(b.match(/\d+/)?.pop() || '0', 10);
    return numA - numB;
  })
  .map((path, index) => ({
    img: (wlzsFolderFiles[path] as any).default,
    label: `物料展示 ${index + 1}`
  }));

const xjxpFiles = import.meta.glob('/public/qbh/xjxp/*.{png,jpg,jpeg,webp}', { eager: true });
const xjxpFallbackFiles = import.meta.glob('/public/xjxp/*.{png,jpg,jpeg,webp}', { eager: true });
const dynamicXjxpPages = [
  ...Object.keys(xjxpFiles).map(path => (xjxpFiles[path] as any).default),
  ...Object.keys(xjxpFallbackFiles).map(path => (xjxpFallbackFiles[path] as any).default)
].map((resolvedUrl, index) => ({
  img: resolvedUrl,
  label: `夏季新品主推 ${index + 1}`
}));

const PDF_DATA = {
  title: "2025 七波辉春夏新品上市",
  chapters: [
    {
      id: "spring",
      title: "春季产品主推",
      pages: dynamicCjxpPages
    },
    {
      id: "summer",
      title: "夏季产品主推",
      pages: dynamicXjxpPages
    },
    {
      id: "renderings",
      title: "终端效果图",
      pages: [
        ...uploadedXgtPages,
        ...xgtPagesToDisplay
      ]
    },
    {
      id: "materials",
      title: "新品上市物料",
      pages: [
        ...dynamicWlzsPages
      ]
    }
  ]
};

export const InteractiveLookbook = ({ onClose }: { onClose: () => void }) => {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [activePageIndex, setActivePageIndex] = useState(0);

  const chapter = PDF_DATA.chapters[activeChapterIndex];
  const pages = chapter.pages;
  const currentImage = pages[activePageIndex]?.img;
  
  // Anti-download logic
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  const nextSlide = () => {
    if (activePageIndex < pages.length - 1) {
      setActivePageIndex(activePageIndex + 1);
    } else if (activeChapterIndex < PDF_DATA.chapters.length - 1) {
      setActiveChapterIndex(activeChapterIndex + 1);
      setActivePageIndex(0);
    }
  };

  const prevSlide = () => {
    if (activePageIndex > 0) {
      setActivePageIndex(activePageIndex - 1);
    } else if (activeChapterIndex > 0) {
      setActiveChapterIndex(activeChapterIndex - 1);
      setActivePageIndex(PDF_DATA.chapters[activeChapterIndex - 1].pages.length - 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[200] bg-zinc-950 flex flex-col pt-safe text-white overflow-hidden"
    >
      {/* Header */}
      <div className="absolute top-0 inset-x-0 z-30 px-6 py-6 flex items-center justify-between pointer-events-none">
        
        <div className="flex flex-col gap-1 drop-shadow-md">
          <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold">{PDF_DATA.title}</p>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">{chapter.title}</h2>
        </div>

        <button 
          onClick={onClose}
          className="pointer-events-auto w-12 h-12 rounded-full bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md flex items-center justify-center transition-all duration-300"
        >
          ✕
        </button>
      </div>

      {/* Main Content Area */}
      <div className="relative flex-1 w-full h-full flex flex-col md:flex-row">
        
        {/* Navigation Sidebar (Desktop) / Bottom Bar (Mobile varies) */}
        <div className="hidden md:flex flex-col justify-center w-64 p-8 border-r border-white/10 z-20 bg-black/40 backdrop-blur-sm">
           <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-8 font-bold">Chapters</h3>
           <div className="space-y-4">
              {PDF_DATA.chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  onClick={() => { setActiveChapterIndex(idx); setActivePageIndex(0); }}
                  className={`block text-left w-full text-sm font-medium transition-all ${activeChapterIndex === idx ? 'text-white opacity-100 pl-4 border-l-2 border-white' : 'text-white/40 hover:text-white/80 border-l-2 border-transparent pl-4'}`}
                >
                  {ch.title}
                </button>
              ))}
           </div>
        </div>

        {/* Presentation Stage */}
        <div className="relative flex-1 h-full flex items-center justify-center p-4 md:p-12 group select-none">
           {/* Previous Trigger Area */}
           <div 
             className="absolute left-0 inset-y-0 w-1/4 z-10 cursor-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2232%22 height=%2232%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22M15 18l-6-6 6-6%22/></svg>'),_auto]"
             onClick={prevSlide}
           />
           {/* Next Trigger Area */}
           <div 
             className="absolute right-0 inset-y-0 w-3/4 z-10 cursor-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2232%22 height=%2232%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22M9 18l6-6-6-6%22/></svg>'),_auto]"
             onClick={nextSlide}
           />
           
           <AnimatePresence mode="wait">
             <motion.div
                key={`${activeChapterIndex}-${activePageIndex}`}
                initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-w-full max-h-full rounded-2xl overflow-hidden shadow-2xl shadow-black ring-1 ring-white/10"
                style={{ aspectRatio: '16/9' }}
             >
                {/* Fallback image style with simulated PDF page loading */}
                <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center animate-pulse">
                   <div className="text-white/20 font-mono text-sm tracking-widest uppercase">Loading PDF Artifact...</div>
                </div>
                
                {/* 
                  Since we don't have the actual images yet, using a beautiful generic placeholder 
                  The user will drop images in public/lookbook folder to have them show up.
                  We add pointer-events-none to prevent dragging the image to save it. 
                */}
                <img 
                  src={currentImage} 
                  onError={(e) => {
                    // Fallback visually if image is missing so it still looks like an interactive demo
                    (e.target as HTMLImageElement).style.opacity = '0';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                  className={`relative z-10 w-full h-full object-contain pointer-events-none transition-all duration-500 ${
                    (pages[activePageIndex] as any)?.invert ? 'invert hue-rotate-180 bg-transparent' : 'bg-zinc-900'
                  }`} 
                  alt="Presentation Page" 
                />
                
                <div className="hidden absolute inset-0 z-10 flex flex-col items-center justify-center bg-zinc-900">
                  <div className="w-16 h-16 border-t-2 border-white/20 rounded-full animate-spin mb-4"></div>
                  <p className="text-white/50 text-xs tracking-widest font-mono">PLEASE ADD {currentImage} TO PUBLIC/LOOKBOOK</p>
                  <p className="text-white/80 font-bold text-2xl mt-4 max-w-md text-center">{pages[activePageIndex]?.label}</p>
                </div>
             </motion.div>
           </AnimatePresence>

           <div className="absolute bottom-6 inset-x-0 flex justify-center z-20 pointer-events-none">
              <div className="bg-black/50 backdrop-blur-md px-6 py-3 rounded-full flex gap-3 shadow-xl border border-white/10 pointer-events-auto">
                 {PDF_DATA.chapters.map((ch, idx) => (
                    <div key={ch.id} className="flex gap-1.5 items-center mr-2 last:mr-0">
                      {ch.pages.map((_, pIdx) => (
                        <button
                          key={pIdx}
                          onClick={() => { setActiveChapterIndex(idx); setActivePageIndex(pIdx); }}
                          className={`h-1.5 transition-all duration-300 rounded-full ${activeChapterIndex === idx && activePageIndex === pIdx ? 'w-6 bg-white' : activeChapterIndex === idx ? 'w-2 bg-white/40 hover:bg-white/60' : 'w-1.5 bg-white/20 hover:bg-white/40'}`}
                        />
                      ))}
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};
