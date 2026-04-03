import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function DataAnalysisTemplate() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navbar />
      
      <main className="relative px-6 py-20">
        <div className="mx-auto max-w-6xl">
          {/* 页面标题 */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">模板</span>
            <h1 className="text-3xl font-bold text-card-foreground">智能数据分析平台</h1>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          {/* 模板内容 */}
          <div className="rounded-lg border border-border bg-card p-8">
            <h2 className="mb-6 text-xl font-semibold text-card-foreground">模板描述</h2>
            <p className="mb-8 text-muted-foreground">
              一个基于人工智能的数据可视化与分析平台，支持实时数据处理、自定义报表生成以及团队协作功能。
            </p>
            
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">技术栈</h2>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">React</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">TypeScript</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Node.js</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">PostgreSQL</span>
            </div>
            
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">功能特性</h2>
            <ul className="space-y-2 mb-8">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>实时数据可视化</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>自定义报表生成</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>团队协作功能</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>AI 辅助分析</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}