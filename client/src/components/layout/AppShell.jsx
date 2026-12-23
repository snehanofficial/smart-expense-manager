import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PwaUpdatePrompt } from '@/offline/PwaUpdatePrompt';
import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';
import { MobileBottomNavigation } from './MobileNavigation';
import { FLAT_NAVIGATION_ITEMS } from './navigation-config';

export function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    const activeItem = FLAT_NAVIGATION_ITEMS.find((item) => pathname.startsWith(item.to));
    document.title = activeItem
      ? `${activeItem.label} | Ledgerline`
      : 'Ledgerline | Smart Personal Expense Manager';
  }, [pathname]);

  return (
    <div className="flex min-h-dvh w-full bg-background text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:type-label-lg focus:text-on-primary focus:outline-2 focus:outline-offset-2 focus:outline-border-focus"
      >
        Skip to main content
      </a>
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 pb-[calc(5rem+env(safe-area-inset-bottom))] focus:outline-none md:pb-8"
        >
          <Outlet />
        </main>
      </div>
      <MobileBottomNavigation />
      <PwaUpdatePrompt />
    </div>
  );
}
