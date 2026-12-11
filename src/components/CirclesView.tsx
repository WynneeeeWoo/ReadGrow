import { useState } from 'react';
import { CircleCategory, CirclePost, PostingPermission } from '../types/app';
import { SafeImage } from './SafeImage';

interface CirclesViewProps {
  posts: CirclePost[];
  postingPermission: PostingPermission;
  onToggleCheer: (postId: string) => void;
  onToggleWant: (postId: string) => void;
  onOpenShareModal: () => void;
}

const CIRCLE_TABS: { id: CircleCategory; label: string }[] = [
  { id: 'class', label: 'Class 3B 班' },
  { id: 'grade', label: 'Grade 3 年级' },
  { id: 'interest', label: 'Sci-Fi 兴趣' },
];

export function CirclesView({
  posts,
  postingPermission,
  onToggleCheer,
  onToggleWant,
  onOpenShareModal,
}: CirclesViewProps) {
  const [selectedCircle, setSelectedCircle] = useState<CircleCategory>('class');

  const visiblePosts = posts.filter((post) => post.circles.includes(selectedCircle));

  return (
    <main className="px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-xl">
      {/* Title + School Safety Pill */}
      <section aria-label="Circles header" className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h1 className="font-display text-display-lg-mobile text-light-on-surface">
            My Circles
          </h1>
          <span className="font-body text-body-sm text-light-on-surface-variant shrink-0">
            我的阅读圈子
          </span>
        </div>

        <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface">
          <span
            className="material-symbols-outlined text-body-sm"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            verified_user
          </span>
          <span className="font-label text-label-sm">
            School Moderated · 学校审核保护
          </span>
        </div>
      </section>

      {/* Circle Switcher Tabs */}
      <section aria-label="Circle switcher" className="flex flex-col gap-gutter-md">
        <div
          role="tablist"
          aria-label="Reading circles"
          className="grid grid-cols-3 p-1 rounded-full bg-light-surface-container-high border-2 border-light-on-surface gap-1"
        >
          {CIRCLE_TABS.map((tab) => {
            const isSelected = selectedCircle === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`circle-${tab.id}`}
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCircle(tab.id)}
                className={`py-1.5 px-2 min-h-[38px] rounded-full transition-colors duration-100 whitespace-nowrap focus-visible:outline-none ${
                  isSelected
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="font-label text-label-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Share Pet Snap Card CTA */}
        <button
          type="button"
          onClick={onOpenShareModal}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            photo_camera
          </span>
          <span className="font-label text-label-lg whitespace-nowrap">
            {postingPermission === 'Read Only 仅浏览'
              ? 'View Reading Card 预览阅读卡'
              : 'Share Reading Card 分享阅读卡'}
          </span>
        </button>
      </section>

      {/* Classmates Reading Wall */}
      <section
        aria-label="Classmates reading wall"
        id="circle-feed"
        className="flex flex-col gap-gutter-lg"
      >
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            className="rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <SafeImage
                  src={post.avatarUrl}
                  alt={`${post.authorName}'s ${post.petName} avatar`}
                  className="w-11 h-11 rounded-full object-cover border-2 border-light-on-surface shrink-0"
                  fallbackIcon="pets"
                />
                <div className="min-w-0 flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface truncate">
                    {post.authorName} · {post.petName}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {post.classLabel} · {post.timeAgo}
                  </span>
                </div>
              </div>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full border-2 border-light-on-surface shrink-0 ${
                  post.badgeVariant === 'berry'
                    ? 'bg-berry-container text-on-berry-container'
                    : 'bg-light-tertiary-container text-light-on-tertiary-container'
                }`}
              >
                <span className="font-label text-label-sm">{post.badgeText}</span>
              </span>
            </header>

            {/* Shared Book Recommendation Card */}
            <div
              className={`rounded-lg border-2 border-light-on-surface p-gutter-md flex items-center gap-gutter-md ${
                post.badgeVariant === 'berry' ? 'bg-sky-soft' : 'bg-light-surface-container-low'
              }`}
            >
              <SafeImage
                src={post.bookCoverUrl}
                alt={`${post.bookTitle} cover`}
                className="w-14 h-20 object-cover rounded-sm border-2 border-light-on-surface shrink-0"
                fallbackLabel={post.bookTitle}
              />
              <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface text-balance">
                  {post.bookTitle}
                </span>
                <p className="font-body text-body-sm text-light-on-surface text-pretty">
                  {post.quote}
                </p>
              </div>
            </div>

            <footer className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => onToggleCheer(post.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[40px] rounded-full border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  post.cheered
                    ? 'bg-berry-container text-on-berry-container'
                    : 'bg-sunny-container text-on-sunny-container'
                }`}
              >
                <span
                  className="material-symbols-outlined text-body-md"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  favorite
                </span>
                <span className="font-label text-label-sm tabular-nums whitespace-nowrap">
                  {post.cheered ? `Cheered 已加油 (${post.cheerCount})` : 'Cheer 加油'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWant(post.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[40px] rounded-full border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] active:translate-y-0.5 active:shadow-none transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  post.savedToWant
                    ? 'bg-sunny-container text-on-sunny-container'
                    : 'bg-light-tertiary-container text-light-on-tertiary-container'
                }`}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {post.savedToWant ? 'bookmark_added' : 'bookmark_add'}
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">
                  {post.savedToWant ? 'Saved 已想读' : '+ Want 想读'}
                </span>
              </button>
            </footer>
          </article>
        ))}
      </section>
    </main>
  );
}
