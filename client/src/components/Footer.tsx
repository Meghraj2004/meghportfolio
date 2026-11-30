import React from 'react';
import { Github, Linkedin, Terminal } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenCommandPalette: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCommandPalette }) => {
  return (
    <footer className="bg-surface/60 border-t border-border py-10">
      <div className="section-shell flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="text-sm font-semibold text-foreground">
            {PROFILE.name}
            <span className="text-muted-foreground font-normal">
              {' '}
              · {PROFILE.role} at {PROFILE.company}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            &copy; {new Date().getFullYear()} Built with React, TypeScript & Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="px-2 py-1 rounded bg-card border border-border font-mono text-[11px] hover:text-foreground transition-colors"
          >
            ⌘K
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-md bg-card border border-border text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-md bg-card border border-border text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="HackerRank"
            className="p-2 rounded-md bg-card border border-border text-muted-foreground hover:text-foreground transition-colors"
          >
            <Terminal className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
