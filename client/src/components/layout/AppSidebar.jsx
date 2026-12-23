import { NavLink } from 'react-router-dom';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { NAVIGATION_GROUPS } from './navigation-config';

export function AppSidebar({ className }) {
  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        'hidden shrink-0 flex-col border-r border-border-subtle bg-surface md:flex md:w-[72px] lg:w-[232px]',
        className
      )}
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-border-subtle px-4 lg:px-5">
        <div
          className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-primary text-xs font-semibold text-on-primary"
          aria-hidden="true"
        >
          L
        </div>
        <span className="hidden text-base font-semibold tracking-[-0.02em] text-on-surface lg:inline">
          Ledgerline
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5">
        {NAVIGATION_GROUPS.map((group) => (
          <div key={group.id} className="space-y-1">
            <p className="hidden px-3 pb-1 text-[11px] font-medium text-on-surface-muted lg:block">
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            cn(
                              'flex h-10 items-center justify-center gap-2.5 rounded-sm border border-transparent px-3 text-sm transition-colors duration-120 ease-out lg:justify-start',
                              isActive
                                ? 'border-primary bg-surface-selected font-medium text-on-surface'
                                : 'text-on-surface-secondary hover:bg-surface-hover hover:text-on-surface'
                            )
                          }
                        >
                          <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                          <span className="hidden lg:inline">{item.label}</span>
                        </NavLink>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="lg:hidden">
                        {item.label}
                      </TooltipContent>
                    </Tooltip>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
