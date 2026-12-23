import {
  BarChart3,
  Bell,
  Compass,
  LayoutDashboard,
  Lightbulb,
  PiggyBank,
  ReceiptText,
  Settings,
  Target,
  Wallet,
} from 'lucide-react';

export const NAVIGATION_GROUPS = [
  {
    id: 'overview',
    label: 'Overview',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, mobilePrimary: true },
      { to: '/expenses', label: 'Expenses', icon: ReceiptText, mobilePrimary: true },
      { to: '/income', label: 'Income', icon: Wallet, mobilePrimary: true },
    ],
  },
  {
    id: 'planning',
    label: 'Planning',
    items: [
      { to: '/budgets', label: 'Budgets', icon: PiggyBank, mobilePrimary: true },
      { to: '/outlook', label: 'Outlook', icon: Compass, mobilePrimary: false },
      { to: '/savings-goals', label: 'Savings Goals', icon: Target, mobilePrimary: false },
      { to: '/opportunities', label: 'Opportunities', icon: Lightbulb, mobilePrimary: false },
      { to: '/analytics', label: 'Analytics', icon: BarChart3, mobilePrimary: true },
      { to: '/notifications', label: 'Notifications', icon: Bell, mobilePrimary: false },
    ],
  },
  {
    id: 'account',
    label: 'Account',
    items: [{ to: '/settings', label: 'Settings', icon: Settings, mobilePrimary: false }],
  },
];

export const FLAT_NAVIGATION_ITEMS = NAVIGATION_GROUPS.flatMap((group) => group.items);
export const MOBILE_BOTTOM_ITEMS = FLAT_NAVIGATION_ITEMS.filter((item) => item.mobilePrimary).slice(
  0,
  5
);
