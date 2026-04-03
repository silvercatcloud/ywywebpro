import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ComponentLibraryTemplate() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navbar />
      
      <main className="relative px-6 py-20">
        <div className="mx-auto max-w-6xl">
          {/* 页面标题 */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">模板</span>
            <h1 className="text-3xl font-bold text-card-foreground">开源组件库</h1>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          {/* 模板内容 */}
          <div className="rounded-lg border border-border bg-card p-8">
            <h2 className="mb-6 text-xl font-semibold text-card-foreground">模板描述</h2>
            <p className="mb-8 text-muted-foreground">
              一套高度可定制的 UI 组件库，专注于无障碍设计与性能优化，支持主题切换与国际化。
            </p>
            
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">技术栈</h2>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Vue.js</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Vite</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Tailwind CSS</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Storybook</span>
            </div>
            
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">功能特性</h2>
            <ul className="space-y-2 mb-8">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>高度可定制</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>无障碍设计</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>性能优化</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>主题切换</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>国际化支持</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}