"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

interface ProjectCardProps {
  title: string
  description: string
  techStack: string[]
  icon: React.ReactNode
  index: number
  href?: string
  company?: string
  period?: string
  link?: string
}

export function ProjectCard({ title, description, techStack, icon, index, href, company, period }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  
  const CardContent = () => (
    <>
      {/* 顶部装饰线 */}
      <div 
        className="absolute left-0 top-0 h-[2px] bg-primary transition-all duration-500"
        style={{ width: isHovered ? '100%' : '0%' }}
      />
      
      {/* 图标区域 */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-secondary text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      
      {/* 项目标题 */}
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xl font-semibold text-card-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>
        <ArrowUpRight 
          className="h-5 w-5 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100 group-hover:text-primary" 
        />
      </div>
      
      {/* 公司和时间段 */}
      {(company || period) && (
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {company && <span>{company}</span>}
          {(company && period) && <span>•</span>}
          {period && <span>{period}</span>}
        </div>
      )}
      
      {/* 项目描述 */}
      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      
      {/* 技术标签 */}
      <div className="flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
          >
            {tech}
          </span>
        ))}
      </div>
    </>
  )
  
  if (href) {
    return (
      <Link
        href={href}
        className="group relative flex flex-col rounded-lg border border-border bg-card p-6 transition-all duration-500 hover:border-primary/50 hover:bg-secondary/50"
        style={{ 
          animationDelay: `${index * 150}ms`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {CardContent()}
      </Link>
    )
  }
  
  return (
    <article
      className="group relative flex flex-col rounded-lg border border-border bg-card p-6 transition-all duration-500 hover:border-primary/50 hover:bg-secondary/50"
      style={{ 
        animationDelay: `${index * 150}ms`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {CardContent()}
    </article>
  )
}
