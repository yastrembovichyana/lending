'use client';

import { cn } from '@/lib/cn';
import { motion } from 'framer-motion';

export default function Button({
  children,
  href,
  disabled,
  variant = 'primary',
  className,
  target,
  rel,
  ariaLabel,
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  disabled?: boolean;
  variant?: 'primary' | 'ghost';
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  onClick?: () => void;
}) {
  const base = 'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]';
  const primary = 'bg-[var(--accent-orange)] text-black shadow-md hover:brightness-110 hover:shadow-[0_0_24px_rgba(255,159,67,0.35)] disabled:opacity-50';
  const ghost = 'bg-transparent border border-white/15 text-[var(--text)] hover:border-white/40 hover:bg-white/5 hover:shadow-[0_0_20px_rgba(255,255,255,0.12)] disabled:opacity-50';

  const classNames = cn(base, variant === 'primary' ? primary : ghost, className);

  const commonProps = {
    className: classNames,
    'aria-disabled': disabled ? true : undefined,
    tabIndex: disabled ? -1 : undefined,
    role: 'link' as const,
    target,
    rel,
    'aria-label': ariaLabel,
  };

  return (
    <motion.a
      href={disabled ? undefined : href}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      {...commonProps}
    >
      {children}
    </motion.a>
  );
}
