import { Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { OfflineStatusControl } from '@/offline/OfflineStatusControl';
import { FLAT_NAVIGATION_ITEMS } from './navigation-config';
import { MobileNavigationDrawer } from './MobileNavigation';
import { UserMenu } from './UserMenu';

export function AppHeader() {
  const { pathname } = useLocation();
  const activeItem = FLAT_NAVIGATION_ITEMS.find((item) => pathname.startsWith(item.to));
  const isNotificationsActive = pathname.startsWith('/notifications');

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border-subtle bg-background px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <MobileNavigationDrawer />
        <div className="flex min-w-0 items-center gap-2">
          <span className="type-headline-sm text-on-surface md:hidden">Ledgerline</span>
          {activeItem ? (
            <span className="hidden truncate type-label-lg text-on-surface-secondary md:inline">
              {activeItem.label}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <OfflineStatusControl />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              asChild
              variant={isNotificationsActive ? 'secondary' : 'ghost'}
              size="icon"
              className={
                isNotificationsActive
                  ? 'border-primary bg-surface-selected text-primary'
                  : 'border border-border-subtle bg-surface text-on-surface-secondary hover:border-border-default hover:text-on-surface'
              }
            >
              <Link
                to="/notifications"
                aria-label="Notifications"
                aria-current={isNotificationsActive ? 'page' : undefined}
              >
                <Bell aria-hidden="true" />
              </Link>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Notifications</TooltipContent>
        </Tooltip>
        <UserMenu />
      </div>
    </header>
  );
}
