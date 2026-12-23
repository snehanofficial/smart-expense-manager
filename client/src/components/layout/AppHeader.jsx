import { useLocation } from 'react-router-dom';
import { FLAT_NAVIGATION_ITEMS } from './navigation-config';
import { MobileNavigationDrawer } from './MobileNavigation';
import { UserMenu } from './UserMenu';

export function AppHeader() {
  const { pathname } = useLocation();
  const activeItem = FLAT_NAVIGATION_ITEMS.find((item) => pathname.startsWith(item.to));

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border-subtle bg-background px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <MobileNavigationDrawer />
        <div className="flex min-w-0 items-center gap-2">
          <span className="text-sm font-semibold text-on-surface md:hidden">Ledgerline</span>
          {activeItem ? (
            <span className="hidden truncate text-sm font-medium text-on-surface-secondary md:inline">
              {activeItem.label}
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <UserMenu />
      </div>
    </header>
  );
}
