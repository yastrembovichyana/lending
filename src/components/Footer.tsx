export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--muted)]">
        <div>© {year} whereismain. Сделано с самоиронией и неоном.</div>
        <div className="flex items-center gap-4">
          <a href="https://t.me/YanaGos" target="_blank" rel="noopener" className="hover:text-[var(--text)] focus-visible:text-[var(--text)] hover:underline underline-offset-4 decoration-white/40">
            Связаться с разработчиком
          </a>
          <a href="https://t.me/Where_is_main" target="_blank" rel="noopener" className="hover:text-[var(--text)] focus-visible:text-[var(--text)] hover:underline underline-offset-4 decoration-white/40">
            Телеграм-канал
          </a>
        </div>
      </div>
    </footer>
  );
}
