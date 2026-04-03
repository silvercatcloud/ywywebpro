'use client'

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Monitor } from "lucide-react"
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselPrevious, 
  CarouselNext 
} from "@/components/ui/carousel"
import { ImageViewer } from "@/components/image-viewer"
import { useState } from "react"

export default function UTPCollaborativeTestPlatform() {
  const [viewerOpen, setViewerOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const images = [
    "/images/utp/image93.png",
    "/images/utp/4760bb3e-9d7f-424c-9157-434a4a7a13a1.png",
    "/images/utp/bea62b91-3ad5-4347-9197-57d8e5d5a23b.png",
    "/images/utp/4dc0b364-dd5d-4886-ab68-2a751bb22ac0.png"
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
              <h1 className="text-3xl font-bold text-card-foreground">UTP协同自动化测试平台</h1>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Monitor className="h-4 w-4" />
                苏州宏控软件公司
              </span>
              <span>•</span>
              <span>2025-10 ~ 2026-02</span>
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
                    UTP协同自动化测试平台是一个基于Vue 3的现代化自动化测试解决方案，旨在提供全面的测试生命周期管理能力，支持多领域测试场景（嵌入式、车载电子、工业控制、物联网）。核心功能包括项目管理、环境管理、测试用例管理、测试脚本管理、测试配置、执行管理、监控测试和报告管理。项目采用模块化架构，支持功能开关和多主题配置，通过Blockly可视化编程降低测试门槛，提高测试效率。
                  </p>
                </div>
              </section>
              
              {/* 主要职责与成果 */}
              <section>
                <h2 className="mb-4 text-xl font-semibold text-card-foreground">主要职责与成果</h2>
                <div className="rounded-lg border border-border bg-card p-6 space-y-6">
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">Blockly可视化编程功能</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      主导了Blockly可视化编程功能的集成与扩展，通过扩展Blockly标准块，添加了测试专用的Blockly块，包括时序控制、检查判定、状态机等多种类型，满足了不同测试场景的需求。此外，还实现了完整的状态机可视化支持，允许测试人员构建复杂的状态转换逻辑，为复杂系统的测试提供了有力工具。通过Blockly的集成，显著降低了测试脚本编写的技术门槛，使非专业人员也能参与测试脚本的开发。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">环境管理模块开发</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      负责设计实现环境管理核心功能，包括物理节点管理、接口配置、协议管理等。实现物理节点CRUD操作及复制粘贴功能，提高配置效率。开发环境配置版本控制，支持版本回滚与对比，确保可追溯性。使用G6实现环境拓扑图可视化，为测试人员提供直观的环境展示，减少配置错误。
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-lg font-medium text-card-foreground">报告系统</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      设计实现多类型测试报告（执行报告、质量分析等）。使用ECharts实现测试结果可视化，支持PDF、Word等多格式导出。开发报告模板自定义功能，满足不同场景需求。帮助测试团队快速分析结果，发现潜在问题，提升测试质量。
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
                      {/* 截图1 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(0)}>
                          <img 
                            src="/images/utp/image93.png" 
                            alt="UTP项目截图 1" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图2 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(1)}>
                          <img 
                            src="/images/utp/4760bb3e-9d7f-424c-9157-434a4a7a13a1.png" 
                            alt="UTP项目截图 2" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图3 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(2)}>
                          <img 
                            src="/images/utp/bea62b91-3ad5-4347-9197-57d8e5d5a23b.png" 
                            alt="UTP项目截图 3" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                      {/* 截图4 */}
                      <CarouselItem className="basis-full md:basis-1/2 lg:basis-full">
                        <div className="aspect-video rounded-lg overflow-hidden cursor-pointer" onClick={() => openViewer(3)}>
                          <img 
                            src="/images/utp/4dc0b364-dd5d-4886-ab68-2a751bb22ac0.png" 
                            alt="UTP项目截图 4" 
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
                    {["Vue 3", "Vite", "Pinia", "Blockly", "ECharts", "Element Plus", "G6", "docx", "jspdf"].map((tech) => (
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
        alt="UTP项目截图"
      />
    </div>
  )
}