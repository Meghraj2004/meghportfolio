import React from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle2, Layers, MapPin } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { EXPERIENCES } from '@/data/portfolioData';

const TENURE_HIGHLIGHTS = [
  { label: 'Current Company', value: 'Tekdi Technologies' },
  { label: 'Combined Tenure', value: '10+ Months' },
  { label: 'Core Production Stack', value: 'React · TS · Node · MongoDB' },
  { label: 'Workflow', value: 'Agile · PR Reviews · CI/CD' },
];

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-border/60">
      <div className="section-shell">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="Industry experience & progression"
          description="Over 10 months at Tekdi Technologies—growing from Full-Stack Intern to Full-Time Software Developer—building production web systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Tenure Summary */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-4 lg:sticky lg:top-24 rounded-xl bg-card border border-border p-6 space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">Engineering Summary</h3>
                <p className="text-xs text-muted-foreground">Production track record</p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-border">
              {TENURE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border text-xs text-muted-foreground leading-relaxed">
              Progressed from delivering UI components and API integrations during internship to owning full-stack feature releases and code reviews as a full-time engineer.
            </div>
          </motion.aside>

          {/* Right Timeline */}
          <div className="lg:col-span-8 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-3.5 top-3 bottom-3 w-px bg-border"
            />

            <div className="space-y-6">
              {EXPERIENCES.map((exp, index) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative sm:pl-11"
                >
                  <span
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-1.5 top-7 h-4 w-4 rounded-full border-2 items-center justify-center bg-background ${
                      exp.isCurrent ? 'border-emerald-500' : 'border-border'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        exp.isCurrent ? 'bg-emerald-500' : 'bg-muted-foreground'
                      }`}
                    />
                  </span>

                  <div className="rounded-xl bg-card border border-border p-6 sm:p-7 hover:border-primary/40 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg sm:text-xl font-bold text-foreground">
                            {exp.role}
                          </h3>
                          <span
                            className={`px-2 py-0.5 rounded-md text-xs font-mono font-medium ${
                              exp.isCurrent
                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                : 'bg-secondary text-secondary-foreground'
                            }`}
                          >
                            {exp.duration}
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
                            <Building2 className="h-4 w-4 text-primary" />
                            {exp.company}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono">
                            <MapPin className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs font-mono text-muted-foreground sm:text-right shrink-0">
                        {exp.period}
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {exp.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-foreground/85 leading-relaxed"
                        >
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-border/70 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-surface border border-border/80 text-xs font-mono text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
