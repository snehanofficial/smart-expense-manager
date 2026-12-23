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
      <SheetContent side="left" className="p-0">
        <SheetHeader className="border-b border-border-subtle px-5 py-4">
          <SheetTitle className="flex items-center gap-2.5 text-base font-semibold">
            <span
              className="flex size-7 items-center justify-center rounded-sm bg-primary text-xs font-semibold text-on-primary"
              aria-hidden="true"
            >
              L
            </span>
            Ledgerline
          </SheetTitle>
        </SheetHeader>
        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5"
        >
          {NAVIGATION_GROUPS.map((group) => (
            <div key={group.id} className="space-y-1">
              <p className="px-3 pb-1 text-[11px] font-medium text-on-surface-muted">
                {group.label}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          cn(
                            'flex min-h-11 items-center gap-2.5 rounded-sm border border-transparent px-3 text-sm transition-colors',
                            isActive
                              ? 'border-primary bg-surface-selected font-medium text-on-surface'
                              : 'text-on-surface-secondary hover:bg-surface-hover hover:text-on-surface'
                          )
                        }
                      >
                        <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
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
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border-subtle bg-surface md:hidden"
    >
      {MOBILE_BOTTOM_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium transition-colors',
                isActive ? 'text-on-surface' : 'text-on-surface-muted hover:text-on-surface'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn('size-5', isActive ? 'text-primary' : 'text-on-surface-muted')}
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
