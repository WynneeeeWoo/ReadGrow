interface HeaderBarProps {
  parentModeActive: boolean;
  onGoHome: () => void;
  onToggleParentMode: () => void;
  onOpenQuickMenu: () => void;
}

export function HeaderBar({
  parentModeActive,
  onGoHome,
  onToggleParentMode,
  onOpenQuickMenu,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-20 bg-light-surface border-b-2 border-light-on-surface px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
      <button
        type="button"
        onClick={onGoHome}
        className="flex items-center gap-gutter-sm text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        aria-label="Go to Pet Home"
      >
        <div className="w-9 h-9 rounded-full bg-light-primary border-2 border-light-on-surface flex items-center justify-center shadow-[0_2px_0_0_#1B1C18] shrink-0">
          <span
            className="material-symbols-outlined text-light-on-primary text-title-md"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            rocket_launch
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-headline-md text-light-on-surface leading-none whitespace-nowrap">
            Read &amp; Grow
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">
            阅读成长星球
          </span>
        </div>
      </button>

      <div className="flex items-center gap-gutter-sm shrink-0">
        <button
          id="parent-mode-btn"
          type="button"
          onClick={onToggleParentMode}
          className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-full border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            parentModeActive
              ? 'bg-light-tertiary-container text-light-on-tertiary-container'
              : 'bg-sunny-container text-on-sunny-container'
          }`}
          aria-label="Toggle Parent Mode"
          aria-pressed={parentModeActive}
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            shield_person
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">
            {parentModeActive ? 'Parent On' : 'Parent 家长'}
          </span>
        </button>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface-container-lowest border-2 border-light-on-surface shrink-0">
          <button
            type="button"
            onClick={onOpenQuickMenu}
            aria-label="Mini Program Menu"
            className="flex items-center justify-center text-light-on-surface hover:text-light-primary transition-colors focus-visible:outline-none"
          >
            <span className="material-symbols-outlined text-body-md">more_horiz</span>
          </button>
          <span className="w-px h-3.5 bg-light-outline-variant" aria-hidden="true" />
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Return to Home Stage"
            className="flex items-center justify-center text-light-on-surface hover:text-light-primary transition-colors focus-visible:outline-none"
          >
            <span className="material-symbols-outlined text-body-md">radio_button_checked</span>
          </button>
        </div>
      </div>
    </header>
  );
}
