import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import ProjectPreview from '@/components/ProjectPreview';
import SectionHeader from '@/components/SectionHeader';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolioData';

const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-surface/50 border-b border-border/60">
      <div className="section-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="03"
              eyebrow="Selected Work"
              title="Featured full-stack & AI projects"
              description="Production web apps, real-time voice AI platforms, and cross-platform tools built with TypeScript, React, Node.js, and Gemini."
            />
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg bg-card border border-border self-start"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="group rounded-xl bg-card border border-border overflow-hidden flex flex-col hover:border-primary/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ProjectPreview type={project.previewType} title={project.title} />
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono text-primary">{project.category}</span>
                    <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {project.tagline}
                  </p>

                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 rounded-lg bg-surface border border-border/80 p-3">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-primary mb-1">
                      Engineering Role
                    </div>
                    <p className="text-xs text-foreground/85 leading-relaxed">
                      {project.roleSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-border/70 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-secondary text-[11px] font-mono text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setActiveProject(project)}
                      className="px-2.5 h-8 text-xs font-medium text-muted-foreground hover:text-foreground"
                    >
                      <Layers className="h-3.5 w-3.5 mr-1.5" />
                      Case Study
                    </Button>

                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="h-8 text-xs" asChild>
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3.5 w-3.5 mr-1.5" />
                          Code
                        </a>
                      </Button>
                      <Button size="sm" className="h-8 text-xs" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal */}
      <Dialog
        open={activeProject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setActiveProject(null);
          }
        }}
      >
        {activeProject && (
          <DialogContent className="max-w-2xl bg-card border-border">
            <DialogHeader>
              <div className="flex items-center gap-2 text-xs font-mono text-primary mb-1">
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-muted-foreground">{activeProject.period}</span>
              </div>
              <DialogTitle className="text-2xl font-bold text-foreground">
                {activeProject.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {activeProject.tagline}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 mt-2">
              <div className="rounded-lg overflow-hidden border border-border">
                <ProjectPreview type={activeProject.previewType} title={activeProject.title} />
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                  Overview
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                  Architecture & Implementation
                </h4>
                <ul className="space-y-2">
                  {activeProject.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-foreground/85 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-secondary text-xs font-mono text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap justify-end gap-3">
                <Button variant="outline" asChild>
                  <a href={activeProject.repoUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    View Repository
                  </a>
                </Button>
                <Button asChild>
                  <a href={activeProject.demoUrl} target="_blank" rel="noopener noreferrer">
                    Open Live Demo
                    <ArrowUpRight className="h-4 w-4 ml-1.5" />
                  </a>
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
