"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const navItems = [
  { name: "Home", href: "#home", active: false },
  { name: "Projects", href: "#projects", active: true },
  // { name: "Contact", href: "#contact", active: false },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-border bg-background/80 backdrop-blur-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-card-foreground transition-colors hover:text-primary"
        >
          <span className="text-primary">{"<"}</span>
          YuanWenyi
          <span className="text-primary">{" />"}</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  item.active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-card-foreground"
                }`}
              >
                {item.name}
                {item.active && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-primary" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-card-foreground md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "关闭菜单" : "打开菜单"}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-b border-border bg-background/95 backdrop-blur-lg transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? "max-h-60" : "max-h-0 border-transparent"
        }`}
      >
        <ul className="flex flex-col px-6 pb-4">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className={`block py-3 text-sm font-medium transition-colors ${
                  item.active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-card-foreground"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.active && <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary" />}
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
