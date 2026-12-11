import { useState } from 'react';
import { LibraryPick, ParentControls } from '../types/app';
import { SafeImage } from './SafeImage';

interface SettingsViewProps {
  avatarUrl: string;
  libraryPicks: LibraryPick[];
  parentControls: ParentControls;
  onTogglePinShelf: (pickId: string) => void;
  onCycleCircleVisibility: () => void;
  onCyclePostingPermission: () => void;
  onToggleVirtualStickers: () => void;
  onAdjustLimit: (delta: number) => void;
  onExitParentMode: () => void;
}

export function SettingsView({
  avatarUrl,
  libraryPicks,
  parentControls,
  onTogglePinShelf,
  onCycleCircleVisibility,
  onCyclePostingPermission,
  onToggleVirtualStickers,
  onAdjustLimit,
  onExitParentMode,
}: SettingsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const trimmed = searchQuery.trim().toLowerCase();
  const displayedPicks = trimmed
    ? libraryPicks.filter(
        (pick) =>
          pick.title.toLowerCase().includes(trimmed) ||
          pick.shelfCode.toLowerCase().includes(trimmed) ||
          pick.locationText.toLowerCase().includes(trimmed)
      )
    : libraryPicks.slice(0, 2);

  return (
    <main className="px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-xl">
      {/* Page Title */}
      <section aria-label="Profile and settings header" className="flex items-baseline justify-between gap-gutter-sm">
        <h1 className="font-display text-display-lg-mobile text-light-on-surface">
          个人信息与设置
        </h1>
        <span className="font-body text-body-sm text-light-on-surface-variant shrink-0">
          Settings
        </span>
      </section>

      {/* Student & Guardian Identity Block */}
      <section aria-label="Account profile">
        <article className="rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex items-center gap-gutter-md">
          <SafeImage
            src={avatarUrl}
            alt="Wynne's Astro-Sprout avatar"
            className="w-14 h-14 rounded-full object-cover border-2 border-light-on-surface shrink-0"
            fallbackIcon="pets"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface truncate">
                Wynne · 三年级B班
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface shrink-0">
                <span
                  className="material-symbols-outlined text-body-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <span className="font-label text-label-sm">Verified</span>
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Sunny Primary School · Guardian Linked 家长已绑定
            </p>
          </div>
        </article>
      </section>

      {/* Merged Campus Library Hub Section */}
      <section aria-label="Campus Library Hub" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-xs">
            <span
              className="material-symbols-outlined text-light-primary text-title-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              local_library
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Campus Library · 校园图书馆
            </h2>
          </div>
          <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0">
            {displayedPicks.length} PICKS
          </span>
        </div>

        <article className="rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md">
          {/* Quick Shelf Search */}
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined text-light-on-surface-variant text-title-md absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search library shelf (e.g. A-04)... 搜索书架位置"
              className="w-full pl-9 pr-3 py-2 rounded-full bg-light-surface-container-low border-2 border-light-on-surface font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary-container"
            />
          </div>

          {displayedPicks.length === 0 ? (
            <div className="rounded-lg bg-light-surface-container-low border-2 border-light-outline-variant p-gutter-md text-center">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                No matching shelf found for &ldquo;{searchQuery}&rdquo;. Try A-04, B-11, or C-02.
              </p>
            </div>
          ) : (
            displayedPicks.map((pick, idx) => (
              <div
                key={pick.id}
                className={`rounded-lg border-2 border-light-on-surface p-gutter-md flex items-center gap-gutter-md ${
                  idx === 0 ? 'bg-sky-soft' : 'bg-light-surface-container-low'
                }`}
              >
                <SafeImage
                  src={pick.coverUrl}
                  alt={`${pick.title} cover`}
                  className="w-12 h-16 object-cover rounded-sm border-2 border-light-on-surface shrink-0"
                  fallbackLabel={pick.title}
                />
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface">
                      <span className="font-mono text-mono-sm tabular-nums">
                        {pick.shelfCode}
                      </span>
                    </span>
                    <span className="font-label text-label-sm text-light-tertiary">
                      {pick.pinned ? 'Pinned 已收藏位置' : pick.statusLabel}
                    </span>
                  </div>
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {pick.title}
                  </p>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {pick.locationText}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onTogglePinShelf(pick.id)}
                  aria-label={`Pin ${pick.shelfCode}`}
                  className={`w-10 h-10 rounded-full border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] flex items-center justify-center shrink-0 active:translate-y-0.5 active:shadow-none transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    pick.pinned
                      ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                      : 'bg-light-primary-container text-light-on-primary-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    {pick.pinned ? 'check' : 'near_me'}
                  </span>
                </button>
              </div>
            ))
          )}
        </article>
      </section>

      {/* Parent Controls / Feature Switches */}
      <section aria-label="Parent controls and feature switches" className="flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-xs">
          <span
            className="material-symbols-outlined text-light-primary text-title-md"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            shield_person
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            家长管控 · Parent Controls
          </h2>
        </div>

        <article className="rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] divide-y-2 divide-light-outline-variant">
          {/* Row 1: Circle Visibility */}
          <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface">
                社群可见范围
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Circle Visibility
              </span>
            </div>
            <button
              type="button"
              onClick={onCycleCircleVisibility}
              className="inline-flex items-center px-3 py-1.5 min-h-[36px] rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="font-label text-label-sm">{parentControls.circleVisibility}</span>
            </button>
          </div>

          {/* Row 2: Posting Permission */}
          <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface">
                发布权限
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Posting Permission (Moderated)
              </span>
            </div>
            <button
              type="button"
              onClick={onCyclePostingPermission}
              className="inline-flex items-center px-3 py-1.5 min-h-[36px] rounded-full bg-berry-container text-on-berry-container border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="font-label text-label-sm">{parentControls.postingPermission}</span>
            </button>
          </div>

          {/* Row 3: Pet Snap */}
          <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface">
                Pet Snap 创作
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Virtual Stickers Only (No Photos)
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={parentControls.virtualStickersOnly}
              aria-label="Toggle virtual stickers only mode"
              onClick={onToggleVirtualStickers}
              className={`w-12 h-7 rounded-full border-2 border-light-on-surface p-0.5 flex items-center transition-colors duration-100 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                parentControls.virtualStickersOnly
                  ? 'bg-light-primary-container justify-end'
                  : 'bg-light-surface-container-high justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-light-surface-container-lowest border-2 border-light-on-surface" />
            </button>
          </div>

          {/* Row 4: Daily Entertainment Time Limit */}
          <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface">
                每日宠物娱乐时长
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Reading logs are never blocked
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onAdjustLimit(-5)}
                aria-label="Decrease limit"
                className="w-8 h-8 rounded-full bg-light-surface-container border-2 border-light-on-surface flex items-center justify-center font-mono text-mono-sm active:translate-y-0.5 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                -
              </button>
              <span
                id="limit-val"
                className="px-2.5 py-0.5 rounded-full bg-sunny-container text-on-sunny-container border-2 border-light-on-surface font-mono text-mono-sm tabular-nums"
              >
                {parentControls.dailyLimitMinutes}m
              </span>
              <button
                type="button"
                onClick={() => onAdjustLimit(5)}
                aria-label="Increase limit"
                className="w-8 h-8 rounded-full bg-light-surface-container border-2 border-light-on-surface flex items-center justify-center font-mono text-mono-sm active:translate-y-0.5 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                +
              </button>
            </div>
          </div>
        </article>
      </section>

      {/* Child Safety Baseline & Exit Parent Mode */}
      <section aria-label="Safety baseline and exit" className="flex flex-col gap-gutter-md">
        <div className="rounded-xl bg-light-tertiary-container border-2 border-light-on-surface p-gutter-md flex items-start gap-gutter-sm">
          <span
            className="material-symbols-outlined text-light-on-tertiary-container text-title-md shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            lock
          </span>
          <p className="font-body text-body-sm text-light-on-tertiary-container text-pretty">
            <strong>Child Safety Baseline:</strong> No stranger DMs, no public popularity
            rankings, no in-app purchases.
          </p>
        </div>

        <button
          type="button"
          onClick={onExitParentMode}
          className="w-full min-h-[48px] py-3 rounded-full bg-light-error-container text-light-on-error-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] font-label text-label-lg active:translate-y-0.5 active:shadow-none transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          Exit Parent Mode 退出家长管理
        </button>
      </section>
    </main>
  );
}
