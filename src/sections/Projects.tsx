import { ProjectsGrid } from '@/components/ProjectCard';
import { useEffect, useState } from 'react';
import { projects as allProjects } from '@/data/projects';

export default function Projects() {
  const [tag, setTag] = useState<string | null>(null);
  const [filtered, setFiltered] = useState(allProjects);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('tag');
    if (initial) setTag(initial);

    const onFilter = (e: Event) => {
      const detail = (e as CustomEvent).detail as { tag: string | null };
      setTag(detail.tag ?? null);
    };
    document.addEventListener('tag-filter', onFilter as EventListener);
    return () => document.removeEventListener('tag-filter', onFilter as EventListener);
  }, []);

  useEffect(() => {
    if (!tag) {
      setFiltered(allProjects);
    } else {
      setFiltered(allProjects.filter((p) => p.tags?.includes(tag)));
    }
  }, [tag]);

  return (
    <section aria-label="Проекты" className="mx-auto max-w-7xl px-6 py-10">
      {tag ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="text-sm text-[var(--muted)]">Фильтр: #{tag}</div>
          <button
            type="button"
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm hover:bg-white/10 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
            onClick={() => {
              const params = new URLSearchParams(window.location.search);
              params.delete('tag');
              const url = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
              window.history.replaceState({}, '', url);
              setTag(null);
              document.dispatchEvent(new CustomEvent('tag-filter', { detail: { tag: null } }));
            }}
          >
            Показать все
          </button>
        </div>
      ) : null}
      <ProjectsGrid list={filtered} />
    </section>
  );
}
