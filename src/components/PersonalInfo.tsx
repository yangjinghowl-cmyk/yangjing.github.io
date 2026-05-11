import { motion } from 'motion/react';
import React from 'react';
import { FadeIn } from './Common';
import { Phone, Mail, MapPin, GraduationCap, Briefcase, Award } from 'lucide-react';

export const PersonalInfoSection = () => {
  return (
    <section id="personal-info" className="-mt-12 pt-0 pb-32 relative bg-dark">
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <h2 className="hero-heading text-4xl md:text-6xl font-bold uppercase mb-12 flex items-baseline gap-4">
            Personal Info <span className="chinese-sub text-base ml-2">| 个人信息</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* 第二模块：联系方式 */}
          <div className="md:col-span-5">
            <FadeIn delay={0.1} direction="right" className="h-full">
              <div id="contact-card" className="glass p-10 h-full rounded-[32px] border-white/10 relative group transition-all duration-500 hover:-translate-y-1 hover:border-[#ff3d9e]/30">
                <div className="absolute inset-0 bg-[#ff3d9e] opacity-0 group-hover:opacity-10 blur-3xl rounded-[32px] transition-opacity duration-500 -z-10"></div>
                <h3 className="text-xl uppercase tracking-widest font-bold mb-10 flex items-center gap-3">
                  Contact <span className="chinese-sub !opacity-40">联系方式</span>
                </h3>
                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <Phone size={20} className="opacity-60" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Phone</p>
                      <p className="text-lg font-medium tracking-tight">18959717793</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <Mail size={20} className="opacity-60" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Email</p>
                      <p className="text-lg font-medium tracking-tight">2292316192@qq.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <MapPin size={20} className="opacity-60" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Location</p>
                      <p className="text-lg font-medium tracking-tight">福建 · 厦门</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5">
                  <p className="text-[10px] uppercase tracking-widest opacity-40 mb-4">WeChat / 微信二维码</p>
                  <div className="w-40 h-40 bg-white rounded-2xl p-2 mx-auto overflow-hidden group/qr transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                    <img 
                      src="/wechat_qr.png" 
                      alt="WeChat QR Code" 
                      className="w-full h-full object-contain rounded-xl transition-transform duration-500 group-hover/qr:scale-105"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* 第三模块：个人经历 */}
          <div className="md:col-span-7">
            <FadeIn delay={0.2} direction="left" className="h-full">
              <div className="glass p-10 h-full rounded-[32px] border-white/10 relative group transition-all duration-500 hover:-translate-y-1 hover:border-[#ff3d9e]/30">
                <div className="absolute inset-0 bg-[#ff3d9e] opacity-0 group-hover:opacity-10 blur-3xl rounded-[32px] transition-opacity duration-500 -z-10"></div>
                <h3 className="text-xl uppercase tracking-widest font-bold mb-10 flex items-center gap-3">
                  Experience <span className="chinese-sub !opacity-40">个人经历</span>
                </h3>
                <div className="space-y-12">
                  <div className="relative pl-8 border-l border-white/10">
                    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-white rounded-full"></div>
                    <div className="flex items-center gap-3 mb-2">
                       <GraduationCap size={16} className="opacity-40" />
                       <p className="text-[10px] uppercase tracking-widest opacity-40">Education / 学校</p>
                    </div>
                    <p className="text-lg font-bold">2021.09-2025.07 泉州信息工程学院创意设计学院 产品设计-本科</p>
                    <p className="text-sm opacity-60 mt-2">2022.09至今 01创新设计协会 工作室成员</p>
                    <p className="text-xs opacity-40 mt-1 leading-relaxed italic">
                      积极参加各项设计大赛、与指导老师和小组成员共同探讨设计方案；参与多项设计大赛与商业设计项目，在团队合作中不断成长。
                    </p>
                  </div>
                  
                  <div className="relative pl-8 border-l border-white/10">
                    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-white/40 rounded-full"></div>
                    <div className="flex items-center gap-3 mb-2">
                       <Briefcase size={16} className="opacity-40" />
                       <p className="text-[10px] uppercase tracking-widest opacity-40">Internship / 实习</p>
                    </div>
                    <p className="text-lg font-bold">2025.02-2025.05 泉州市设蕉品牌管理有限公司 广告设计</p>
                  </div>

                  <div className="relative pl-8 border-l border-white/10">
                    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-white/20 rounded-full"></div>
                    <div className="flex items-center gap-3 mb-2">
                       <Briefcase size={16} className="opacity-40" />
                       <p className="text-[10px] uppercase tracking-widest opacity-40">Work / 工作</p>
                    </div>
                    <p className="text-lg font-bold">2025.07-至今 厦门汀斯特网络科技有限公司 平面设计</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* 第一模块：个人优势 */}
          <div className="md:col-span-12">
            <FadeIn delay={0.3}>
              <div className="glass p-10 rounded-[32px] border-white/10 relative group transition-all duration-500 hover:-translate-y-1 hover:border-[#ff3d9e]/30">
                <div className="absolute inset-0 bg-[#ff3d9e] opacity-0 group-hover:opacity-10 blur-3xl rounded-[32px] transition-opacity duration-500 -z-10"></div>
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Award size={80} />
                </div>
                <h3 className="text-xl uppercase tracking-widest font-bold mb-6 flex items-center gap-3">
                   Personal strengths <span className="chinese-sub !opacity-40">个人优势</span>
                </h3>
                <div className="text-base md:text-lg font-light leading-relaxed text-white/80 space-y-4">
                  <p>1. 专业基础扎实：产品设计专业出身，具备扎实的美学功底，熟练掌握三维建模、渲染技能，立体视觉与产品思维突出。</p>
                  <p>2. 多领域设计经验：拥有品牌设计实习经历，曾服务七波辉、匹克等品牌，独立完成产品物料、宣传视觉设计，商业设计经验丰富。</p>
                  <p>3. 全流程设计能力：多年院校工作室实操经验，熟悉设计完整流程；在职可独立对接需求，完成图案原创、视觉展示、页面设计全链路工作。</p>
                  <p>4. 跨境视觉适配：熟悉亚马逊平台视觉规范，擅长季度新品、节日促销页面设计，兼顾美观与电商销售属性。</p>
                  <p>5. 原创创新能力：定期调研行业流行趋势，自主归纳总结并原创图案，具备独立创作、素材沉淀与风格迭代能力。</p>
                  <p>6. 高效务实协作：熟练制作标准化样机与底板，规范视觉输出；沟通协作能力强，抗压高效，适配多节点高强度工作。</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
