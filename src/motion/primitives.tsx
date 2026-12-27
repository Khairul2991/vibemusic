import { AnimatePresence, motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

export const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

export const STUDIO_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export const TACTILE_SPRING = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 28,
};

interface RevealBlockProps extends HTMLMotionProps<'div'> {
  isActive: boolean;
  delay?: number;
  yOffset?: number;
  xOffset?: number;
  children: ReactNode;
}

/**
 * Choreography wrapper synced with the active 100dvh section.
 * Animates gently in on slide arrival without ever leaving content hidden on failure.
 */
export function RevealBlock({
  isActive,
  delay = 0,
  yOffset = 18,
  xOffset = 0,
  children,
  className,
  style,
  ...rest
}: RevealBlockProps) {
  return (
    <motion.div
      initial={false}
      animate={
        isActive
          ? { opacity: 1, y: 0, x: 0 }
          : { opacity: 0.35, y: yOffset, x: xOffset }
      }
      transition={{
        duration: isActive ? 0.52 : 0.24,
        delay: isActive ? delay : 0,
        ease: STUDIO_EASE,
      }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface LiveEqBarsProps {
  active: boolean;
  size?: 'sm' | 'md';
}

/**
 * Tactile 3-bar audio equalizer indicator that pulses only while active & playing,
 * pausing automatically when offscreen or under prefers-reduced-motion.
 */
export function LiveEqBars({ active, size = 'md' }: LiveEqBarsProps) {
  const heightCls = size === 'sm' ? 'h-2.5' : 'h-3.5';
  const widthCls = size === 'sm' ? 'w-[2px]' : 'w-[2.5px]';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex ${heightCls} items-end gap-[2px]`}
    >
      {[0, 1, 2].map((idx) => (
        <span
          key={idx}
          className={`eq-bar ${widthCls} h-full rounded-full ${active ? 'eq-bar-live' : 'eq-bar-paused'}`}
          style={{
            backgroundColor: active ? 'var(--accent)' : 'var(--text-muted)',
            animationDelay: `${idx * 160}ms`,
            transform: active ? undefined : `scaleY(${idx === 1 ? 0.55 : 0.32})`,
          }}
        />
      ))}
    </span>
  );
}

interface IconMorphProps {
  iconKey: string;
  children: ReactNode;
  rotate?: boolean;
}

/**
 * Crisp AnimatePresence icon morph for Play/Pause, Sun/Moon, Copy/Check, and Menu/Close.
 */
export function IconMorph({ iconKey, children, rotate = false }: IconMorphProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={iconKey}
        initial={{ opacity: 0, scale: 0.72, rotate: rotate ? -45 : 0 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.72, rotate: rotate ? 45 : 0 }}
        transition={{ duration: 0.16, ease: STUDIO_EASE }}
        className="inline-flex items-center justify-center"
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}
