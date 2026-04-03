'use client'

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Video, ExternalLink } from "lucide-react"
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselPrevious, 
  CarouselNext 
} from "@/components/ui/carousel"
import { ImageViewer } from "@/components/image-viewer"
import { useState } from "react"

export default function MeetNowProject() {
  const [viewerOpen, setViewerOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const images = [
    "/images/meet/图片6.png",
    "/images/meet/图片1.png",
    "/images/meet/图片5.png",
    "/images/meet/图片4.png",
    "/images/meet/图片2.png",
    "/images/meet/图片3.png"
  ]

  const openViewer = (index: number) => {
    setCurrentIndex(index)
    setViewerOpen(true)
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navbar />
      
      <main className="relative px-6 py-20">
        <div className="mx-auto max-w-6xl">
          {/* 页面标题 */}
          <div className="mb-12 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-primary">项目详情</span>
              <h1 className="text-3xl font-bold text-card-foreground">MeetNow会议系统</h1>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Video className="h-4 w-4" />
                开源项目
              </span>
              <span>•</span>
              <span>2026-03 ~ 至今</span>
              <a 
                href="https://gitee.com/yuan-weni/meet.git" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-primary hover:underline"
              >
                <ExternalLink className="h-3 w-3" />
                Gitee链接
              </a>
            </div>
          </div>
          
          {/* 项目内容 */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* 左侧内容 */}
            <div className="lg:col-span-2 space-y-8">
              {/* 项目简介 */}
              <section>
                <h2 className="mb-4 text-xl font-semibold text-card-foreground">项目简介</h2>
                <div className="rounded-lg border border-border bg-card p-6">
                  <p className="text-muted-foreground leading-relaxed">
                    基于Electron与WebRTC开发的跨平台桌面端视频会议应用，集成AI智能助手功能。支持多人P2P音视频通话、屏幕共享、实时聊天、会议录制以及AI实时语音识别与智能会议记录，旨在提供低延迟、高流畅度且具备智能交互能力的专业会议体验。
                  </p>
                </div>
              </section>
              
              {/* 主要职责与成果 */}
              <section>
                <h2 className="mb-4 text-xl font-semibold text-card-foreground">主要职责与成果</h2>
                <div className="rounded-lg border border-border bg-card p-6 space-y-6">
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">音视频核心与P2P架构</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      负责WebRTC P2P连接建立与音视频流管理，实现用户间直接传输，将音视频延迟控制在100ms以内，并显著降低服务器带宽成本约80%。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">屏幕共享与动态控制</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      实现屏幕共享与动态轨道替换功能，支持多屏幕选择与实时切换，通过技术手段无需重建P2P连接即可完成视频源切换，提升操作流畅度。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">Electron架构与安全机制</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      设计Electron多进程架构与IPC通信机制，并使用contextBridge建立安全桥梁，防止渲染进程直接访问Node.js API，确保应用安全性。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">实时通信与录制系统</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      开发WebSocket消息分发与状态同步系统，实现单连接支持多窗口实时通信。集成FFmpeg实现会议录制与视频修复功能。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">AI智能助手集成</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      设计并实现基于豆包（火山引擎）的实时流式语音识别系统，通过WebSocket实现低延迟音频传输与实时转文字功能，支持会议实时字幕与智能会议记录生成，提升会议效率与可访问性。
                    </p>
                  </div>
                </div>
              </section>
            </div>
            
            {/* 右侧边栏 */}
            <div className="space-y-8">
              {/* 项目截图（轮播图） */}
              <section>
                <h2 className="mb-4 text-xl font-semibold text-card-foreground">项目截图</h2>
                <div className="rounded-lg border border-border bg-card p-4">
                  <Carousel className="w-full">
                    <CarouselContent>
                         {/* 截图6 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(0)}>
                          <img 
                            src="/images/meet/图片6.png" 
                            alt="MeetNow项目截图 6" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图1 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(1)}>
                          <img 
                            src="/images/meet/图片1.png" 
                            alt="MeetNow项目截图 1" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(2)}>
                          <img 
                            src="/images/meet/图片5.png" 
                            alt="MeetNow项目截图 5" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图4 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(3)}>
                          <img 
                            src="/images/meet/图片4.png" 
                            alt="MeetNow项目截图 4" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图5 */}
                      {/* 截图2 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(4)}>
                          <img 
                            src="/images/meet/图片2.png" 
                            alt="MeetNow项目截图 2" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图3 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(5)}>
                          <img 
                            src="/images/meet/图片3.png" 
                            alt="MeetNow项目截图 3" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
               
                    </CarouselContent>
                    <CarouselPrevious className="-left-4" />
                    <CarouselNext className="-right-4" />
                  </Carousel>
                </div>
              </section>
              
              {/* 技术栈 */}
              <section>
                <h2 className="mb-4 text-xl font-semibold text-card-foreground">技术栈</h2>
                <div className="rounded-lg border border-border bg-card p-6">
                  <div className="flex flex-wrap gap-2">
                    {["Electron", "Vue 3", "WebRTC", "Node.js", "WebSocket", "FFmpeg", "Pinia", "FastAPI", "LangChain"].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      
      <ImageViewer 
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
        imageUrl={images[currentIndex]}
        images={images}
        currentIndex={currentIndex}
        onIndexChange={setCurrentIndex}
        alt="MeetNow项目截图"
      />
    </div>
  )
}