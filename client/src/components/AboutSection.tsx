import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeader from '@/components/SectionHeader';
import resumePdf from '@/assets/Megharaj_Dandgavhal_Resume.pdf';
import {
  EDUCATION,
  ENGINEERING_PRINCIPLES,
  PROFILE,
} from '@/data/portfolioData';

interface AboutSectionProps {
  onOpenResume: () => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-20 sm:py-24 bg-surface/50 border-b border-border/60">
      <div className="section-shell">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="From campus prototypes to production systems"
          description="Combining real-world engineering velocity at Tekdi Technologies with deep curiosity across full-stack architecture and applied GenAI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Bio & Engineering Principles */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
          >
            <div className="rounded-xl bg-card border border-border p-6 sm:p-8 space-y-4">
              <p className="text-base text-foreground/90 leading-relaxed">
                I’m a <span className="font-semibold text-foreground">Software Developer at Tekdi Technologies Pvt. Ltd.</span> in Pune, where I’ve spent 10+ months across an intensive full-stack internship and full-time engineering role delivering React, TypeScript, Node.js, and MongoDB applications.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                My B.Tech in Information Technology from Walchand Institute of Technology, Solapur (8.8 CGPA) grounded my fundamentals in data structures, databases, and systems thinking—while building products like SkillGap AI and Vaani taught me how to ship reliable, user-centric AI workflows under real constraints.
              </p>

              <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">Curriculum Vitae</p>
                  <p className="text-xs text-muted-foreground">
                    Updated resume covering Tekdi experience, projects & certifications
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={onOpenResume}>
                    <Eye className="h-3.5 w-3.5 mr-1.5" />
                    Preview
                  </Button>
                  <Button size="sm" asChild>
                    <a href={resumePdf} download={PROFILE.resumeFileName}>
                      <Download className="h-3.5 w-3.5 mr-1.5" />
                      Download
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ENGINEERING_PRINCIPLES.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-xl bg-card border border-border p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span>Academic Background</span>
            </div>

            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl bg-card border border-border p-6 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-primary font-medium mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-secondary text-xs font-mono font-medium text-secondary-foreground shrink-0">
                    {edu.score}
                  </span>
                </div>
                <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>{edu.location}</span>
                  <span>{edu.period}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
