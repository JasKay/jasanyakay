import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";
import { Sun, Moon, Monitor, Menu, X, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const navLinks = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About", children: [{ to: "/resume", label: "Résumé" }] },
  { to: "/speaking", label: "Speaking" },
  { to: "/creative", label: "Photography & Film" },
];

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const ThemeIcon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  const isActive = (to: string) => pathname === to || (to === "/work" && (pathname.startsWith("/project") || pathname.startsWith("/case-studies")));
  const linkClass = (active: boolean) => `text-sm transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`;

  return <header className="site-header w-full">
    <div className="max-w-[1280px] mx-auto px-6 py-7 flex items-center justify-between">
      <Link to="/" className="site-wordmark" aria-label="Kay Jasanya, home"><span>Kay Jasanya<span className="wordmark-period">.</span></span></Link>
      <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 lg:gap-7">
        {navLinks.map(link => link.children ? (
          <DropdownMenu key={link.to} modal={false}>
            <DropdownMenuTrigger asChild>
              <button type="button" className={`inline-flex items-center gap-1 text-[11px] transition-colors ${isActive(link.to) || link.children.some(child => isActive(child.to)) ? "text-foreground underline underline-offset-[6px] decoration-1" : "text-muted-foreground hover:text-foreground"}`}>
                {link.label}<ChevronDown aria-hidden="true" className="!w-3 !h-3" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={12} className="min-w-[142px] rounded-sm bg-background border-border shadow-sm p-1">
              <DropdownMenuItem asChild className="cursor-pointer text-[11px] py-2">
                <Link to={link.to} aria-current={isActive(link.to) ? "page" : undefined}>About me</Link>
              </DropdownMenuItem>
              {link.children.map(child => (
                <DropdownMenuItem key={child.to} asChild className="cursor-pointer text-[11px] py-2">
                  <Link to={child.to} aria-current={isActive(child.to) ? "page" : undefined}>{child.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Link key={link.to} to={link.to} aria-current={isActive(link.to) ? "page" : undefined} className={linkClass(isActive(link.to))}>{link.label}</Link>
        ))}
        <a href="#contact" className="header-contact">Let’s talk <span aria-hidden="true">↗</span></a>
        <button onClick={toggleTheme} className="theme-button text-muted-foreground hover:text-foreground transition-colors" title={`Theme: ${theme}`} aria-label="Toggle theme"><ThemeIcon className="w-4 h-4" /></button>
      </nav>
      <div className="flex items-center gap-4 md:hidden">
        <button onClick={toggleTheme} className="theme-button text-muted-foreground hover:text-foreground transition-colors" title={`Theme: ${theme}`} aria-label="Toggle theme"><ThemeIcon className="w-4 h-4" /></button>
        <button onClick={()=>setMobileOpen(!mobileOpen)} className="text-foreground p-2" aria-label="Toggle menu" aria-expanded={mobileOpen} aria-controls="mobile-navigation">{mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
      </div>
    </div>
    {mobileOpen && (
      <nav id="mobile-navigation" aria-label="Mobile navigation" className="md:hidden border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-col gap-4">
          {navLinks.map(link => (
            <div key={link.to} className="flex flex-col">
              <Link to={link.to} onClick={()=>setMobileOpen(false)} aria-current={isActive(link.to) ? "page" : undefined} className={`py-2 ${linkClass(isActive(link.to))}`}>{link.label}</Link>
              {link.children && <div className="ml-3 pl-4 border-l border-border flex flex-col" role="group" aria-label="About pages">
                {link.children.map(child => <Link key={child.to} to={child.to} onClick={()=>setMobileOpen(false)} aria-current={isActive(child.to) ? "page" : undefined} className={`py-2 ${linkClass(isActive(child.to))}`}>{child.label}</Link>)}
              </div>}
            </div>
          ))}
          <a href="#contact" onClick={()=>setMobileOpen(false)} className="text-sm py-2">Let’s talk ↗</a>
        </div>
      </nav>
    )}
  </header>;
};
