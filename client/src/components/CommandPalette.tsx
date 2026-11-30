import React, { useEffect } from 'react';
import {
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Hash,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { NAV_ITEMS, PROFILE, PROJECTS } from '@/data/portfolioData';
import { type Theme } from '@/hooks/use-theme';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  onNavigate,
  onOpenResume,
  onCopyEmail,
  theme,
  onToggleTheme,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  const runAction = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Jump to section, open project, or run action..." />
      <CommandList>
        <CommandEmpty>No matching commands found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          {NAV_ITEMS.map((item) => (
            <CommandItem
              key={item.id}
              onSelect={() => runAction(() => onNavigate(item.id))}
            >
              <Hash className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>Go to {item.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runAction(onOpenResume)}>
            <FileText className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Preview & Download Resume</span>
            <CommandShortcut>PDF</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runAction(onCopyEmail)}>
            <Copy className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Copy Email Address</span>
            <CommandShortcut>{PROFILE.email}</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runAction(onToggleTheme)}>
            {theme === 'dark' ? (
              <Sun className="mr-2 h-4 w-4 text-muted-foreground" />
            ) : (
              <Moon className="mr-2 h-4 w-4 text-muted-foreground" />
            )}
            <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() => window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer'))
            }
          >
            <FolderGit2 className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Open GitHub Profile</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() => window.open(`mailto:${PROFILE.email}`, '_self'))
            }
          >
            <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Compose Email</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Projects">
          {PROJECTS.map((project) => (
            <CommandItem
              key={project.id}
              onSelect={() =>
                runAction(() => window.open(project.demoUrl, '_blank', 'noopener,noreferrer'))
              }
            >
              <ExternalLink className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{project.title}</span>
              <CommandShortcut>{project.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
