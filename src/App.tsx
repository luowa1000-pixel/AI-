import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { 
  PlayCircle, 
  Video, 
  PenTool, 
  Layers,
  Clapperboard,
  Cpu,
  MonitorPlay,
  ArrowRight,
  BookOpen,
  Sparkles
} from 'lucide-react';

const LayoutIcon = ({ className, ...props }: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>;

const WORKFLOW_STEPS = [
  {
    icon: <LayoutIcon className="w-5 h-5" />, 
    color: "border-blue-400",
    zh: { title: "创意与版式", desc: "使用AIPPT等工具，一键生成结构清晰的统一模版课件。掌握内容区与字幕区的标准排版法则。", tag: "文案赋能" },
    en: { title: "Creativity & Layout", desc: "Use tools like AIPPT to generate well-structured, unified template courseware with one click. Master layout rules for content and subtitles.", tag: "Copywriting" }
  },
  {
    icon: <PenTool className="w-5 h-5" />, 
    color: "border-blue-500",
    zh: { title: "讲稿逐字稿", desc: "借助豆包大模型，输入核心知识点，快速生成详实的『逐字稿』，为视频录制打好坚实基础。", tag: "脚本文本" },
    en: { title: "Verbatim Script", desc: "Use the Doubao model to input core knowledge points and quickly generate detailed verbatim scripts as a solid foundation for recording.", tag: "Scriptwriting" }
  },
  {
    icon: <Video className="w-5 h-5" />, 
    color: "border-blue-600",
    zh: { title: "素材创作引擎", desc: "核心环节！基于Seedance模型，生成数字人形象、无声口型匹配视频或二次元IP形象素材。", tag: "视觉重构" },
    en: { title: "Material Engine", desc: "The core process! Based on the Seedance model, generate digital avatars, lip-sync videos, or 2D IP avatar materials.", tag: "Visual Rebuild" }
  },
  {
    icon: <Clapperboard className="w-5 h-5" />, 
    color: "border-blue-800",
    zh: { title: "影视后期合成", desc: "将PPT元素、数字人、台词、克隆声音导入剪映。智能抠像、生成字幕、调整节奏，最终导出成片。", tag: "自动化制造" },
    en: { title: "Video Compositing", desc: "Import PPT elements, avatars, scripts, and cloned voices into CapCut. Perform smart keying, auto subtitles, adjust pacing, and export.", tag: "Automation" }
  }
];

const TOOLS_DATA = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    zh: { name: "即梦 AI", realm: "Seedance 大本营", desc: "功能最全的主战场。支持首尾帧模式与全能参考，适用于精细控制与系统学习。", tags: ["图文音视直出", "精准控制", "数字人合成"] },
    en: { name: "Jimeng AI", realm: "Seedance Basecamp", desc: "The most comprehensive main battlefield. Supports keyframe modes and precise control.", tags: ["A/V Output", "Precise Control", "Avatar Gen"] }
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    zh: { name: "豆包大模型", realm: "AI 体验场", desc: "最易上手的文案与想法验证工具。帮你构建详实的视频脚本文案与绘图提示词。", tags: ["每天免费额度", "提示词专家", "分镜策划"] },
    en: { name: "Doubao LLM", realm: "AI Playground", desc: "Easy-to-use copywriting and idea validation tool. Helps you build detailed video scripts and prompt words.", tags: ["Daily Free Quota", "Prompt Expert", "Storyboards"] }
  },
  {
    icon: <MonitorPlay className="w-6 h-6" />,
    zh: { name: "剪映专业版", realm: "后期合成引擎", desc: "强大的后期组装工具。提供数字人抠像、音色克隆（核心技巧）、AI自动字幕等核心组装能力。", tags: ["声音克隆", "多轨剪辑", "智能抠像"] },
    en: { name: "CapCut Pro", realm: "Compositing Engine", desc: "Powerful assembly tool. Provides avatar keying, voice cloning (core skill), and AI auto-subtitling capabilities.", tags: ["Voice Clone", "Multitrack", "Smart Keying"] }
  }
];

const MODULES_DATA = [
  {
    id: "avatar", icon: "🎙️",
    zh: { title: "声音与形象克隆", content: "如何让虚拟人发出你的声音？课程揭秘了核心『白嫖』套路：利用剪映的「朗读」功能新建自定义文本，录制你的声音生成「我的克隆声音」，再将合成后的音频导出并上传至即梦AI系统匹配无声数字人，完美实现音画同步体验。" },
    en: { title: "Voice & Avatar Cloning", content: "How to make a virtual human speak with your voice? The course reveals a clever free-to-use strategy: use CapCut's 'Read' feature, record your voice to generate a 'Cloned Voice', export the audio, and upload it to Jimeng AI to seamlessly match the silent digital avatar." }
  },
  {
    id: "ip", icon: "🎨",
    zh: { title: "课程专属IP打造", content: "不想用真人出镜？使用豆包构思IP人设（例如：Q版小男孩工程师），生成高度具象的3D皮克斯风格Midjourney/即梦提示词。用即梦生成形象后进行无声视频转化，再利用剪切法精确匹配录音轨道，实现跨越时空的知识讲解。" },
    en: { title: "Course Custom IP", content: "Don't want a real person on camera? Use Doubao to conceive an IP character (e.g., a chibi boy engineer) and generate highly specific 3D Pixar-style prompts. Generate the avatar with Jimeng, animate it without sound, and sync your voice track in post for an engaging lecture." }
  },
  {
    id: "scene", icon: "🎬",
    zh: { title: "科普长视频流水线", content: "针对复杂的科普题材（如疫苗的起源），课程提供了一套工业化流程：豆包撰写讲稿 -> 提取分镜头描述 -> 统一中世纪复古油画风格 -> 即梦生成分镜图片 -> 智能多帧合成视频 -> 最终导入剪映合成，将你的想象力完全释放。" },
    en: { title: "Sci-Comm Video Pipeline", content: "For complex science topics (like vaccine origins), this course provides an industrialized workflow: script with Doubao -> extract storyboard prompts -> enforce a unified retro oil painting style -> generate shots in Jimeng -> smart multi-frame synthesis -> final compositing in CapCut." }
  }
];

const TRANSLATIONS = {
  zh: {
    headerSyllabus: "Educational Syllabus 2026",
    headerTitle: "AI赋能微课视频制作",
    headerAuthor: "/ 罗老师",
    headerRole: "大一新生数字能力导览",
    headerMeta: "Course Design & System Analysis",
    philosophyTitle: "课程核心理念 Design Philosophy",
    philosophyDesc: "跟随罗老师的《AI工具赋能教学创新》体系，掌握 Seedance 前沿模型，从0到1跑通课件编写、数字人驱动到影视级剪辑的微课全链路。AI不再仅仅是工具，而是协助你跨越技术门槛、专注教学设计的数字化“合伙人”。",
    exploreWorkflow: "探索工作流",
    totalHoursStr: "40+",
    totalHoursLabel: "学时总计 Total Hours",
    theoryPractice: "理论 15% / 实战 85%",
    workflowTitle: "创作流水线 Workflow Stages",
    toolsTitle: "工具矩阵 Tool Matrix",
    modulesTitle: "核心模块深潜 Deep Dive",
    indexTitle: "实战技巧索引 Index",
    supportedBy: "Supported by AI Technologies:",
    enterModule: "进入相关实战单元",
    footerCopyright: "© 2026 罗老师微课制作课程组 · 保留所有权利"
  },
  en: {
    headerSyllabus: "Educational Syllabus 2026",
    headerTitle: "AI Micro-Course Prod",
    headerAuthor: "/ Mr. Luo",
    headerRole: "Freshman Digital Skills Guide",
    headerMeta: "Course Design & System Analysis",
    philosophyTitle: "Design Philosophy",
    philosophyDesc: "Follow Mr. Luo's 'AI-Empowered Teaching Innovation' system to master the cutting-edge Seedance model. Run through the entire micro-course pipeline from zero to one. AI is no longer just a tool; it's your digital partner helping you bypass technical barriers and focus on teaching.",
    exploreWorkflow: "Explore Workflow",
    totalHoursStr: "40+",
    totalHoursLabel: "Total Hours",
    theoryPractice: "Theory 15% / Practice 85%",
    workflowTitle: "Workflow Stages",
    toolsTitle: "Tool Matrix",
    modulesTitle: "Deep Dive into Core Modules",
    indexTitle: "Practical Index",
    supportedBy: "Supported by AI Technologies:",
    enterModule: "Enter Practice Unit",
    footerCopyright: "© 2026 Mr. Luo's Micro-course Team · All Rights Reserved"
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState(MODULES_DATA[0].id);
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const t = TRANSLATIONS[lang];

  return (
    <div className="h-full min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-blue-200">
      
      {/* Header Section */}
      <header className="bg-blue-900 text-white px-8 py-8 flex flex-col md:flex-row md:justify-between md:items-end border-b-4 border-blue-400 gap-6">
        <div className="flex flex-col">
          <div className="flex items-center gap-4 mb-2">
            <span className="text-xs uppercase tracking-[0.3em] text-blue-300 font-bold">{t.headerSyllabus}</span>
            <button 
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="px-2 py-0.5 rounded border border-blue-400/30 bg-blue-800 hover:bg-transparent text-[10px] font-bold transition-colors cursor-pointer text-blue-200 hover:text-white"
            >
              {lang === 'zh' ? 'EN / 中文' : 'ZH / English'}
            </button>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter">{t.headerTitle} <span className="font-light opacity-60 text-2xl md:text-4xl">{t.headerAuthor}</span></h1>
        </div>
        <div className="text-left md:text-right">
          <p className="text-sm font-medium leading-none mb-1">{t.headerRole}</p>
          <p className="text-[10px] md:text-xs opacity-50 uppercase tracking-widest mt-1">{t.headerMeta}</p>
        </div>
      </header>

      <main className="flex-1 flex flex-col p-4 md:p-8 max-w-7xl mx-auto w-full gap-12">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="col-span-1 lg:col-span-2 bg-white border border-slate-200 p-8 md:p-10 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full opacity-50"></div>
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6 italic tracking-tight flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-blue-500" />
                {t.philosophyTitle}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base md:text-lg mb-8 max-w-2xl">
                {t.philosophyDesc}
              </p>
              <a href="#workflow" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white rounded-md font-bold transition-colors text-[11px] uppercase tracking-wider">
                {t.exploreWorkflow} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="bg-blue-700 text-white p-8 md:p-10 flex flex-col justify-center items-center text-center shadow-md relative overflow-hidden">
            <div className="absolute -right-8 -top-8 opacity-10">
              <Cpu className="w-48 h-48" />
            </div>
            <div className="relative z-10 w-full flex flex-col items-center">
              <div className="text-6xl md:text-7xl font-black mb-2 tracking-tighter">{t.totalHoursStr}</div>
              <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] opacity-90 font-bold mb-6">{t.totalHoursLabel}</div>
              <div className="w-16 h-1 bg-blue-400 mb-6"></div>
              <div className="text-sm opacity-90 italic">{t.theoryPractice}</div>
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section id="workflow">
          <h3 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-6 flex items-center">
            <span className="mr-2">●</span> {t.workflowTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKFLOW_STEPS.map((step, index) => (
              <div key={index} className={`bg-white border border-slate-200 border-t-4 ${step.color} p-4 md:p-6 shadow-sm flex flex-col group hover:shadow-md transition-shadow`}>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-4xl sm:text-5xl font-black text-slate-100 group-hover:text-slate-200 transition-colors">0{index + 1}</span>
                  <div className="text-slate-400">{step.icon}</div>
                </div>
                <h4 className="font-bold text-blue-900 mb-2">{step[lang].title}</h4>
                <p className="text-xs sm:text-sm text-slate-500 flex-1 leading-relaxed">{step[lang].desc}</p>
                <div className="mt-6 text-[10px] font-bold py-1 px-2 bg-slate-50 border border-slate-100 text-blue-600 inline-block self-start uppercase tracking-wider">{step[lang].tag}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Tools Section */}
        <section id="tools">
          <h3 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-6 flex items-center">
            <span className="mr-2">●</span> {t.toolsTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOOLS_DATA.map((tool, index) => (
              <div key={index} className="bg-white border border-slate-200 p-6 md:p-8 flex flex-col h-full hover:border-blue-300 transition-colors shadow-sm group">
                <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-100">
                  <div className="text-blue-800 bg-blue-50 p-3 rounded-lg group-hover:bg-blue-800 group-hover:text-white transition-colors">
                    {tool.icon}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-500 uppercase tracking-wider">{tool[lang].realm}</span>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-3">{tool[lang].name}</h4>
                <p className="text-xs sm:text-sm text-slate-500 mb-6 flex-1 leading-relaxed">{tool[lang].desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {tool[lang].tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-1 bg-slate-50 text-slate-500 border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Modules Section */}
        <section id="modules">
          <h3 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-6 flex items-center">
            <span className="mr-2">●</span> {t.modulesTitle}
          </h3>
          <div className="flex flex-col lg:flex-row bg-white border border-slate-200 shadow-sm overflow-hidden">
            {/* Sidebar Navigation */}
            <aside className="w-full lg:w-72 bg-slate-50 lg:border-r border-b lg:border-b-0 border-slate-200 flex flex-col">
              <div className="p-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">{t.indexTitle}</h4>
                <ul className="space-y-2 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x">
                  {MODULES_DATA.map(module => {
                    const isActive = activeTab === module.id;
                    return (
                      <li 
                        key={module.id} 
                        onClick={() => setActiveTab(module.id)}
                        className={`snap-start min-w-[200px] lg:min-w-0 cursor-pointer px-4 py-3 rounded-md flex items-center transition-colors font-medium text-sm ${
                          isActive 
                            ? 'bg-blue-50 text-blue-700 font-bold' 
                            : 'hover:bg-slate-100 text-slate-600'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full mr-3 flex-shrink-0 ${isActive ? 'bg-blue-600' : 'bg-slate-300'}`}></span>
                        <span className="truncate">{module[lang].title}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="mt-auto p-6 bg-slate-100 hidden lg:block border-t border-slate-200">
                <p className="text-[10px] text-slate-400 leading-relaxed uppercase font-semibold">
                  {t.supportedBy}<br/>
                  Doubao / Seedance / CapCut
                </p>
              </div>
            </aside>

            {/* Content Area */}
            <div className="flex-1 p-8 md:p-12 relative overflow-hidden">
              <div className="absolute opacity-[0.03] right-0 bottom-0 pointer-events-none translate-x-1/4 translate-y-1/4">
                <BookOpen className="w-96 h-96" />
              </div>
              <AnimatePresence mode="wait">
                {MODULES_DATA.map((module) => (
                  module.id === activeTab && (
                    <motion.div
                      key={module.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10 max-w-3xl"
                    >
                      <h4 className="text-2xl lg:text-3xl font-black text-slate-800 mb-6 pb-6 border-b border-slate-100 italic tracking-tight">
                        {module.icon} {module[lang].title}
                      </h4>
                      <p className="text-slate-600 text-base md:text-lg leading-[1.8]">
                        {module[lang].content}
                      </p>
                      
                      <div className="mt-10 pt-6 border-t border-slate-100 inline-flex items-center gap-3 text-xs font-bold text-blue-700 uppercase tracking-widest cursor-pointer hover:text-blue-900 transition-colors">
                        <span className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                          <PlayCircle className="w-4 h-4" />
                        </span>
                        {t.enterModule}
                      </div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col sm:flex-row justify-between items-center text-[10px] sm:text-[11px] text-slate-400 border-t border-slate-200 py-6 px-8 mt-12 w-full bg-white z-10 font-bold uppercase tracking-widest">
        <div className="mb-4 sm:mb-0">{t.footerCopyright}</div>
        <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
          <span>Course Design</span>
          <span className="hidden sm:inline">•</span>
          <span>Instructional Tech</span>
          <span className="hidden sm:inline">•</span>
          <span>AI Integration</span>
        </div>
      </footer>

    </div>
  );
}
