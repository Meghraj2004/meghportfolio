import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

const HEADER_ANIMATION_DURATION_SEC = 0.4;

const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: HEADER_ANIMATION_DURATION_SEC }}
      className={`max-w-2xl mb-12 ${alignmentClass}`}
    >
      <div
        className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary mb-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-muted-foreground">{index}</span>
        <span aria-hidden="true" className="text-border">/</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
