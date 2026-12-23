import {
  ArrowDownLeft,
  BookOpen,
  Briefcase,
  Bus,
  CircleDot,
  Gift,
  GraduationCap,
  HeartPulse,
  Laptop,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wallet,
} from 'lucide-react';

import {
  CURRENCY_SYMBOLS,
  dateOnlyToLocalDate,
  dateToDateOnly,
  formatDateOnly,
  formatMoneyString,
  getTodayDateOnly,
} from '@/lib/format';

export {
  CURRENCY_SYMBOLS,
  dateOnlyToLocalDate,
  dateToDateOnly,
  formatDateOnly,
  formatMoneyString,
  getTodayDateOnly,
};

const CATEGORY_ICON_MAP = {
  food: Utensils,
  transportation: Bus,
  entertainment: Sparkles,
  shopping: ShoppingBag,
  academic: BookOpen,
  healthcare: HeartPulse,
  'personal care': Sparkles,
  miscellaneous: CircleDot,
  allowance: Wallet,
  'part-time employment': Briefcase,
  freelancing: Laptop,
  scholarship: GraduationCap,
  'internship stipend': Briefcase,
  gift: Gift,
  other: ArrowDownLeft,
};

export function getCategoryIcon(categoryName) {
  if (!categoryName) return CircleDot;
  return CATEGORY_ICON_MAP[categoryName.trim().toLowerCase()] ?? CircleDot;
}

/**
 * Strips empty string / undefined query params so Axios sends clean query strings.
 */
export function buildCleanParams(params = {}) {
  const cleaned = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      cleaned[key] = value;
    }
  }
  return cleaned;
}
