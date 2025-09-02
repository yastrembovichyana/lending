export default function Hero() {
  return (
    <section aria-label="Hero">
      <div className="mx-auto max-w-7xl px-6 py-8 md:py-12">
        <div
          role="button"
          tabIndex={0}
          aria-label="Сбросить фильтр тегов"
          className="group cursor-pointer select-none"
          onClick={() => {
            const params = new URLSearchParams(window.location.search);
            params.delete('tag');
            const url = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
            window.history.replaceState({}, '', url);
            document.dispatchEvent(new CustomEvent('tag-filter', { detail: { tag: null } }));
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const params = new URLSearchParams(window.location.search);
              params.delete('tag');
              const url = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
              window.history.replaceState({}, '', url);
              document.dispatchEvent(new CustomEvent('tag-filter', { detail: { tag: null } }));
            }
          }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-tight group-hover:text-white">
            Где тут main()?
          </h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl text-[var(--muted)] leading-relaxed group-hover:text-[var(--text)]/90">
            Личный зоопарк сервисов: от анонимных вопросов до психо-карточек и рандомных штук для чатов.
          </p>
        </div>
      </div>
    </section>
  );
}
