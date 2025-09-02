import { cn } from '@/lib/cn';

export default function Badge({
  children,
  variant = 'default',
  className,
}: {
  children: React.ReactNode;
  variant?: 'default' | 'wip';
  className?: string;
}) {
  const base = 'inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium';
  const styles =
    variant === 'wip'
      ? 'bg-[var(--panel)] text-[var(--muted)] border border-dashed border-[var(--muted)]'
      : 'bg-[var(--panel)] text-[var(--text)] border border-[color:var(--accent-cyan)]/30';
  return <span className={cn(base, styles, className)}>{children}</span>;
}
