import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function EcommerceTemplate() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navbar />
      
      <main className="relative px-6 py-20">
        <div className="mx-auto max-w-6xl">
          {/* 页面标题 */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">模板</span>
            <h1 className="text-3xl font-bold text-card-foreground">移动端电商应用</h1>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          {/* 模板内容 */}
          <div className="rounded-lg border border-border bg-card p-8">
            <h2 className="mb-6 text-xl font-semibold text-card-foreground">模板描述</h2>
            <p className="mb-8 text-muted-foreground">
              跨平台移动电商解决方案，集成支付系统、库存管理与用户画像分析，提供流畅的购物体验。
            </p>
            
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">技术栈</h2>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">React Native</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Redux</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Firebase</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">Stripe</span>
            </div>
            
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">功能特性</h2>
            <ul className="space-y-2 mb-8">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>跨平台开发</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>集成支付系统</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>库存管理系统</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>用户画像分析</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}