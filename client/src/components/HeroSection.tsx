import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePic from '@/assets/profile pic.jpg';
import { HERO_METRICS, PROFILE } from '@/data/portfolioData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

const COPY_FEEDBACK_RESET_MS = 2000;

const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenResume,
  onCopyEmail,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), COPY_FEEDBACK_RESET_MS);
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden border-b border-border/60"
    >
      {/* Subtle radial spotlight & masked dot-grid across full viewport */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-ambient" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_78%)]"
      />

      <div className="relative section-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-mono text-muted-foreground mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-foreground font-medium">{PROFILE.statusLabel}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[1.08]">
              {PROFILE.name}
            </h1>
            <p className="mt-4 text-xl sm:text-2xl lg:text-[1.7rem] font-display font-semibold text-primary leading-snug">
              {PROFILE.headline}
            </p>

            <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() => onNavigate('projects')}
                className="font-medium h-11 px-6"
              >
                Explore Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onOpenResume}
                className="font-medium bg-card h-11 px-5"
              >
                <FileText className="mr-2 h-4 w-4" />
                Resume
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleCopy}
                className="font-mono text-xs sm:text-sm bg-card/70 text-muted-foreground hover:text-foreground h-11 px-4"
              >
                {copiedEmail ? (
                  <>
                    <Check className="mr-2 h-4 w-4 text-emerald-500" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    {PROFILE.email}
                  </>
                )}
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-border/70 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Terminal className="h-4 w-4" />
                <span>HackerRank</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Card */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <div className="w-full max-w-sm xl:max-w-[420px] rounded-2xl bg-card border border-border p-3.5 shadow-sm">
              <div className="aspect-[4/4.25] rounded-xl overflow-hidden bg-surface border border-border/60">
                <img
                  src={profilePic}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3.5 px-1.5 pb-1 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{PROFILE.name}</p>
                  <p className="text-xs text-muted-foreground font-mono truncate">
                    Full-Stack &amp; GenAI Engineer
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-secondary text-xs font-mono text-secondary-foreground shrink-0">
                  10+ mos exp
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Credibility / Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-border bg-card/85 divide-y lg:divide-y-0 lg:divide-x divide-border overflow-hidden"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6 lg:px-8">
              <div className="text-2xl sm:text-3xl font-display font-bold text-foreground tracking-tight">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-foreground/90">{metric.label}</div>
              <div className="mt-0.5 text-xs font-mono text-muted-foreground">{metric.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
