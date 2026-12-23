import { useState } from 'react';
import { Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { MOBILE_BOTTOM_ITEMS, NAVIGATION_GROUPS } from './navigation-config';

export function MobileNavigationDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="min-h-11 min-w-11 md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" closeLabel="Close navigation" className="p-0">
        <SheetHeader className="border-b border-border-subtle px-5 py-4">
          <SheetTitle className="flex items-center gap-2.5 type-headline-sm">
            <span
              className="flex size-7 items-center justify-center rounded-sm bg-primary type-label-md font-semibold text-on-primary"
              aria-hidden="true"
            >
              L
            </span>
            Ledgerline
          </SheetTitle>
        </SheetHeader>
        <nav
          aria-label="Mobile menu"
          className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5"
        >
          {NAVIGATION_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col gap-1">
              <p className="px-3 pb-1 type-label-sm text-on-surface-muted">{group.label}</p>
              <ul className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          cn(
                            'flex min-h-11 items-center gap-2 rounded-sm border px-3 type-body-md transition-colors duration-[var(--motion-state-change-duration)] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
                            isActive
                              ? 'border-primary bg-surface-selected font-medium text-on-surface'
                              : 'border-transparent text-on-surface-secondary hover:bg-surface-hover hover:text-on-surface'
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {isActive ? (
                              <span
                                className="h-4 w-[3px] shrink-0 rounded-full bg-primary"
                                aria-hidden="true"
                              />
                            ) : null}
                            <Icon
                              className={cn(
                                'size-[18px] shrink-0',
                                isActive ? 'text-primary' : 'text-on-surface-secondary'
                              )}
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function MobileBottomNavigation() {
  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border-subtle bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {MOBILE_BOTTOM_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 type-label-sm transition-colors duration-[var(--motion-state-change-duration)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border-focus',
                isActive ? 'text-on-surface' : 'text-on-surface-muted hover:text-on-surface'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn('size-6', isActive ? 'text-primary' : 'text-on-surface-muted')}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}
