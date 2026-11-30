import React, { useEffect, useState } from 'react';
import { Command, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NAV_ITEMS, PROFILE } from '@/data/portfolioData';
import { type Theme } from '@/hooks/use-theme';

interface NavBarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

const SCROLL_SHADOW_THRESHOLD_PX = 24;
const FULL_PERCENT = 100;

const NavBar: React.FC<NavBarProps> = ({
  activeSection,
  onNavigate,
  onOpenCommandPalette,
  onOpenResume,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > SCROLL_SHADOW_THRESHOLD_PX);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(FULL_PERCENT, Math.max(0, (currentY / docHeight) * FULL_PERCENT)));
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-border/80'
          : 'bg-background/50 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav className="section-shell h-16 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="inline-flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="h-8 w-8 rounded-lg bg-card border border-border flex items-center justify-center font-mono text-sm font-semibold text-foreground group-hover:border-primary/60 transition-colors">
            M
          </span>
          <span className="font-display font-semibold text-sm sm:text-base text-foreground tracking-tight">
            {PROFILE.shortName}
            <span className="text-primary">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-foreground bg-secondary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenCommandPalette}
            className="h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground font-mono gap-1.5"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button type="button" size="sm" onClick={onOpenResume} className="h-8 px-3 text-xs font-medium">
            <FileText className="h-3.5 w-3.5 mr-1.5" />
            Resume
          </Button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onOpenCommandPalette}
            className="h-9 w-9 text-muted-foreground"
            aria-label="Open quick command menu"
          >
            <Command className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className="h-9 w-9 text-muted-foreground"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="h-9 w-9 text-foreground"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-primary transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background/95 backdrop-blur-md px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 mt-2 border-t border-border">
            <Button
              type="button"
              size="sm"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
            >
              <FileText className="h-4 w-4 mr-2" />
              Preview & Download Resume
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
