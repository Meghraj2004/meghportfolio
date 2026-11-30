import React from 'react';
import { type ProjectItem } from '@/data/portfolioData';

interface ProjectPreviewProps {
  type: ProjectItem['previewType'];
  title: string;
}

const PREVIEW_HOSTS: Record<ProjectItem['previewType'], string> = {
  skillgap: 'skill-gap-ai.vercel.app',
  vaani: 'vaani-rho.vercel.app',
  stockease: 'stockeasefi.netlify.app',
  edupath: 'edupathpro.vercel.app',
  messmate: 'messmates.vercel.app',
  mensfyt: 'mensfyt.com',
};

const VAANI_BAR_HEIGHTS = [35, 65, 90, 50, 80, 95, 60, 75, 45, 70, 55, 35];
const STOCKEASE_BAR_HEIGHTS = [42, 58, 48, 72, 65, 84, 92];

const ProjectPreview: React.FC<ProjectPreviewProps> = ({ type, title }) => {
  return (
    <div
      aria-label={`${title} interface preview`}
      className="h-48 w-full bg-surface border-b border-border flex flex-col overflow-hidden select-none"
    >
      {/* Window Chrome */}
      <div className="h-7 px-3 border-b border-border/80 bg-card/80 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        </div>
        <span className="text-[10px] font-mono text-muted-foreground truncate">
          {PREVIEW_HOSTS[type]}
        </span>
        <span className="w-6" />
      </div>

      {/* Bespoke Miniature UI */}
      <div className="flex-1 p-3.5 overflow-hidden">
        {type === 'skillgap' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-primary">
                  Gemini Roadmap Engine
                </div>
                <div className="text-xs font-semibold text-foreground">
                  Team Readiness Overview
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 text-[10px] font-mono">
                +24% Skill Velocity
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'React / TS', pct: '88%' },
                { label: 'Node APIs', pct: '76%' },
                { label: 'System Design', pct: '64%' },
              ].map((row) => (
                <div key={row.label} className="rounded-md bg-card border border-border/80 p-2">
                  <div className="text-[10px] text-muted-foreground">{row.label}</div>
                  <div className="text-xs font-mono font-semibold text-foreground mt-0.5">
                    {row.pct}
                  </div>
                </div>
              ))}
            </div>
            <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
              <div className="h-full w-3/4 bg-primary rounded-full" />
            </div>
          </div>
        )}

        {type === 'vaani' && (
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded bg-primary/15 text-primary text-[10px] font-mono">
                Live Session · EN / HI / MR
              </span>
              <span className="text-[10px] font-mono text-emerald-500">● 180ms latency</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 h-16 my-1">
              {VAANI_BAR_HEIGHTS.map((height, idx) => (
                <span
                  key={idx}
                  className="w-1.5 rounded-full bg-primary/80"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="rounded-md bg-card border border-border/80 px-2.5 py-1.5 flex items-center justify-between">
              <span className="text-[10px] font-mono text-muted-foreground truncate">
                “नमस्ते, आज मैं आपकी क्या सहायता कर सकता हूँ?”
              </span>
              <span className="text-[10px] font-mono text-primary ml-2 shrink-0">94% Tone</span>
            </div>
          </div>
        )}

        {type === 'stockease' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">Live Stock Telemetry</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 text-[10px] font-mono">
                3 Low-Stock Alerts
              </span>
            </div>
            <div className="flex-1 grid grid-cols-12 gap-2 items-end bg-card border border-border/80 rounded-md p-2.5">
              <div className="col-span-7 flex items-end gap-1.5 h-16">
                {STOCKEASE_BAR_HEIGHTS.map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t bg-primary/75"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="col-span-5 space-y-1.5 text-[10px] font-mono">
                <div className="flex justify-between text-muted-foreground">
                  <span>SKUs</span>
                  <span className="text-foreground font-semibold">1,420</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Sync</span>
                  <span className="text-emerald-500">Firestore</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Mobile</span>
                  <span className="text-foreground">RN App</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'edupath' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">Career Path Matcher</span>
              <span className="text-[10px] font-mono text-primary">Next.js SSR</span>
            </div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {[
                { track: 'Full-Stack', match: '96% fit' },
                { track: 'Cloud Eng', match: '89% fit' },
                { track: 'AI / ML', match: '84% fit' },
              ].map((card) => (
                <div
                  key={card.track}
                  className="rounded-md bg-card border border-border/80 p-2 flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-primary">{card.match}</span>
                  <span className="text-xs font-semibold text-foreground">{card.track}</span>
                  <span className="h-1 w-full rounded bg-secondary">
                    <span className="block h-full w-4/5 rounded bg-primary" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'messmate' && (
          <div className="h-full grid grid-cols-12 gap-2.5 items-center">
            <div className="col-span-4 h-full rounded-md bg-card border border-border/80 p-2 flex flex-col items-center justify-center gap-1.5">
              <div className="grid grid-cols-3 gap-1 p-1.5 rounded bg-foreground/90">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 w-2 rounded-[1px] ${
                      idx % 2 === 0 ? 'bg-background' : 'bg-primary'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">QR Check-in</span>
            </div>
            <div className="col-span-8 h-full rounded-md bg-card border border-border/80 p-2.5 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-foreground">Today’s Meal Ledger</span>
                <span className="text-[10px] font-mono text-emerald-500">Synced</span>
              </div>
              <div className="space-y-1 text-[10px] font-mono text-muted-foreground">
                <div className="flex justify-between">
                  <span>Breakfast · Checked</span>
                  <span className="text-foreground">08:15 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Lunch · Active</span>
                  <span className="text-primary">QR Ready</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'mensfyt' && (
          <div className="h-full grid grid-cols-12 gap-2.5 items-stretch">
            <div className="col-span-5 rounded-md bg-card border border-border/80 p-2.5 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-primary uppercase">Curated Drop</span>
              <div className="text-xs font-semibold text-foreground">Tailored Essentials</div>
              <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px] font-mono text-center">
                Production Store
              </span>
            </div>
            <div className="col-span-7 rounded-md bg-card border border-border/80 p-2.5 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-muted-foreground">Catalog Filters</span>
                <span className="text-[10px] font-mono text-foreground">MySQL + Express</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {['Slim Fit', 'Oversized', 'Linen', 'Chinos'].map((chip) => (
                  <span
                    key={chip}
                    className="px-1.5 py-0.5 rounded bg-secondary text-[10px] text-secondary-foreground"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <div className="h-1.5 w-full rounded bg-secondary overflow-hidden">
                <div className="h-full w-2/3 bg-primary" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectPreview;
