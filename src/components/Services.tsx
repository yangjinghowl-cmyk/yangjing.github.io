import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn } from './Common';
import { InteractiveLookbook } from './InteractiveLookbook';

const APLUS_DATA = {
  grid: [
    {
      img: '/A+/sdj (1).jpg',
      title: '圣诞节限定款 / Christmas Edition',
      desc: '融入冰雪与节日彩灯元素，红绿经典撞色搭配雪花纹理，烘托浓烈节日促销氛围。',
    },
    {
      img: '/A+/wsj (1).jpg',
      title: '万圣节奇妙夜 / Halloween Special',
      desc: '南瓜灯与幽灵图案穿插，暗黑紫色调结合荧光细节，打造神秘酷炫的视觉体验。',
    },
    {
      img: '/A+/gej1 (1).jpg',
      title: '感恩节秋实 / Thanksgiving Warmth',
      desc: '枫叶与火鸡暖色调为主，金橘色系营造温馨家庭氛围，强调舒适与陪伴的设计理念。',
    },
    {
      img: '/A+/RC (1).jpg',
      title: '日常基础款 / Daily Basic',
      desc: '极简无印风排版，低饱和莫兰迪色系，大面积留白突出版型剪裁与面料质感，适合长期常规销售。',
    }
  ],
  sections: [
    {
      title: "圣诞节企划系列 / Christmas Series",
      images: ['/A+/sdj (1).jpg', '/A+/sdj (2).jpg', '/A+/sdj (3).jpg', '/A+/sdj (4).jpg', '/A+/sdj (5).jpg', '/A+/sdj (6).jpg']
    },
    {
      title: "万圣节夜惊魂系列 / Halloween Series",
      images: ['/A+/wsj (1).jpg', '/A+/wsj (2).jpg', '/A+/wsj (3).jpg', '/A+/wsj (4).jpg', '/A+/wsj (5).jpg']
    },
    {
      title: "感恩节温情系列 / Thanksgiving Series",
      images: ['/A+/gej1 (1).jpg', '/A+/gej1 (2).jpg', '/A+/gej1 (3).jpg', '/A+/gej1 (4).jpg', '/A+/gej1 (5).jpg', '/A+/gej1 (6).jpg', '/A+/gej2 (1).jpg', '/A+/gej2 (2).jpg', '/A+/gej2 (3).jpg', '/A+/gej2 (4).jpg', '/A+/gej2 (5).jpg', '/A+/gej2 (6).jpg']
    },
    {
      title: "极简日常基础系列 / Daily Series",
      images: ['/A+/RC (1).jpg', '/A+/RC (2).jpg', '/A+/RC (3).jpg', '/A+/RC (4).jpg', '/A+/RC (5).jpg']
    }
  ]
};

const SERVICES = [
  { 
    id: "01", 
    title: "Pattern Design", 
    titleCn: "图案设计", 
    desc: "Specializes in original pattern design and development for diverse apparel categories\n涵盖多服装品类原创图案设计开发",
    projectExperience: {
      titleCn: "图案设计项目经历",
      sections: [
        {
          heading: "一、项目概述",
          content: "本项目核心目标是围绕公司全服饰产品，按季度上新规划、重大节日营销节点，打造差异化、高品质的原创图案设计，优化产品视觉呈现效果、突出产品风格特色，提升产品颜值竞争力与品牌辨识度。项目覆盖全年度4个季度、各类重大节日（如圣诞、黑五、新年等），针对不同服饰品类（男士Polo衫、女士Polo衫、男士亨利衫、男士沙滩衬衫、女士整套睡衣、女士无袖Polo衫等）、不同营销场景，创作专属原创图案，同时依托设计工具提升图案创作效率与视觉质感，确保所有图案符合产品调性与市场审美，兼顾原创性、美观性与商业落地属性，助力产品线上线下销售增长。"
        },
        {
          heading: "二、项目分工",
          items: [
            "1. 运营团队：提供各服饰产品的图案设计需求表格，明确产品品类、图案应用场景、核心设计元素、风格偏好（如男士Polo衫偏好密集型连续纹样），对接确认图案创作方向与核心要求，反馈图案优化意见，明确交付标准。",
            "2. 本人（图案设计岗）：负责原创图案全流程创作，包括需求对接、核心元素拆解、视觉创意构思、图案绘制、无缝排版、样机制作，以及最终定稿输出；同时配合运营团队完成图案上线前的审核与调整，确保图案适配产品落地需求。",
            "3. 相关协作岗位：配合提供产品空白样机素材、产品尺寸参数，协助完成图案应用后的效果监测，同步市场反馈与消费者偏好，助力图案设计迭代优化，保障图案与产品完美适配。"
          ]
        },
        {
          heading: "三、我的项目贡献",
          items: [
            "1. 需求对接与方向把控：主动对接运营团队，精准拆解每季度、每节日的图案设计需求，仔细梳理不同服饰品类的风格调性与市场偏好（如男士品类侧重密集纹样、女士品类侧重简约柔美纹样），结合产品特点与流行趋势，确定图案的创意方向、元素排布、色彩搭配及呈现形式，确保创作方向与产品需求、营销目标高度契合。",
            "2. 全流程创作与落地：独立完成所有不同服饰品类、不同场景原创图案的创意构思与制作，熟练运用设计工具完成核心元素绘制、无缝连续排版，针对不同品类特性打造差异化图案（如男士沙滩衬衫侧重休闲趣味纹样、女士睡衣侧重柔和简约纹样）；同时自主完成产品样机制作，将原创图案应用于对应服饰样机，输出“原创设计稿+样机展示图”整套成品物料，确保图案落地效果直观可查，提升运营团队使用效率。",
            "3. 细节优化与质量把控：严格把控图案的原创性与细节质感，兼顾图案的美观性与实用性，确保连续纹样无缝衔接、元素排布合理、色彩搭配贴合产品调性；结合自身图案设计专业功底，融入原创设计理念，规避同质化，同时确保图案适配不同服饰的尺寸、版型，满足产品生产与展示需求，有效突出产品风格特色与核心优势。",
            "4. 高效落地与迭代：按时保质完成每季度、每节日的图案创作任务，快速响应运营团队的优化需求，及时调整图案的元素、排版、色彩等细节，保障所有图案按时交付、顺利落地；同时结合市面流行趋势、消费者反馈与产品销售数据，自主优化创作思路，持续提升图案的吸引力与适配性，助力公司服饰产品在市场中形成差异化竞争优势，提升产品销量与品牌影响力。"
          ]
        }
      ]
    },
    derivatives: [
      {
        id: 101,
        type: "Pattern Design",
        title: "Commercial Patterns",
        interval: 3000,
        images: [
          '/睡衣3.jpg', '/睡衣1.jpg', '/睡衣.png', '/女polo3.jpg',
          '/女polo2.jpg', '/女Polo.png', '/男polo3.jpg', '/男polo2.jpg',
          '/男polo.png', '/内裤3.jpg', '/内裤2.jpg', '/内裤.png',
          '/polo a+/nka+  (4).jpg', '/polo a+/nka+  (5).jpg', '/polo a+/nka+  (6).jpg', '/polo a+/nka+  (7).jpg',
          '/polo a+/nka+  (8).jpg', '/polo a+/nka+  (9).jpg', '/polo a+/poloa+ (1).jpg', '/polo a+/poloa+ (2).jpg',
          '/polo a+/poloa+ (4).jpg'
        ]
      }
    ]
  },
  { 
    id: "03", 
    title: "E-commerce Visual", 
    titleCn: "电商视觉设计", 
    desc: "Specializing in Amazon A+ pages and high-impact e-commerce visual assets.\n专注于亚马逊A+页面及高影响力电商展示方案",
    projectExperience: {
      titleCn: "亚马逊A+页面创作项目",
      sections: [
        {
          heading: "一、项目概述",
          content: "本项目核心目标是围绕公司各产品，按季度上新规划、重大节日营销节点，打造差异化、高品质的亚马逊A+页面，优化产品展示效果、突出产品卖点，提升页面转化率与品牌辨识度。项目覆盖全年度4个季度、各类重大节日（如圣诞、黑五、新年等），针对不同产品系列、不同营销场景，创作专属A+页面，同时依托AI设计工具提升页面视觉质感与创作效率，确保所有页面符合亚马逊平台规范，兼顾美观性与商业转化属性，助力产品线上销售增长。"
        },
        {
          heading: "二、项目分工",
          items: [
            "1. 运营团队：提供各产品核心卖点、季度上新计划、节日营销需求及目标受众画像，对接确认页面创作方向与核心要求，反馈页面优化意见。",
            "2. 本人（设计岗）：负责A+页面全流程创作，包括需求对接、视觉创意构思、AI辅助设计、页面制作、效果优化及最终定稿输出；同时配合运营团队完成页面上线前的审核与调整。",
            "3. 相关协作岗位：配合提供产品素材、样机资源，协助完成页面上线后的效果监测，同步反馈市场反馈，助力页面迭代优化。"
          ]
        },
        {
          heading: "三、我的项目贡献",
          items: [
            "1. 需求对接与方向把控：主动对接运营团队，精准拆解每季度、每节日的A+页面创作需求，结合产品特点与市场趋势，确定页面视觉风格、内容布局及核心展示重点，确保创作方向与营销目标高度契合。",
            "2. 全流程创作与AI赋能：独立完成所有不同系列、不同场景 A+页面的创意构思与制作，熟练运用多类 AI 设计模型，在图案搭配、电商人像优化、视觉元素合成等方面发挥优势，打造出视觉效果出色、差异化明显的 A+ 页面，既提升了创作效率，又显著增强了页面视觉质感与吸引力。",
            "3. 细节优化与质量把控：严格遵循亚马逊 A+ 页面规范，把控页面排版、色彩搭配、卖点呈现等细节，结合自身产品设计专业功底与建模渲染经验，融入标准化样机与原创图案元素，确保页面风格统一、展示清晰，有效突出产品核心优势。",
            "4. 高效落地与迭代：按时保质完成每季度、每节日的 A+ 页面创作任务，快速响应运营团队的优化需求，及时调整页面细节，保障所有页面按时上线；同时结合市面趋势与页面转化数据，自主优化创作思路，持续提升 A+ 页面的展示效果与转化能力，助力公司产品在亚马逊平台的竞争力提升"
          ]
        }
      ]
    },
    derivatives: [
      {
        id: 301,
        isAplusGrid: true,
        type: "E-commerce Visual",
        title: "A+ Detail Pages & Features",
        interval: 3500,
        images: [
          "/work/work5.jpg",
          "/work/work6.jpg",
          "/work/work7.jpg"
        ]
      }
    ]
  },
  { 
    id: "04", 
    title: "Graphic Design", 
    titleCn: "平面视觉", 
    desc: "Developing cohesive brand stories and physical product packaging experiences.\n致力于打造连贯的品牌叙事与实物包装体验",
    projectExperience: {
      titleCn: "七波辉品牌设计项目",
      sections: [
        {
          heading: "一、项目概述",
          content: "七波辉品牌设计项目是公司2024年夏季重点营销项目，面向7-15岁儿童及青少年群体，旨在通过全新的视觉系统提升品牌年轻化形象，助力夏季新品发布会及五一促销活动。项目包含三大板块：夏季新品发布会视觉系统设计、五一劳动节主题促销活动设计、电商渠道详情页优化。项目周期为4周，要求所有物料在体现品牌“活力、科技、舒适”核心调性。"
        },
        {
          heading: "二、项目分工",
          content: "项目组共5人，我作为设计助理，主要在资深设计师的指导下完成执行层面的工作，并独立承担部分物料的设计任务：",
          items: [
            "• 设计总监（1人）：负责整体创意方向把控、关键节点评审、客户沟通与提案汇报。",
            "• 资深设计师（1人）：负责主视觉核心创意产出、三维建模及动态效果设计、关键物料（如H5互动页面）的设计把关。",
            "• 设计助理（本人）：负责辅助主视觉延展设计、促销海报执行、电商详情页优化、物料输出与文件整理。",
            "• 文案策划（1人）：负责活动主题文案、促销话术、产品卖点提炼及公众号推文撰写。",
            "• 项目经理（1人）：负责进度统筹、客户对接、资源协调及文件交付管理。"
          ]
        },
        {
          heading: "三、我的项目贡献",
          items: [
            "1. 独立完成五一促销海报设计：负责3版促销海报的视觉执行，创意采用“劳动勋章”积分体系的视觉隐喻，将满减金额转化为勋章等级图标。设计动态价格展示效果，使用AE制作后交付开发团队落地。",
            "2. 辅助主视觉系统延展：协助资深设计师完成发布会主视觉的系列延展物料，包括邀请函（UV工艺水滴效果设计）、展架、签到墙（温感变色油墨方案）等。",
            "3. 电商详情页视觉优化：对七波辉夏季主推款凉鞋的电商详情页进行重构，优化信息层级（将“透气”“防滑”卖点首屏突出）。",
            "4. 项目协作与文件规范：建立七波辉项目素材库，归档200+可复用矢量元素。严格执行版本管理规范，确保20余版修改稿追溯清晰，获得“零差错交付”评价。"
          ]
        },
        {
          heading: "总结",
          content: "在七波辉项目中，我从执行层面切入，通过独立完成促销海报、辅助主视觉延展、优化电商详情页等具体任务，不仅提升了商业设计能力，更深刻理解了团队协作与设计落地之间的关系。这段经历为我后续独立负责完整项目奠定了扎实基础。"
        }
      ]
    },
    derivatives: [
      {
        id: 401,
        isLookbookBanner: true
      }
    ]
  },
  { 
    id: "05", 
    title: "AIGC Creation", 
    titleCn: "AIGC创意设计", 
    desc: "Leveraging Midjourney and Gemini for rapid visual prototyping and creative input.\n引领AIGC时代设计流程新范式",
    projectExperience: {
      titleCn: "小红书AI壁纸创作项目",
      sections: [
        {
          heading: "一、项目概述",
          content: "小红书AI壁纸创作项目是公司2025年启动的新媒体内容实验项目，旨在探索AIGC工具在内容创作领域的应用潜力，打造具有地域文化特色的垂直账号。项目定位为“闽南文化×未来科技”，以泉州在地文化元素（如南音、蟳埔女、东西塔、剪瓷雕等）为内容内核，结合Midjourney、Stable Diffusion等AI绘图工具生成创意壁纸，通过小红书平台进行传播与粉丝运营。项目周期为8周，目标是在三个月内实现账号粉丝突破5000人，单篇笔记平均浏览量达到1万以上。项目最终产出壁纸作品40余组、动态视频笔记12条，孵化出《金钻汉堡》等多个爆款内容，账号粉丝达6800人，最高单篇浏览量突破8万，成功验证了AI工具赋能文化内容创作的可能。"
        },
        {
          heading: "二、项目分工",
          content: "项目组共2人，我作为项目唯一的设计执行人员，独立承担从创意构思到成片输出的全流程设计工作，同时参与选题策划与数据分析会议，为内容方向提供视觉维度的建议：",
          items: [
            "• 设计师（本人）：负责壁纸的AI生成、后期精修、动态效果制作、笔记封面设计及发布执行。",
            "• 文案运营（1人）：负责笔记文案撰写、话题标签优化、粉丝互动回复及竞品账号监控。"
          ]
        },
        {
          heading: "三、我的项目贡献",
          items: [
            "1. 从零搭建AI设计工作流：自学Midjourney V6指令体系，建立“文化关键词+材质参数+构图指令”的三段式Prompt模板库，累计整理200余组有效关键词。开发“AI生成+PS精修+AE动态化”标准化生产链路，将单组壁纸制作时间从4小时压缩至2小时，效率提升50%。",
            "2. 独立产出爆款内容：策划并执行《金钻汉堡》系列壁纸，通过 minnan red brick house, neon light, cyberpunk details 等关键词融合，视觉呈现独树一帜。",
            "3. 破解内容同质化：针对AI生成内容同质化问题，提出“30%手绘叠加法”，要求每张壁纸至少包含30%的原创手绘元素，确保作品的独特性与艺术质感。"
          ]
        },
        {
          heading: "总结",
          content: "在小红书AI壁纸创作项目中，我从零开始独立完成了设计工作流的搭建、内容的持续产出与优化，不仅产出了多个爆款作品，还建立了可复用的生产规范。这段经历让我深刻理解了AIGC工具与设计师创意能力的关系——技术是加速器，而文化洞察与审美判断才是核心竞争力的来源。"
        }
      ]
    },
    derivatives: [
      {
        id: 501,
        type: "AIGC Lab",
        title: "AI-Generated Concepts & Elements",
        interval: 3500,
        images: [
          "/xhs/xhs1.jpg",
          "/xhs/xhs2.jpg",
          "/xhs/xhs3.jpg",
          "/xhs/xhs4.jpg",
          "/xhs/xhs zy (1).jpg",
          "/xhs/xhs zy (2).jpg",
          "/xhs/xhs hb (1).jpg",
          "/xhs/xhs hb (2).jpg",
          "/xhs/xhs gmy.png"
        ]
      }
    ]
  }
];

const ProjectCarousel = ({ group, interval = 3000, onImageClick }: { group: any; interval?: number; onImageClick: (e: React.MouseEvent, img: string, group: any) => void; key?: any }) => {
  const [index, setIndex] = useState(0);
  const images = group.images || [group.img].filter(Boolean);
  const total = images.length;

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, interval);
    return () => clearInterval(timer);
  }, [total, interval]);

  const handleDotClick = (idx: number) => {
    setIndex(idx);
  };

  return (
    <div className="mb-20 bg-black/[0.02] p-6 sm:p-10 rounded-[3rem] border border-black/5" onClick={(e) => e.stopPropagation()}>
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-8">
        <h4 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-black">{group.title}</h4>
        <div className="text-xs uppercase tracking-widest text-black/40 font-bold mt-2 md:mt-0">{group.type || 'Project Group'}</div>
      </div>
      
      <div className="relative group/carousel rounded-[1.5rem] overflow-hidden bg-black/[0.02] w-full aspect-[3/4] md:aspect-[4/5]">
        <AnimatePresence mode="wait">
          <motion.img 
            key={index}
            src={images[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 w-full h-full object-cover object-top cursor-zoom-in transition-transform duration-[2000ms] group-hover/carousel:scale-[1.02]"
            onClick={(e) => { e.stopPropagation(); onImageClick(e, images[index], group); }}
          />
        </AnimatePresence>

        <div className="absolute top-4 right-4 z-20 pointer-events-none opacity-100 sm:opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300">
          <div className="bg-black/40 text-white text-[11px] sm:text-xs px-3 py-2 sm:py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5 shadow-sm border border-white/20">
            <ZoomIn className="w-3.5 h-3.5" />
            <span className="font-medium tracking-wider">
              Click to view full image <span className="text-white/50 mx-1">|</span> <span className="font-sans">点击查看大图</span>
            </span>
          </div>
        </div>
        
        {total > 1 && (
          <div className="absolute inset-x-0 bottom-6 flex justify-center z-20 pointer-events-none">
            <div className="flex gap-2 bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg pointer-events-auto">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); handleDotClick(idx); }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === idx ? 'bg-black w-6' : 'bg-black/30 hover:bg-black/50 w-1.5'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      
      {total > 1 && (
        <div className="flex gap-3 mt-6 overflow-x-auto custom-scrollbar pb-4 pt-1 px-1">
          {images.map((img: string, idx: number) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); handleDotClick(idx); }}
              className={`relative flex-shrink-0 w-28 aspect-video rounded-xl overflow-hidden border-2 transition-all transform shadow-sm hover:shadow-md ${index === idx ? 'border-black scale-105 shadow-xl' : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const ServicesSection = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeDerivative, setActiveDerivative] = useState<any | null>(null);
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);
  const [hoveredFlow, setHoveredFlow] = useState<number | null>(null);

  const handleServiceClick = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDerivativeClick = (e: React.MouseEvent, item: any) => {
    e.stopPropagation();
    setActiveDerivative(item);
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = () => {
    setActiveDerivative(null);
    document.body.style.overflow = 'auto';
  };

  const handleNextImage = (e?: React.MouseEvent | KeyboardEvent) => {
    if (e && 'stopPropagation' in e) e.stopPropagation();
    if (!activeDerivative) return;
    
    // Some items use group.images, fallback to activeDerivative.images or construct from img
    let images = activeDerivative.images;
    if (!images) {
      if (activeDerivative.subGallery) {
        // Need original ordering if possible. Just combining for now
        images = [activeDerivative.img, ...activeDerivative.subGallery.map((s: any) => s.img)];
      } else {
        images = activeDerivative.img ? [activeDerivative.img] : [];
      }
    }
    if (images.length <= 1) return;
    
    const currentIndex = images.indexOf(activeDerivative.img);
    if (currentIndex !== -1) {
      const nextIndex = (currentIndex + 1) % images.length;
      setActiveDerivative({
        ...activeDerivative,
        img: images[nextIndex]
      });
    }
  };

  const handlePrevImage = (e?: React.MouseEvent | KeyboardEvent) => {
    if (e && 'stopPropagation' in e) e.stopPropagation();
    if (!activeDerivative) return;
    
    let images = activeDerivative.images;
    if (!images) {
      if (activeDerivative.subGallery) {
        images = [activeDerivative.img, ...activeDerivative.subGallery.map((s: any) => s.img)];
      } else {
        images = activeDerivative.img ? [activeDerivative.img] : [];
      }
    }
    if (images.length <= 1) return;
    
    const currentIndex = images.indexOf(activeDerivative.img);
    if (currentIndex !== -1) {
      const prevIndex = (currentIndex - 1 + images.length) % images.length;
      setActiveDerivative({
        ...activeDerivative,
        img: images[prevIndex]
      });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeDerivative) return;
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowRight') handleNextImage(e);
      if (e.key === 'ArrowLeft') handlePrevImage(e);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDerivative]);

  return (
    <section id="services" className="relative bg-white rounded-[4rem] mt-24 z-10">
      <div className="container mx-auto px-6 relative z-10 pt-24 pb-32">
        <FadeIn>
          <div className="flex flex-col items-start mb-24">
            <h2 className="text-black text-4xl md:text-6xl font-bold uppercase tracking-tighter whitespace-nowrap">
              Project Experience <span className="chinese-sub text-lg opacity-30">| 项目经历</span>
            </h2>
            <p className="mt-4 text-black/60 max-w-xl uppercase text-[10px] tracking-[0.3em] font-light">
              Original Designs • Brand Identities • E-commerce Solutions • AIGC Workflow
            </p>
          </div>
        </FadeIn>

        
<div className="flex flex-col">
          {SERVICES.map((service, i) => (
            <div key={service.id}>
              <FadeIn delay={i * 0.1}>
                <div 
                  className={`group border-b border-black/10 transition-all duration-700 cursor-pointer overflow-hidden ${
                    expandedId === service.id ? 'bg-black/[0.03] py-24' : 'hover:bg-black/[0.02] py-12'
                  }`}
                  onClick={() => handleServiceClick(service.id)}
                >
                  <div className="flex flex-col md:flex-row items-start md:items-baseline gap-8">
                    <div className="flex-1">
                      <div className="flex flex-col mb-4">
                        <span className="text-[10px] font-mono font-bold opacity-30 uppercase tracking-widest block mb-2">
                          {service.id} — Project
                        </span>
                        {service.projectExperience && service.projectExperience.titleCn && (
                          <span className="text-xl md:text-2xl font-bold text-black/50 tracking-wider">
                            {service.projectExperience.titleCn}
                          </span>
                        )}
                      </div>
                      <motion.h3 
                        layout="position"
                        className="text-3xl md:text-5xl font-bold uppercase tracking-tighter transition-transform duration-500 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 group-hover:translate-x-2 text-black"
                      >
                        {service.title}
                        <span className="chinese-sub text-lg opacity-40">{service.titleCn}</span>
                      </motion.h3>
                      <motion.p layout="position" className="mt-6 text-black/40 text-sm max-w-xl whitespace-pre-line">
                        {service.desc}
                      </motion.p>
                      <motion.div 
                        layout="position" 
                        className={`mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-black/10 bg-black/[0.02] transition-opacity duration-500 ${expandedId === service.id ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'}`}
                      >
                        <svg className="w-3.5 h-3.5 text-black/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                        <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-black/60">Gallery at bottom</span>
                        <span className="text-[10px] text-black/20">/</span>
                        <span className="text-[10px] md:text-xs font-light text-black/60 tracking-wider">点击展开，底端查看项目图集</span>
                      </motion.div>
                    </div>
                    <div className={`w-12 h-12 rounded-full border border-black/10 flex items-center justify-center transition-all duration-500 shrink-0 ${
                      expandedId === service.id ? 'rotate-45 bg-black text-white' : 'text-black opacity-0 group-hover:opacity-100'
                    }`}>
                      <span className="text-xl">↗</span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedId === service.id && service.derivatives && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="px-4 md:px-20 mt-16"
                      >
                        {service.id === "01" ? (
                          <div className="flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto">
                            {/* Left Area: Fixed Process Description */}
                            <div className="w-full lg:w-1/3 lg:sticky lg:top-32 h-fit mb-12 lg:mb-0">
                               {service.projectExperience && (
                                 <motion.div 
                                   initial={{ opacity: 0, y: 20 }}
                                   animate={{ opacity: 1, y: 0 }}
                                   className="border-l-2 border-black/5 pl-6 md:pl-8 py-4"
                                 >
                                   <h4 className="text-xl md:text-2xl font-bold mb-10 tracking-tight text-black">
                                     {service.projectExperience.titleCn}
                                   </h4>
                                   <div className="space-y-10">
                                     {service.projectExperience.sections.map((section: any, idx: number) => (
                                       <div key={idx} className="group/section">
                                         <h5 className="text-base font-bold mb-4 text-black opacity-80 group-hover/section:text-black transition-colors duration-300 flex items-center gap-3">
                                           <div className="w-1.5 h-1.5 rounded-full bg-black/20 group-hover/section:bg-black transition-all duration-300"></div>
                                           {section.heading}
                                         </h5>
                                         {section.content && (
                                           <p className="text-xs leading-relaxed text-black/60 pl-4 md:pl-6">
                                             {section.content}
                                           </p>
                                         )}
                                         {section.items && (
                                           <div className="space-y-4 pl-4 md:pl-6">
                                             {section.items.map((item: string, i: number) => (
                                               <p key={i} className="text-xs leading-relaxed text-black/60">
                                                 {item}
                                               </p>
                                             ))}
                                           </div>
                                         )}
                                       </div>
                                     ))}
                                   </div>
                                 </motion.div>
                               )}
                            </div>

                            {/* Right Area: Dynamic Images displaying workload */}
                            <div className="w-full lg:w-2/3">
                               <style dangerouslySetInnerHTML={{__html: `
                                 @keyframes flowDash {
                                   to { stroke-dashoffset: -12; }
                                 }
                                 @keyframes flowDashStraight {
                                   to { stroke-dashoffset: -6; }
                                 }
                               `}} />
                               <div className="flex flex-col gap-12 mt-4 md:mt-0">
                                  {(() => {
                                      const images = (service.derivatives?.[0] as any)?.images || [];
                                      const allChunks = Array.from({ length: Math.ceil(images.length / 3) }, (_, i) => images.slice(i * 3, i * 3 + 3));
                                      const flowChunks = allChunks.slice(0, 4);
                                      const masonryImages = images.slice(12);

                                      return (
                                          <>
                                            {flowChunks.map((chunk: any, chunkIdx: number) => (
                                              <div key={chunkIdx} className="relative flex flex-row items-stretch justify-between w-full h-fit">
                                                
                                                {/* Elegant Flow Line 1 (0 to 1) */}
                                                {chunk.length > 1 && (
                                                    <div className="absolute top-[6px] md:top-[10px] left-[22%] w-[21%] h-[10px] z-20 pointer-events-none flex items-center justify-center opacity-70">
                                                        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 10" preserveAspectRatio="none">
                                                            <path 
                                                                d="M 5,5 L 95,5" 
                                                                fill="none"
                                                                stroke={(hoveredFlow === chunkIdx * 3 || hoveredFlow === chunkIdx * 3 + 1) ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.15)'}
                                                                strokeWidth="1.2"
                                                                strokeDasharray="3 3"
                                                                style={{
                                                                    animation: `flowDashStraight ${(hoveredFlow === chunkIdx * 3 || hoveredFlow === chunkIdx * 3 + 1) ? '0.4s' : '2s'} linear infinite`
                                                                }}
                                                                className="transition-colors duration-500"
                                                            />
                                                            <polygon points="95,2 100,5 95,8" fill={(hoveredFlow === chunkIdx * 3 || hoveredFlow === chunkIdx * 3 + 1) ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.15)'} className="transition-colors duration-500" />
                                                        </svg>
                                                    </div>
                                                )}

                                                {/* Elegant Flow Line 2 (1 to 2) */}
                                                {chunk.length > 2 && (
                                                    <div className="absolute top-[6px] md:top-[10px] left-[57%] w-[21%] h-[10px] z-20 pointer-events-none flex items-center justify-center opacity-70">
                                                        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 10" preserveAspectRatio="none">
                                                            <path 
                                                                d="M 5,5 L 95,5" 
                                                                fill="none"
                                                                stroke={(hoveredFlow === chunkIdx * 3 + 1 || hoveredFlow === chunkIdx * 3 + 2) ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.15)'}
                                                                strokeWidth="1.2"
                                                                strokeDasharray="3 3"
                                                                style={{
                                                                    animation: `flowDashStraight ${(hoveredFlow === chunkIdx * 3 + 1 || hoveredFlow === chunkIdx * 3 + 2) ? '0.4s' : '2s'} linear infinite`
                                                                }}
                                                                className="transition-colors duration-500"
                                                            />
                                                            <polygon points="95,2 100,5 95,8" fill={(hoveredFlow === chunkIdx * 3 + 1 || hoveredFlow === chunkIdx * 3 + 2) ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.15)'} className="transition-colors duration-500" />
                                                        </svg>
                                                    </div>
                                                )}

                                                {chunk.map((img: string, idx: number) => {
                                                    const globalIdx = chunkIdx * 3 + idx;
                                                    const labels = ["设计稿", "样机", "A+ 页面"];
                                                    return (
                                                        <div 
                                                            key={globalIdx} 
                                                            className="w-[30%] flex flex-col group relative"
                                                            onMouseEnter={() => setHoveredFlow(globalIdx)}
                                                            onMouseLeave={() => setHoveredFlow(null)}
                                                            onClick={(e) => handleDerivativeClick(e, {
                                                                img,
                                                                type: "Pattern Design",
                                                                title: "Project Workload",
                                                                subGallery: images.filter((_: any, subI: number) => subI !== globalIdx).map((x: string) => ({ img: x }))
                                                            })}
                                                        >
                                                            <div className="text-center font-bold text-[10px] md:text-sm mb-2 md:mb-4 text-black/30 group-hover:text-black transition-colors duration-300 tracking-widest whitespace-nowrap z-30">
                                                                {labels[idx] || `Step ${idx + 1}`}
                                                            </div>
                                                            <div className="relative rounded-xl overflow-hidden bg-black/5 cursor-pointer hover:shadow-xl transition-all duration-500 flex-1 flex items-center justify-center border border-black/5 group-hover:border-black/20 shadow-sm aspect-[4/5] before:absolute before:inset-0 before:bg-black/0 group-hover:before:bg-black/5 before:transition-colors before:duration-500 before:z-10 group-hover:-translate-y-1 group-hover:scale-[1.01]">
                                                                <img src={img} alt={`Workload ${globalIdx}`} className="w-full h-full object-cover transition-transform duration-700" loading="lazy" />
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                              </div>
                                            ))}

                                            {true && (
                                              <div className="columns-3 gap-4 w-full mt-4">
                                                {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,22,23,24,25,27,29,30,32,33,34].map((n: number, idx: number) => {
                                                  const img = `/ztt/ztt${n}.jpg`;
                                                  const globalIdx = 12 + idx;
                                                  return (
                                                    <div 
                                                      key={globalIdx}
                                                      className="relative rounded-xl overflow-hidden bg-black/5 cursor-pointer hover:shadow-xl transition-all duration-500 border border-black/5 group hover:border-black/20 shadow-sm break-inside-avoid mb-4 flex items-center justify-center before:absolute before:inset-0 before:bg-black/0 group-hover:before:bg-black/5 before:transition-colors before:duration-500 before:z-10 group-hover:-translate-y-1 group-hover:scale-[1.01]"
                                                      onClick={(e) => handleDerivativeClick(e, {
                                                          img,
                                                          type: "Pattern Design",
                                                          title: "Project Workload",
                                                          subGallery: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,22,23,24,25,27,29,30,32,33,34].filter(m => m !== n).map(x => ({ img: `/ztt/ztt${x}.jpg` }))
                                                      })}
                                                    >
                                                       <img src={img} alt={`Workload ZTT ${n}`} className="w-full h-auto object-cover transition-transform duration-700 block" loading="lazy" />
                                                    </div>
                                                  )
                                                })}
                                              </div>
                                            )}
                                          </>
                                      );
                                  })()}
                               </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            {/* Project Experience Text Block */}
                            {service.projectExperience && (
                              <div className="mb-24 max-w-4xl mx-auto">
                            <motion.div 
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="border-l-2 border-black/5 pl-8 md:pl-12 py-4"
                            >
                              <h4 className="text-2xl md:text-3xl font-bold mb-12 tracking-tight text-black">
                                {service.projectExperience.titleCn}
                              </h4>
                              <div className="space-y-12">
                                {service.projectExperience.sections.map((section: any, idx: number) => (
                                  <div key={idx} className="group/section">
                                    <h5 className="text-lg font-bold mb-6 text-black opacity-80 group-hover/section:text-black transition-colors duration-300 flex items-center gap-3">
                                      <div className="w-1.5 h-1.5 rounded-full bg-black/20 group-hover/section:bg-black transition-all duration-300"></div>
                                      {section.heading}
                                    </h5>
                                    {section.content && (
                                      <p className="text-sm leading-relaxed text-black/60 pl-6">
                                        {section.content}
                                      </p>
                                    )}
                                    {section.items && (
                                      <div className="space-y-6 pl-6">
                                        {section.items.map((item: string, i: number) => (
                                          <p key={i} className="text-sm leading-relaxed text-black/60">
                                            {item}
                                          </p>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </motion.div>

                            <div className="mt-32 mb-16 flex items-center gap-4">
                              <div className="h-[1px] flex-1 bg-black/5"></div>
                              <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-20">Portfolio Gallery / 作品展示</span>
                              <div className="h-[1px] flex-1 bg-black/5"></div>
                            </div>
                          </div>
                        )}

                        {/* Layer 1: Carousel Groups */}
                        <div className="space-y-8">
                          {service.derivatives.map((group: any) => (
                            group.isLookbookBanner ? (
                              <div 
                                key={group.id}
                                onClick={() => setIsLookbookOpen(true)}
                                className="relative overflow-hidden bg-black text-white rounded-[3rem] p-8 md:p-14 hover:scale-[1.01] transition-transform duration-500 cursor-pointer shadow-2xl"
                              >
                                <div className="absolute top-0 right-0 p-8 opacity-20">
                                   <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                                </div>
                                <span className="inline-block border border-white/20 rounded-full px-4 py-1 text-[10px] uppercase tracking-widest font-bold mb-6">
                                  Special Feature
                                </span>
                                <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
                                  2025七波辉春夏新品上市
                                </h3>
                                <p className="text-sm md:text-base text-white/60 tracking-widest uppercase font-light max-w-xl">
                                  Interactive Digital Lookbook • Spring / Summer Collection Overview • Anti-Download Encrypted Preview
                                </p>
                                
                                <div className="mt-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest group/btn">
                                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transition-transform duration-500 group-hover/btn:translate-x-2">
                                    →
                                  </div>
                                  <span className="opacity-60 group-hover/btn:opacity-100 transition-opacity">Explore Catalog 阅读图册</span>
                                </div>
                              </div>
                            ) : group.isAplusGrid ? (
                               <div key={group.id} className="w-full fade-in">
                                 {/* 2x2 Grid */}
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full max-w-5xl mx-auto mt-4 px-4">
                                    {APLUS_DATA.grid.map((item, idx) => {
                                      const seriesImages = APLUS_DATA.sections[idx].images;
                                      return (
                                      <div key={idx} className="flex flex-col gap-4 group cursor-pointer"
                                           onClick={(e) => handleDerivativeClick(e, { img: item.img, type: "A+ Detail", title: item.title, subGallery: seriesImages.filter(x => x !== item.img).map(x => ({ img: x })) })}>
                                         <div className="relative w-full flex items-center justify-center p-2 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] bg-black/5 aspect-[23/30]">
                                            <img loading="lazy" src={item.img} alt={item.title} className="w-full h-full object-contain rounded-xl transition-transform duration-700 group-hover:scale-105 drop-shadow-md" />
                                         </div>
                                         <div className="px-1">
                                            <h4 className="text-base md:text-lg font-bold text-black tracking-tight">{item.title}</h4>
                                         </div>
                                      </div>
                                    )})}
                                 </div>

                                 {/* Summary */}
                                 <div className="max-w-4xl mx-auto my-24 px-6 md:px-12 py-10 rounded-[2rem] bg-black/[0.03] text-center border border-black/5">
                                    <h3 className="text-xl md:text-2xl font-bold mb-4 tracking-tighter">多节日主题视觉企划统筹策略</h3>
                                    <p className="text-sm md:text-base text-black/70 leading-relaxed font-light">
                                      基于同一产品的底层版型与销售链路，通过深度定制差异化的视觉设计、色彩心理学引导及相关节日文化符号融入，灵活适配从日常长尾销售到各大重点节日大促的营销场景。以此在保留品牌统一骨架的前提下，赋予不同节点专属风格，实现“一套版型，四种叙事”，最大化激活电商转化潜力。
                                    </p>
                                 </div>

                                 {/* Series Masonry */}
                                 <div className="space-y-24">
                                    {APLUS_DATA.sections.map((sec, idx) => (
                                      <div key={idx}>
                                        <div className="mb-8 flex items-center justify-between border-b border-black/10 pb-4 max-w-7xl mx-auto px-4">
                                           <h3 className="text-xl md:text-2xl font-bold tracking-tight">{sec.title}</h3>
                                           <span className="text-xs font-mono text-black/40">{sec.images.length} PAGES</span>
                                        </div>
                                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 px-4 max-w-7xl mx-auto">
                                           {sec.images.map((img, i) => (
                                              <div key={i} className="aspect-[23/30] w-full rounded-xl overflow-hidden bg-black/5 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 group flex items-center justify-center p-2"
                                                   onClick={(e) => handleDerivativeClick(e, { img, type: "A+ Series", title: sec.title, subGallery: sec.images.filter((_, subI) => subI !== i).map(x => ({ img: x })) })}>
                                                <img loading="lazy" src={img} alt={`${sec.title} ${i}`} className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700 rounded-lg drop-shadow-sm" />
                                              </div>
                                           ))}
                                        </div>
                                      </div>
                                    ))}
                                 </div>
                               </div>
                            ) : (
                              <ProjectCarousel 
                                key={group.id} 
                                group={group} 
                                interval={group.interval || 4000}
                                onImageClick={(e, img, grp) => {
                                  handleDerivativeClick(e, { 
                                    ...grp, 
                                    img,
                                    type: grp.type,
                                    title: grp.title,
                                    subGallery: grp.images.filter((i: string) => i !== img).map((i: string) => ({ img: i })) 
                                  });
                                }}
                              />
                            )
                          ))}
                        </div>
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>

      {/* Layer 2: Lightbox / Image Zoom */}
      <AnimatePresence>
        {activeDerivative && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col pt-safe"
          >
            {/* Header / Close Navigation */}
            <div className="absolute top-0 inset-x-0 z-20 px-4 md:px-8 py-4 md:py-6 flex items-center justify-between text-white pointer-events-none">
              <div />
              <button 
                onClick={closeGallery}
                className="fixed bottom-6 right-6 md:bottom-12 md:right-12 z-[110] pointer-events-auto group flex items-center gap-2 md:gap-4 text-[10px] md:text-xs uppercase tracking-[0.1em] md:tracking-[0.2em] font-bold text-white transition-opacity hover:opacity-70"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 group-hover:scale-110 text-white shrink-0">
                  <span className="text-lg md:text-xl">✕</span>
                </div>
                <span className="hidden sm:inline">Close</span>
              </button>
              
              <div className="text-right pointer-events-auto">
                <p className="text-[9px] md:text-[10px] uppercase tracking-widest opacity-60 font-bold mb-0.5 md:mb-1 text-white break-words">{activeDerivative.type}</p>
                <h3 className="text-sm md:text-xl lg:text-2xl font-bold uppercase tracking-tighter text-white break-words leading-tight">{activeDerivative.title}</h3>
              </div>
            </div>

            {/* Content: Zoomed Image */}
            <div className="flex-1 w-full h-full p-4 md:p-12 mt-20 md:mt-0 flex items-center justify-center cursor-zoom-out relative" onClick={closeGallery}>
              <motion.img 
                key={activeDerivative.img}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                src={activeDerivative.img} 
                className="max-w-full max-h-full object-contain drop-shadow-2xl z-10" 
                alt="Zoomed Detail" 
              />
              
              {/* Navigation buttons */}
              {((activeDerivative.images && activeDerivative.images.length > 1) || (activeDerivative.subGallery && activeDerivative.subGallery.length > 0)) && (() => {
                const images = activeDerivative.images || [activeDerivative.img, ...activeDerivative.subGallery.map((s: any) => s.img)];
                const total = images.length;
                if (total <= 1) return null;
                const index = images.indexOf(activeDerivative.img);
                
                return (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); handlePrevImage(e); }}
                      className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/20 flex items-center justify-center text-white bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300 pointer-events-auto group hidden sm:flex"
                    >
                      <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleNextImage(e); }}
                      className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/20 flex items-center justify-center text-white bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300 pointer-events-auto group hidden sm:flex"
                    >
                      <ChevronRight className="w-6 h-6 md:w-8 md:h-8 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </button>
                    
                    {/* Mobile Navigation */}
                    <div className="absolute bottom-10 inset-x-0 z-20 flex justify-center items-center gap-6 sm:hidden pointer-events-none">
                      <button
                        onClick={(e) => { e.stopPropagation(); handlePrevImage(e); }}
                        className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white bg-black/40 backdrop-blur-md pointer-events-auto hover:bg-white/10"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <div className="text-white text-[10px] font-mono opacity-60 tracking-[0.2em] bg-black/40 px-4 py-2 rounded-full backdrop-blur-md border border-white/10">
                        {index + 1} / {total}
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleNextImage(e); }}
                        className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white bg-black/40 backdrop-blur-md pointer-events-auto hover:bg-white/10"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isLookbookOpen && (
          <InteractiveLookbook onClose={() => setIsLookbookOpen(false)} />
        )}
      </AnimatePresence>

</section>
  );
};
