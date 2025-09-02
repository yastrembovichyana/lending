import Button from '@/components/Button';

export default function Header() {
  return (
    <header className="border-b border-white/10 bg-[var(--bg)]/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              aria-hidden
              className="h-8 w-8 grid place-items-center rounded-md bg-[var(--panel)] text-[var(--accent-cyan)] font-black"
            >
              &gt;
            </div>
            <div className="leading-tight">
              <div className="font-semibold">whereismain</div>
              <div className="text-xs text-[var(--muted)]">Здесь живут мои боты и проекты</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button href="https://t.me/Where_is_main" target="_blank" rel="noopener" variant="ghost">
              Телеграм-канал
            </Button>
            <Button href="https://t.me/YanaGos" target="_blank" rel="noopener" variant="primary">
              Связаться с разработчиком
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
