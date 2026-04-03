'use client'

import { BarChart3, Monitor, Video } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { ProjectCard } from "@/components/project-card"
import { Footer } from "@/components/footer"
import { ParticleBackground } from "@/components/particle-background"

const projects = [
  {
    title: "SGP教育数据可视化平台",
    company: "青岛研知教育科技公司",
    period: "2025-02 ~ 2025-09",
    description: "基于SGP（学生增值评价）模型的教育数据分析与管理系统，为学校提供学生成长轨迹分析、教学质量评估、多维度数据可视化等功能，支持多租户架构。",
    techStack: ["Vue 3", "TypeScript", "Pinia", "Element Plus", "ECharts", "Vite", "RuoYi-UI"],
    icon: <BarChart3 className="h-7 w-7" />,
    href: "/projects/sgp-education-platform",
  },
  {
    title: "UTP协同自动化测试平台",
    company: "苏州宏控软件公司",
    period: "2025-10 ~ 2026-02",
    description: "基于Vue 3的现代化自动化测试解决方案，支持多领域测试场景（嵌入式、车载电子、工业控制、物联网），通过Blockly可视化编程降低测试门槛。",
    techStack: ["Vue 3", "Vite", "Pinia", "Blockly", "ECharts", "Element Plus", "G6", "docx", "jspdf"],
    icon: <Monitor className="h-7 w-7" />,
    href: "/projects/utp-test-platform",
  },
  {
    title: "MeetNow会议系统",
    company: "开源项目",
    period: "2026-03 ~ 至今",
    description: "基于Electron与WebRTC开发的跨平台桌面端视频会议应用，集成AI智能助手功能，支持多人P2P音视频通话、屏幕共享、实时聊天、会议录制以及AI实时语音识别。",
    techStack: ["Electron", "Vue 3", "WebRTC", "Node.js", "WebSocket", "FFmpeg", "Pinia", "FastAPI", "LangChain"],
    icon: <Video className="h-7 w-7" />,
    href: "/projects/meetnow",
    link: "https://gitee.com/yuan-weni/meet.git",
  },
]

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 粒子背景 */}
      <ParticleBackground 
        particleCount={80}
        color="#ffffff"
        size={1.5}
      />
      
      {/* 背景装饰 */}
      <div className="pointer-events-none fixed inset-0">
        {/* 渐变光晕 */}
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-primary/3 blur-[150px]" />
        {/* 网格背景 */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                             linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <Navbar />
      
      <main className="relative">
        {/* Hero Section */}
        <section id="home" className="flex min-h-[60vh] flex-col items-center justify-center px-6 pb-12 pt-32">
          <div className="mx-auto max-w-3xl text-center">
            {/* 标签 */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="text-sm text-muted-foreground">网站开发者</span>
            </div>
            
            {/* 主标题 */}
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-card-foreground md:text-5xl lg:text-6xl">
              用代码构建
              <span className="relative mx-2 inline-block">
                <span className="relative z-10 text-primary">创意</span>
                <span className="absolute bottom-2 left-0 -z-0 h-3 w-full bg-primary/20" />
              </span>
              与体验
            </h1>
            
            {/* 副标题 */}
            <p className="mx-auto max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              以AI驱动未来交互，专注于打造高性能、可访问且美观的 Web 应用程序。
              热爱开源，追求卓越的用户体验。
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            {/* Section Header */}
            <div className="mb-12 flex items-center gap-4">
              <span className="font-mono text-sm text-primary">01.</span>
              <h2 className="text-2xl font-semibold text-card-foreground">项目 & 实习经历</h2>
              <div className="h-px flex-1 bg-border" />
            </div>
            
            {/* Projects Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  techStack={project.techStack}
                  icon={project.icon}
                  index={index}
                  href={project.href}
                  company={project.company}
                  period={project.period}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
