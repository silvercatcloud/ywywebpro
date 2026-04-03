import { Github, Linkedin, Twitter, Mail } from "lucide-react"

const socialLinks = [
]

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-6">
          {/* 社交链接 */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground"
                aria-label={link.name}
              >
                <link.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          
          {/* 分割线 */}
          <div className="h-px w-16 bg-border" />
          
          {/* 版权信息 */}
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} 作品集. 用心打造每一行代码.
          </p>
        </div>
      </div>
    </footer>
  )
}
