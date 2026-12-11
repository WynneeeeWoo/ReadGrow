import { useState } from 'react';
import { BookItem } from '../types/app';
import { SafeImage } from './SafeImage';

interface ReadingSpaceViewProps {
  weeklyMinutes: number;
  booksReadCount: number;
  books: BookItem[];
  onOpenLogModal: (bookId?: string) => void;
  onStartReadingBook: (bookId: string) => void;
}

type ShelfFilter = 'all' | 'reading' | 'finished';

export function ReadingSpaceView({
  weeklyMinutes,
  booksReadCount,
  books,
  onOpenLogModal,
  onStartReadingBook,
}: ReadingSpaceViewProps) {
  const [filter, setFilter] = useState<ShelfFilter>('all');

  const visibleBooks = books.filter((book) => {
    if (filter === 'all') return true;
    return book.status === filter;
  });

  return (
    <main className="px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-xl">
      {/* Page Title & Reading Footprint Summary */}
      <section aria-label="Reading footprint summary" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h1 className="font-display text-display-lg-mobile text-light-on-surface">
            My Reading Space
          </h1>
          <span className="font-body text-body-sm text-light-on-surface-variant shrink-0">
            我的阅读空间
          </span>
        </div>

        <div className="grid grid-cols-2 gap-gutter-md items-stretch">
          <article className="h-full rounded-xl bg-berry-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] p-gutter-md flex flex-col justify-between gap-gutter-xs">
            <div className="flex items-center gap-gutter-xs text-on-berry-container">
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                schedule
              </span>
              <span className="font-label text-label-sm">This Week 本周</span>
            </div>
            <p className="font-mono text-mono-md text-on-berry-container tabular-nums">
              {weeklyMinutes} MIN
            </p>
          </article>

          <article className="h-full rounded-xl bg-light-tertiary-container border-2 border-light-on-surface shadow-[0_3px_0_0_#1B1C18] p-gutter-md flex flex-col justify-between gap-gutter-xs">
            <div className="flex items-center gap-gutter-xs text-light-on-tertiary-container">
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                auto_stories
              </span>
              <span className="font-label text-label-sm">Books Read 已读</span>
            </div>
            <p className="font-mono text-mono-md text-light-on-tertiary-container tabular-nums">
              {booksReadCount} BOOKS
            </p>
          </article>
        </div>
      </section>

      {/* Primary Action: Log Reading & One-Line Thought */}
      <section aria-label="Log reading action">
        <button
          id="open-log-btn"
          type="button"
          onClick={() => onOpenLogModal()}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] hover:bg-light-primary-container active:translate-y-0.5 active:shadow-none transition-transform duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            edit_note
          </span>
          <span className="font-label text-label-lg whitespace-nowrap">
            Log Reading 记录阅读
          </span>
        </button>
      </section>

      {/* Bookshelf Filter Tabs & Book Cards */}
      <section aria-label="Personal bookshelf" className="flex flex-col gap-gutter-md">
        <div
          role="tablist"
          aria-label="Bookshelf filters"
          className="grid grid-cols-3 p-1 rounded-full bg-light-surface-container-high border-2 border-light-on-surface gap-1"
        >
          <button
            role="tab"
            id="shelf-all"
            type="button"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`py-1.5 px-2 min-h-[38px] rounded-full transition-colors duration-100 whitespace-nowrap focus-visible:outline-none ${
              filter === 'all'
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <span className="font-label text-label-sm">All 全部 ({books.length})</span>
          </button>

          <button
            role="tab"
            id="shelf-reading"
            type="button"
            aria-selected={filter === 'reading'}
            onClick={() => setFilter('reading')}
            className={`py-1.5 px-2 min-h-[38px] rounded-full transition-colors duration-100 whitespace-nowrap focus-visible:outline-none ${
              filter === 'reading'
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <span className="font-label text-label-sm">Reading 在读</span>
          </button>

          <button
            role="tab"
            id="shelf-finished"
            type="button"
            aria-selected={filter === 'finished'}
            onClick={() => setFilter('finished')}
            className={`py-1.5 px-2 min-h-[38px] rounded-full transition-colors duration-100 whitespace-nowrap focus-visible:outline-none ${
              filter === 'finished'
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <span className="font-label text-label-sm">Done 已读</span>
          </button>
        </div>

        {/* Book List */}
        <div id="bookshelf-list" className="flex flex-col gap-gutter-md">
          {visibleBooks.length === 0 ? (
            <div className="rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface p-gutter-lg text-center">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                No books in this shelf yet. Try logging a book!
              </p>
            </div>
          ) : (
            visibleBooks.map((book) => {
              if (book.status === 'want') {
                return (
                  <article
                    key={book.id}
                    className="rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex items-center gap-gutter-md"
                  >
                    <SafeImage
                      src={book.coverUrl}
                      alt={`${book.title} cover`}
                      className="w-16 h-22 object-cover rounded-sm border-2 border-light-on-surface shrink-0"
                      fallbackLabel={book.title}
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                      <span className="self-start inline-flex items-center px-2.5 py-0.5 rounded-full bg-sunny-container text-on-sunny-container border-2 border-light-on-surface">
                        <span className="font-label text-label-sm">Want to Read 想读</span>
                      </span>
                      <h2 className="font-title text-title-md text-light-on-surface text-balance">
                        {book.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {book.titleZh}
                        {book.recommendedBy ? ` · ${book.recommendedBy}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onStartReadingBook(book.id)}
                      aria-label={`Start reading ${book.title}`}
                      className="w-11 h-11 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface shadow-[0_2px_0_0_#1B1C18] flex items-center justify-center shrink-0 active:translate-y-0.5 active:shadow-none transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        play_arrow
                      </span>
                    </button>
                  </article>
                );
              }

              const isReading = book.status === 'reading';

              return (
                <article
                  key={book.id}
                  onClick={() => onOpenLogModal(book.id)}
                  className="cursor-pointer rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18] p-gutter-lg flex flex-col gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-100"
                >
                  <div className="flex items-start gap-gutter-md">
                    <SafeImage
                      src={book.coverUrl}
                      alt={`${book.title} cover`}
                      className="w-16 h-22 object-cover rounded-sm border-2 border-light-on-surface shrink-0"
                      fallbackLabel={book.title}
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full border-2 border-light-on-surface ${
                            isReading
                              ? 'bg-berry-container text-on-berry-container'
                              : 'bg-light-tertiary-container text-light-on-tertiary-container'
                          }`}
                        >
                          <span className="font-label text-label-sm">
                            {isReading ? 'Reading 在读' : 'Finished 已读完'}
                          </span>
                        </span>
                        <span
                          className={`font-mono text-mono-sm tabular-nums ${
                            isReading ? 'text-light-primary' : 'text-light-tertiary'
                          }`}
                        >
                          {book.progress}%
                        </span>
                      </div>
                      <h2 className="font-title text-title-md text-light-on-surface text-balance">
                        {book.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {book.titleZh}
                        {isReading && book.todayMinutes
                          ? ` · ${book.todayMinutes} min today`
                          : ''}
                        {!isReading && book.xpReward
                          ? ` · Unlocked +${book.xpReward} Science XP`
                          : ''}
                      </p>
                    </div>
                  </div>

                  {isReading && (
                    <div className="w-full h-2.5 rounded-full bg-light-surface-container-high border-2 border-light-on-surface overflow-hidden">
                      <div
                        className="h-full bg-light-primary-container transition-all duration-300"
                        style={{ width: `${book.progress}%` }}
                      />
                    </div>
                  )}

                  {book.quote && (
                    <div
                      className={`rounded-lg border-2 border-light-outline-variant px-gutter-md py-gutter-sm flex items-start gap-gutter-sm ${
                        isReading ? 'bg-sky-soft' : 'bg-light-surface-container-low'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-body-md shrink-0 mt-0.5 ${
                          isReading ? 'text-light-primary' : 'text-light-tertiary'
                        }`}
                        aria-hidden="true"
                      >
                        format_quote
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface text-pretty">
                        {book.quote}
                      </p>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}
