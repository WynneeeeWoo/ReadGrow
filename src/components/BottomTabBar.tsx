import { TabId } from '../types/app';

interface BottomTabBarProps {
  activeTab: TabId;
  hasUnreadCircles: boolean;
  onSelectTab: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'pet', label: 'Pet 宠物', icon: 'pets' },
  { id: 'books', label: 'Read 书架', icon: 'menu_book' },
  { id: 'circles', label: 'Circles 圈子', icon: 'groups' },
  { id: 'settings', label: 'Settings 设置', icon: 'settings' },
];

export function BottomTabBar({
  activeTab,
  hasUnreadCircles,
  onSelectTab,
}: BottomTabBarProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="sticky bottom-0 z-30 w-full px-page-margin pb-gutter-md pt-gutter-sm bg-light-surface"
    >
      <div
        role="tablist"
        aria-label="Mini Program tabs"
        className="grid grid-cols-4 gap-1 p-1.5 rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface shadow-[0_4px_0_0_#1B1C18]"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              type="button"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[46px] rounded-lg transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isActive
                  ? 'bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface'
                  : 'text-light-on-surface-variant hover:text-light-on-surface border-2 border-transparent'
              }`}
            >
              {tab.id === 'circles' && hasUnreadCircles && !isActive && (
                <span
                  aria-label="New class updates"
                  className="absolute top-1.5 right-4 w-2.5 h-2.5 rounded-full bg-berry border-2 border-light-on-surface"
                />
              )}
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
