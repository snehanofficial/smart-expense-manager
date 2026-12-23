import { NavLink, useMatch } from 'react-router-dom';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { NAVIGATION_GROUPS } from './navigation-config';

function SidebarNavItem({ item }) {
  const Icon = item.icon;
  const isActive = Boolean(useMatch({ path: item.to, end: false }));

  return (
    <li>
      <Tooltip>
        <TooltipTrigger asChild>
          <NavLink
            to={item.to}
            className={cn(
              'relative flex h-10 items-center justify-center gap-2 rounded-sm border px-3 type-body-md transition-colors duration-[var(--motion-state-change-duration)] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus lg:justify-start',
              isActive
                ? 'border-primary bg-surface-selected font-medium text-on-surface'
                : 'border-transparent text-on-surface-secondary hover:bg-surface-hover hover:text-on-surface active:bg-surface-pressed'
            )}
          >
            {isActive ? (
              <span
                className="hidden h-4 w-[3px] shrink-0 rounded-full bg-primary lg:block"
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
            <span className="hidden truncate lg:inline">{item.label}</span>
          </NavLink>
        </TooltipTrigger>
        <TooltipContent side="right" className="lg:hidden">
          {item.label}
        </TooltipContent>
      </Tooltip>
    </li>
  );
}

function SidebarNavGroup({ group }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="hidden px-3 pb-1 type-label-sm text-on-surface-muted lg:block">{group.label}</p>
      <ul className="flex flex-col gap-1">
        {group.items.map((item) => (
          <SidebarNavItem key={item.to} item={item} />
        ))}
      </ul>
    </div>
  );
}

export function AppSidebar({ className }) {
  const mainGroups = NAVIGATION_GROUPS.filter((group) => group.id !== 'account');
  const accountGroup = NAVIGATION_GROUPS.find((group) => group.id === 'account');

  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-border-subtle bg-surface md:flex md:w-[72px] lg:w-[232px]',
        className
      )}
    >
      <div className="flex h-16 shrink-0 items-center justify-center gap-2.5 border-b border-border-subtle px-4 lg:justify-start lg:px-5">
        <div
          className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-primary type-label-lg text-on-primary"
          aria-hidden="true"
        >
          L
        </div>
        <span className="hidden type-headline-sm text-on-surface lg:inline">Ledgerline</span>
      </div>

      <nav aria-label="Primary" className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5">
        {mainGroups.map((group) => (
          <SidebarNavGroup key={group.id} group={group} />
        ))}
      </nav>

      {accountGroup ? (
        <div className="shrink-0 border-t border-border-subtle px-3 py-4">
          <SidebarNavGroup group={accountGroup} />
        </div>
      ) : null}
    </aside>
  );
}
