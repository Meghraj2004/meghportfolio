import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { ACHIEVEMENTS, CERTIFICATIONS } from '@/data/portfolioData';

const AchievementSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 sm:py-24 bg-surface/50 border-b border-border/60">
      <div className="section-shell">
        <SectionHeader
          index="05"
          eyebrow="Credentials"
          title="Hackathons & certifications"
          description="Competitive engineering recognition across 24-hour hackathons alongside cloud and web architecture certifications."
        />

        {/* Desktop 2-column grid with equal 1fr row heights so all 8 cards match in size */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-flow-col lg:grid-rows-[auto_repeat(4,minmax(0,1fr))] gap-x-8 gap-y-4">
          {/* Column 1 Header */}
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground pb-1">
            <Award className="h-4 w-4 text-primary" />
            <span>Hackathons &amp; Recognition</span>
          </div>

          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="h-full rounded-xl bg-card border border-border p-5 sm:p-6 hover:border-primary/40 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {achievement.title}
                  </h3>
                  <p className="text-xs font-medium text-primary mt-0.5">
                    {achievement.event}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-secondary text-[11px] font-mono font-medium text-secondary-foreground">
                    {achievement.outcome}
                  </span>
                  <div className="mt-1 text-[11px] font-mono text-muted-foreground">
                    {achievement.period}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}

          {/* Column 2 Header */}
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground pb-1 pt-6 lg:pt-0">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Verified Certifications</span>
          </div>

          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="h-full rounded-xl bg-card border border-border p-5 sm:p-6 hover:border-primary/40 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-foreground">{cert.title}</h3>
                  <p className="text-xs font-medium text-primary mt-0.5">{cert.provider}</p>
                </div>
                <span className="px-2.5 py-0.5 rounded bg-secondary text-[11px] font-mono text-secondary-foreground shrink-0">
                  {cert.focus}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementSection;
