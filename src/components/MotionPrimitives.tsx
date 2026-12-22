import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Lightweight section reveal using only compositor-friendly transform and opacity.
 * Automatically respects global MotionConfig reducedMotion="user".
 */
export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  id?: string;
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Editorial section heading using unboxed typographic kicker and Cormorant display type.
 */
export function SectionHeading({
  id,
  kicker,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isLightText = tone === 'light';
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <Reveal className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      <p
        className={`text-xs font-semibold tracking-[0.16em] uppercase ${
          isLightText ? 'text-[#DCC084]' : 'text-[#8A6525]'
        }`}
      >
        {kicker}
      </p>
      <h2
        id={id}
        className={`font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.015em] ${
          isLightText ? 'text-[#FAF7F1]' : 'text-[#163024]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-1 max-w-xl text-base leading-relaxed ${
            isLightText ? 'text-[#FAF7F1]/80' : 'text-[#434A42]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
