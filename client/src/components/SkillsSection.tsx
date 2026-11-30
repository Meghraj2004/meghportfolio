import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import { SKILL_CATEGORIES } from '@/data/portfolioData';

const ALL_SKILLS_TAB = 'all';

const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_SKILLS_TAB);

  const visibleCategories =
    selectedCategory === ALL_SKILLS_TAB
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-border/60">
      <div className="section-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="04"
              eyebrow="Tech Stack"
              title="Technologies I build with"
              description="Core production technologies highlighted alongside supporting frameworks, cloud platforms, and applied AI tools."
            />
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg bg-card border border-border self-start">
            <button
              type="button"
              onClick={() => setSelectedCategory(ALL_SKILLS_TAB)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                selectedCategory === ALL_SKILLS_TAB
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                }`}
              >
                {category.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
            selectedCategory === ALL_SKILLS_TAB ? 'xl:grid-cols-4' : ''
          }`}
        >
          {visibleCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="rounded-xl bg-card border border-border p-6"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{category.subtitle}</p>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {category.skills.length} tools
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                      skill.core
                        ? 'bg-primary/10 border-primary/30 text-foreground font-medium'
                        : 'bg-surface border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {skill.core && (
                      <span
                        aria-label="Core production skill"
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                      />
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-5 text-xs font-mono text-muted-foreground flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          Highlighted pills indicate primary daily production stack.
        </p>
      </div>
    </section>
  );
};

export default SkillsSection;
