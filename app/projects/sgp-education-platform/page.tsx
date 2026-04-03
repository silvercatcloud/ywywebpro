'use client'

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BarChart3 } from "lucide-react"
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselPrevious, 
  CarouselNext 
} from "@/components/ui/carousel"
import { ImageViewer } from "@/components/image-viewer"
import { useState } from "react"

export default function SGPEducationPlatform() {
  const [viewerOpen, setViewerOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const images = [
    "/images/sgp/图片0.png",
    "/images/sgp/图片1.png",
    "/images/sgp/图片2.png",
    "/images/sgp/图片3.png",
    "/images/sgp/图片4.png"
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
              <h1 className="text-3xl font-bold text-card-foreground">SGP教育数据可视化平台</h1>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <BarChart3 className="h-4 w-4" />
                青岛研知教育科技公司
              </span>
              <span>•</span>
              <span>2025-02 ~ 2025-09</span>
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
                    是一款面向教育行业的数据分析与管理系统，基于SGP（学生增值评价）模型，为学校提供学生成长轨迹分析、教学质量评估、多维度数据可视化等功能。系统支持多租户架构，服务于区域教育局、学校及教师，帮助教育工作者进行科学决策。
                  </p>
                </div>
              </section>
              
              {/* 主要职责与成果 */}
              <section>
                <h2 className="mb-4 text-xl font-semibold text-card-foreground">主要职责与成果</h2>
                <div className="rounded-lg border border-border bg-card p-6 space-y-6">
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">全流程开发与可视化主导</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      独立负责教育管理与系统管理两大核心模块的前端前期设计与实现。主导开发20+数据可视化页面，集成ECharts实现多雷达图、柱折趋势图、可操作热力图等复杂定制图表。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">架构迁移与深度定制</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      主导项目从xAdmin至RuoYi-UI的架构迁移。基于RBAC模型重构了动态路由与权限体系，并为此配套编写E2E测试，确保权限管控的准确性。在RuoYi基础上，为核心业务数据和Pinia状态模块编写了完整的TypeScript类型定义，有效减少运行时错误。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">性能与体验优化</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      基于Vite重构构建流程，通过路由懒加载、组件异步加载等手段，将首屏加载时间优化约40%。实现并优化多标签页功能，结合KeepAlive进行组件缓存。针对ECharts大量数据渲染增加虚拟滚动与按钮防抖，将首次渲染时间从3-5秒降至0.5-1秒。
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
                       <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(0)}>
                          <img 
                            src="/images/sgp/图片0.png" 
                            alt="" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图1：SGP散点图和区域分布图 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(0)}>
                          <img 
                            src="/images/sgp/图片1.png" 
                            alt="SGP散点图和区域分布图" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图2：区域对比柱状图 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(1)}>
                          <img 
                            src="/images/sgp/图片2.png" 
                            alt="区域对比柱状图" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图3：时间序列折线图 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(2)}>
                          <img 
                            src="/images/sgp/图片3.png" 
                            alt="时间序列折线图" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图4：热力图 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(3)}>
                          <img 
                            src="/images/sgp/图片4.png" 
                            alt="热力图" 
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
                    {["Vue 3", "TypeScript", "Pinia", "Element Plus", "ECharts", "Vite", "RuoYi-UI"].map((tech) => (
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
        alt="SGP项目截图"
      />
    </div>
  )
}