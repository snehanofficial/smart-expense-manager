import { RotateCcw } from 'lucide-react';
import { DatePicker } from '@/components/common/DatePicker';
import { SearchInput } from '@/components/common/SearchInput';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { dateOnlyToLocalDate, dateToDateOnly } from './transaction-utils';

const ALL_CATEGORIES = '__all__';

const SORT_OPTIONS = [
  { value: 'date:desc', label: 'Newest first' },
  { value: 'date:asc', label: 'Oldest first' },
  { value: 'amount:desc', label: 'Highest amount' },
  { value: 'amount:asc', label: 'Lowest amount' },
];

export function TransactionFiltersBar({
  kind = 'expense',
  search,
  onSearchChange,
  categoryId,
  onCategoryChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  sortBy,
  sortOrder,
  onSortChange,
  categories = [],
  isCategoriesLoading = false,
  hasActiveFilters = false,
  onResetFilters,
}) {
  const categoryLabel = kind === 'income' ? 'source' : 'category';
  const currentSort = `${sortBy}:${sortOrder}`;

  return (
    <search
      aria-label={`Filter ${kind} transactions`}
      className="rounded-lg border border-border-subtle bg-surface-raised p-4"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(220px,1.5fr)_minmax(170px,1fr)_minmax(150px,0.9fr)_minmax(150px,0.9fr)_minmax(160px,0.9fr)]">
        <SearchInput
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          onClear={() => onSearchChange('')}
          placeholder={`Search ${kind} description…`}
          aria-label={`Search ${kind} description`}
          enterKeyHint="search"
        />

        <Select
          value={categoryId || ALL_CATEGORIES}
          onValueChange={(value) => onCategoryChange(value === ALL_CATEGORIES ? '' : value)}
          disabled={isCategoriesLoading}
        >
          <SelectTrigger aria-label={`Filter by ${categoryLabel}`} className="h-11">
            <SelectValue placeholder={`All ${categoryLabel}s`} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value={ALL_CATEGORIES}>
                {kind === 'income' ? 'All sources' : 'All categories'}
              </SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <DatePicker
          value={dateOnlyToLocalDate(fromDate)}
          onChange={(date) => onFromDateChange(dateToDateOnly(date))}
          placeholder="From date"
          ariaLabel="From date"
        />

        <DatePicker
          value={dateOnlyToLocalDate(toDate)}
          onChange={(date) => onToDateChange(dateToDateOnly(date))}
          placeholder="To date"
          ariaLabel="To date"
        />

        <Select
          value={currentSort}
          onValueChange={(value) => {
            const [nextSortBy, nextSortOrder] = value.split(':');
            onSortChange(nextSortBy, nextSortOrder);
          }}
        >
          <SelectTrigger aria-label="Sort transactions" className="h-11">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters ? (
        <div className="mt-3 flex items-center justify-end border-t border-border-subtle pt-3">
          <Button type="button" variant="ghost" size="sm" onClick={onResetFilters}>
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Clear filters
          </Button>
        </div>
      ) : null}
    </search>
  );
}
