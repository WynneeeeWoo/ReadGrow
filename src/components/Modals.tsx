import { useState } from 'react';
import {
  BookItem,
  CircleCategory,
  ParentControls,
  PetAccessory,
  PetState,
} from '../types/app';
import { SafeImage } from './SafeImage';

interface LogReadingModalProps {
  books: BookItem[];
  initialBookId: string;
  onClose: () => void;
  onSave: (bookId: string, minutes: number, thought: string) => void;
}

export function LogReadingModal({
  books,
  initialBookId,
  onClose,
  onSave,
}: LogReadingModalProps) {
  const activeBooks = books.filter((b) => b.status !== 'finished');
  const selectableBooks = activeBooks.length > 0 ? activeBooks : books;
  const [selectedBookId, setSelectedBookId] = useState(
    selectableBooks.some((b) => b.id === initialBookId)
      ? initialBookId
      : selectableBooks[0]?.id ?? ''
  );
  const [minutes, setMinutes] = useState<number>(15);
  const [thought, setThought] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookId) return;
    onSave(selectedBookId, minutes, thought.trim());
  };

  return (
    <div
      id="log-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-modal-title"
      className="fixed inset-0 z-40 bg-light-scrim/40 flex items-end sm:items-center justify-center p-page-margin"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2
            id="log-modal-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Log Reading 记录阅读
          </h2>
          <button
            id="close-log-modal"
            type="button"
            onClick={onClose}
            aria-label="Close Log Modal"
            className="w-9 h-9 rounded-full border-2 border-light-on-surface flex items-center justify-center hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="book-select"
            className="font-label text-label-sm text-light-on-surface-variant"
          >
            Book 正在阅读书籍
          </label>
          <select
            id="book-select"
            value={selectedBookId}
            onChange={(e) => setSelectedBookId(e.target.value)}
            className="w-full rounded-lg border-2 border-light-on-surface bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary-container"
          >
            {selectableBooks.map((book) => (
              <option key={book.id} value={book.id}>
                {book.title} ({book.progress}%)
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Reading Time 阅读时长
          </span>
          <div className="grid grid-cols-3 gap-gutter-sm">
            {[15, 20, 30].map((val) => {
              const isSelected = minutes === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setMinutes(val)}
                  className={`py-2.5 min-h-[40px] rounded-lg border-2 font-mono text-mono-sm transition-colors duration-100 ${
                    isSelected
                      ? 'bg-berry-container text-on-berry-container border-light-on-surface'
                      : 'bg-light-surface-container border-light-outline-variant text-light-on-surface'
                  }`}
                >
                  {val} MIN
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="thought-input"
            className="font-label text-label-sm text-light-on-surface-variant"
          >
            One-Line Thought 一句话感想
          </label>
          <input
            id="thought-input"
            type="text"
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="Write what surprised you today..."
            className="w-full rounded-lg border-2 border-light-on-surface bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary-container"
          />
        </div>

        <button
          id="save-log-btn"
          type="submit"
          className="w-full min-h-[48px] py-3 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] font-label text-label-lg active:translate-y-0.5 active:shadow-none transition-transform duration-100"
        >
          Save &amp; Grow Pet 保存并喂养宠物
        </button>
      </form>
    </div>
  );
}

interface DressUpModalProps {
  accessories: PetAccessory[];
  equippedId: string | null;
  onSelectAccessory: (id: string | null) => void;
  onClose: () => void;
}

export function DressUpModal({
  accessories,
  equippedId,
  onSelectAccessory,
  onClose,
}: DressUpModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dress-modal-title"
      className="fixed inset-0 z-40 bg-light-scrim/40 flex items-end sm:items-center justify-center p-page-margin"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2
            id="dress-modal-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Dress Up 宠物装扮
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Dress Up"
            className="w-9 h-9 rounded-full border-2 border-light-on-surface flex items-center justify-center hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          {accessories.map((item) => {
            const isEquipped = equippedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!item.unlocked}
                onClick={() => onSelectAccessory(isEquipped ? null : item.id)}
                className={`p-gutter-md rounded-xl border-2 text-left flex flex-col gap-1 transition-colors ${
                  !item.unlocked
                    ? 'bg-light-surface-container border-light-outline-variant opacity-60 cursor-not-allowed'
                    : isEquipped
                    ? 'bg-berry-container text-on-berry-container border-light-on-surface shadow-[0_2px_0_0_#1B1C18]'
                    : 'bg-sky-soft text-light-on-surface border-light-on-surface hover:bg-sunny-container/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-label text-label-sm">
                    {!item.unlocked ? 'Locked' : isEquipped ? 'Equipped' : 'Wear'}
                  </span>
                </div>
                <span className="font-title text-title-md">{item.nameZh}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.unlockHint}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] py-2.5 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] font-label text-label-lg"
        >
          Done 完成
        </button>
      </div>
    </div>
  );
}

interface PetSnapModalProps {
  pet: PetState;
  currentBook: BookItem;
  todayMinutes: number;
  parentControls: ParentControls;
  onSharePost: (circle: CircleCategory, quote: string) => void;
  onClose: () => void;
}

export function PetSnapModal({
  pet,
  currentBook,
  todayMinutes,
  parentControls,
  onSharePost,
  onClose,
}: PetSnapModalProps) {
  const [circle, setCircle] = useState<CircleCategory>('class');
  const [quote, setQuote] = useState(
    currentBook.quote?.replace(/^"|"$/g, '') ||
      'Exploring new pages with Astro-Sprout today! 今天和小星芽一起探索新故事！'
  );

  const isReadOnly = parentControls.postingPermission === 'Read Only 仅浏览';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="snap-modal-title"
      className="fixed inset-0 z-40 bg-light-scrim/40 flex items-end sm:items-center justify-center p-page-margin"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2
            id="snap-modal-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Pet Snap 阅读卡
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Pet Snap"
            className="w-9 h-9 rounded-full border-2 border-light-on-surface flex items-center justify-center hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Snapshot Card Preview */}
        <div className="rounded-xl bg-sky-soft border-2 border-light-on-surface p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SafeImage
                src={pet.avatarUrl}
                alt={pet.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-light-on-surface"
                fallbackIcon="pets"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  Wynne · 小星芽 LV.{pet.level}
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {todayMinutes} MIN READ TODAY
                </span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-on-surface font-label text-label-sm">
              {parentControls.virtualStickersOnly ? 'Virtual Sticker' : 'Card'}
            </span>
          </div>

          <div className="rounded-lg bg-light-surface-container-lowest border-2 border-light-on-surface p-gutter-sm flex items-center gap-gutter-sm">
            <SafeImage
              src={currentBook.coverUrl}
              alt={currentBook.title}
              className="w-11 h-16 object-cover rounded-sm border-2 border-light-on-surface shrink-0"
              fallbackLabel={currentBook.title}
            />
            <div className="min-w-0 flex-1">
              <p className="font-title text-title-md text-light-on-surface truncate">
                {currentBook.title}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {currentBook.titleZh}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="snap-quote"
            className="font-label text-label-sm text-light-on-surface-variant"
          >
            Card Message 读书卡片寄语
          </label>
          <input
            id="snap-quote"
            type="text"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            disabled={isReadOnly}
            className="w-full rounded-lg border-2 border-light-on-surface bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface disabled:opacity-60"
          />
        </div>

        <div className="flex items-center justify-between gap-2 text-body-sm text-light-on-surface-variant">
          <span>Target Circle:</span>
          <div className="inline-flex gap-1">
            {(['class', 'grade', 'interest'] as CircleCategory[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCircle(c)}
                className={`px-2.5 py-1 rounded-full border-2 font-label text-label-sm ${
                  circle === c
                    ? 'bg-berry-container text-on-berry-container border-light-on-surface'
                    : 'bg-light-surface-container border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                {c === 'class' ? 'Class 3B' : c === 'grade' ? 'Grade 3' : 'Sci-Fi'}
              </button>
            ))}
          </div>
        </div>

        {isReadOnly ? (
          <div className="rounded-lg bg-sunny-container text-on-sunny-container border-2 border-light-on-surface p-gutter-sm font-body text-body-sm">
            Parent Controls set Posting Permission to Read Only. Switch it in Settings to share to Circles.
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onSharePost(circle, quote.trim() || 'Happy reading today!')}
            className="w-full min-h-[48px] py-3 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] font-label text-label-lg active:translate-y-0.5 active:shadow-none transition-transform duration-100"
          >
            Share to Circle 分享到阅读圈子
          </button>
        )}
      </div>
    </div>
  );
}

interface QuickMenuModalProps {
  usedMinutes: number;
  limitMinutes: number;
  onResetDemo: () => void;
  onClose: () => void;
}

export function QuickMenuModal({
  usedMinutes,
  limitMinutes,
  onResetDemo,
  onClose,
}: QuickMenuModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-menu-title"
      className="fixed inset-0 z-40 bg-light-scrim/40 flex items-end sm:items-center justify-center p-page-margin"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2
            id="quick-menu-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Read &amp; Grow 小程序菜单
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Menu"
            className="w-9 h-9 rounded-full border-2 border-light-on-surface flex items-center justify-center hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="rounded-lg bg-sky-soft border-2 border-light-on-surface p-gutter-md flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-on-surface">
              Pet Play Time 今日宠物互动
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Reading logs are always unlimited
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-sunny-container text-on-sunny-container border-2 border-light-on-surface font-mono text-mono-sm tabular-nums">
            {usedMinutes} / {limitMinutes}m
          </span>
        </div>

        <button
          type="button"
          onClick={onResetDemo}
          className="w-full min-h-[44px] py-2.5 rounded-full bg-light-surface-container text-light-on-surface border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] font-label text-label-lg hover:bg-light-surface-container-high"
        >
          Reset Progress 重置演示数据
        </button>
      </div>
    </div>
  );
}
