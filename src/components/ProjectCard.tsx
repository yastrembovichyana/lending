'use client';

import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import type { Project } from '@/lib/types';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import { cn } from '@/lib/cn';
import * as Icons from 'lucide-react';
import { trackClick, trackTag } from '@/lib/analytics';
import type { SVGProps, ComponentType } from 'react';

function LucideIcon({ name, className }: { name?: string; className?: string }) {
  type IconType = ComponentType<SVGProps<SVGSVGElement>>;
  const registry = Icons as unknown as Record<string, IconType>;
  const IconComp = name ? registry[name] : undefined;
  if (!IconComp) return null;
  return <IconComp aria-hidden className={className} />;
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isWip = project.status === 'wip';

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ y: -2 }}
      className={cn(
        'rounded-xl border border-white/10 bg-[var(--panel)] p-5 shadow-soft transition-colors',
        'hover:shadow-glow hover:border-[color:var(--accent-cyan)]/40',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="text-2xl" aria-hidden>{project.emoji}</div>
        <Badge variant={isWip ? 'wip' : 'default'}>{project.type}</Badge>
      </div>

      <div className="mt-3 flex items-center gap-2">
        {project.icon ? (
          <LucideIcon name={project.icon} className="h-5 w-5 text-[var(--accent-cyan)]" />
        ) : null}
        <h3 className="text-lg font-semibold">{project.title}</h3>
      </div>
      <p className="mt-2 text-sm text-[var(--muted)]">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.primaryCta ? (
          <Button
            href={project.primaryCta.href}
            disabled={project.primaryCta.disabled}
            target={project.primaryCta.href.startsWith('http') ? '_blank' : undefined}
            rel={project.primaryCta.href.startsWith('http') ? 'noopener' : undefined}
            variant="primary"
            className=""
            ariaLabel={`Открыть ${project.title}`}
            onClick={() => trackClick('cta_primary', project.slug)}
          >
            {project.primaryCta.label}
          </Button>
        ) : null}
        {project.secondaryCta ? (
          <Button
            href={project.secondaryCta.href}
            disabled={project.secondaryCta.disabled}
            target={project.secondaryCta.href.startsWith('http') ? '_blank' : undefined}
            rel={project.secondaryCta.href.startsWith('http') ? 'noopener' : undefined}
            variant="ghost"
            ariaLabel={`Примеры ${project.title}`}
            onClick={() => trackClick('cta_secondary', project.slug)}
          >
            Примеры в канале
          </Button>
        ) : null}
      </div>

      {project.tags?.length ? (
        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="теги">
          {project.tags.map((t) => (
            <button
              key={t}
              className="text-xs text-[var(--muted)] hover:text-[var(--text)] underline-offset-2 hover:underline"
              onClick={() => {
                trackTag(t);
                const params = new URLSearchParams(window.location.search);
                params.set('tag', t);
                const url = `${window.location.pathname}?${params.toString()}`;
                window.history.replaceState({}, '', url);
                document.dispatchEvent(new CustomEvent('tag-filter', { detail: { tag: t } }));
              }}
            >
              #{t}
            </button>
          ))}
        </div>
      ) : null}
    </motion.article>
  );
}

export function ProjectsGrid({ list = projects }: { list?: Project[] }) {
  return (
    <section aria-label="Проекты" className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {list.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
