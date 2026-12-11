import { BookItem, PetAccessory, PetState } from '../types/app';
import { SafeImage } from './SafeImage';

interface PetHomeViewProps {
  pet: PetState;
  equippedAccessory: PetAccessory | null;
  todayMinutes: number;
  dailyGoalMinutes: number;
  currentBook: BookItem;
  onFeedBook: () => void;
  onOpenDressUp: () => void;
  onOpenPetSnap: () => void;
  onOpenLogModal: () => void;
  onOpenReadingSpace: () => void;
}

export function PetHomeView({
  pet,
  equippedAccessory,
  todayMinutes,
  dailyGoalMinutes,
  currentBook,
  onFeedBook,
  onOpenDressUp,
  onOpenPetSnap,
  onOpenLogModal,
  onOpenReadingSpace,
}: PetHomeViewProps) {
  const xpPercent = Math.min(100, Math.round((pet.xp / pet.maxXp) * 100));

  return (
    <main className="px-page-margin pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-xl">
      {/* Top Pet Selector + XP Bar */}
      <section aria-label="Pet status and growth" className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm flex-wrap">
            <h1 className="font-display text-display-lg-mobile text-light-on-surface">
              {pet.name}
            </h1>
            <span
              role="status"
              className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-sunny-container text-on-sunny-container border-2 border-light-on-surface"
            >
              <span className="font-mono text-mono-sm tabular-nums">LV.{pet.level}</span>
            </span>
          </div>

          <span
            role="status"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface shrink-0"
          >
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              science
            </span>
            <span className="font-label text-label-sm">{pet.category}</span>
          </span>
        </div>

        {/* XP Progress Bar */}
        <div className="rounded-lg bg-light-surface-container-lowest border-2 border-light-on-surface p-gutter-md flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Growth XP 成长值
            </span>
            <span id="xp-text" className="font-mono text-mono-sm text-light-primary tabular-nums">
              {pet.xp} / {pet.maxXp} XP
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-light-surface-container-high border-2 border-light-on-surface overflow-hidden">
            <div
              id="xp-bar"
              className="h-full bg-light-primary-container transition-all duration-300 ease-out"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Tamagotchi Handheld Stage Bezel */}
      <section aria-label="Tamagotchi pet stage">
        <article className="rounded-xl bg-sky-soft border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md">
          {/* Stage Top Strip */}
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-lowest border-2 border-light-on-surface">
              <span
                className="material-symbols-outlined text-body-sm text-light-tertiary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                eco
              </span>
              <span className="font-label text-label-sm text-light-on-surface">
                {pet.habitat}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-berry-container text-on-berry-container border-2 border-light-on-surface">
              <span
                className="material-symbols-outlined text-body-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                favorite
              </span>
              <span id="pet-mood" className="font-label text-label-sm">
                {pet.mood}
              </span>
            </span>
          </div>

          {/* Inner LCD Viewport */}
          <div className="relative rounded-lg border-2 border-light-on-surface bg-light-surface-container-lowest overflow-hidden">
            <SafeImage
              src={pet.avatarUrl}
              alt="Astro-Sprout Science Pet in Space Lab"
              className="w-full h-56 object-cover"
              fallbackIcon="pets"
              fallbackLabel="Astro-Sprout"
            />

            {equippedAccessory && (
              <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sunny-container text-on-sunny-container border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18]">
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  {equippedAccessory.icon}
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">
                  {equippedAccessory.nameZh}
                </span>
              </div>
            )}

            {/* Pet Speech Bubble */}
            <div
              id="pet-bubble"
              className="absolute bottom-3 left-3 right-3 rounded-lg bg-light-surface-container-lowest border-2 border-light-on-surface px-gutter-md py-gutter-sm flex items-center gap-gutter-sm shadow-[0_2px_0_0_#1B1C18]"
            >
              <span
                className="material-symbols-outlined text-sunny text-title-md shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <p id="pet-message" className="font-body text-body-sm text-light-on-surface text-pretty">
                {pet.message}
              </p>
            </div>
          </div>

          {/* 3 Physical-Style Tamagotchi Buttons */}
          <div className="grid grid-cols-3 gap-gutter-sm">
            <button
              type="button"
              onClick={onFeedBook}
              className="flex flex-col items-center justify-center gap-1 py-2.5 px-2 min-h-[56px] rounded-lg bg-sunny-container text-on-sunny-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                menu_book
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">Feed Book</span>
            </button>

            <button
              type="button"
              onClick={onOpenDressUp}
              className="flex flex-col items-center justify-center gap-1 py-2.5 px-2 min-h-[56px] rounded-lg bg-berry-container text-on-berry-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                checkroom
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">Dress Up</span>
            </button>

            <button
              type="button"
              onClick={onOpenPetSnap}
              className="flex flex-col items-center justify-center gap-1 py-2.5 px-2 min-h-[56px] rounded-lg bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_camera
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">Pet Snap</span>
            </button>
          </div>
        </article>
      </section>

      {/* Primary Log Reading CTA */}
      <section aria-label="Primary reading action">
        <button
          type="button"
          onClick={onOpenLogModal}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] hover:bg-light-primary-container active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add_circle
          </span>
          <span className="font-label text-label-lg whitespace-nowrap">
            Log Reading Time 打卡今日阅读
          </span>
        </button>
      </section>

      {/* Today's Reading Goal + Currently Reading Card */}
      <section aria-label="Today's reading goal">
        <button
          type="button"
          onClick={onOpenReadingSpace}
          className="w-full text-left rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md hover:bg-light-surface-container-low active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <header className="w-full flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs min-w-0">
              <span
                className="material-symbols-outlined text-light-secondary text-title-md shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                bolt
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface whitespace-nowrap">
                Today&apos;s Goal
              </h2>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface shrink-0">
              <span className="font-mono text-mono-sm tabular-nums whitespace-nowrap">
                {todayMinutes} / {dailyGoalMinutes} MIN
              </span>
            </span>
          </header>

          <div className="w-full flex items-center gap-gutter-md">
            <SafeImage
              src={currentBook.coverUrl}
              alt={`${currentBook.title} cover`}
              className="w-14 h-20 object-cover rounded-sm border-2 border-light-on-surface shrink-0"
              fallbackLabel={currentBook.title}
            />
            <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                CURRENTLY READING · 正在读
              </span>
              <p className="font-title text-title-md text-light-on-surface text-balance">
                {currentBook.title}
              </p>
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {currentBook.titleZh}
                </span>
                <span className="font-mono text-mono-sm text-light-tertiary tabular-nums shrink-0">
                  {currentBook.progress}%
                </span>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </div>
        </button>
      </section>
    </main>
  );
}
