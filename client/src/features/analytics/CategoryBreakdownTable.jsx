import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatCurrency } from './analytics.formatters';

export function CategoryBreakdownTable({ categories, totalExpense, currency }) {
  const totalTransactions = categories.reduce((sum, item) => sum + item.transactionCount, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Category Breakdown</CardTitle>
        <CardDescription>
          Accessible tabular summary reconciling all category totals with period expenses.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table containerLabel="Category breakdown table">
          <TableCaption className="sr-only">
            Category breakdown reconciling transactions, share percentages, and totals
          </TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead scope="col">Category</TableHead>
              <TableHead scope="col" className="text-right">
                Transactions
              </TableHead>
              <TableHead scope="col" className="text-right">
                Share
              </TableHead>
              <TableHead scope="col" className="text-right">
                Total
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.categoryId} className="border-border-subtle">
                <TableCell className="font-medium text-on-surface">
                  {category.categoryName}
                </TableCell>
                <TableCell className="tabular-nums text-right text-on-surface-secondary">
                  {category.transactionCount}
                </TableCell>
                <TableCell className="tabular-nums text-right text-on-surface-secondary">
                  {category.percentage}%
                </TableCell>
                <TableCell className="tabular-nums text-right font-medium text-on-surface">
                  {formatCurrency(category.total, currency)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter className="border-border-subtle bg-surface-sunken">
            <TableRow className="hover:bg-transparent">
              <TableCell className="font-semibold text-on-surface">Total</TableCell>
              <TableCell className="tabular-nums text-right font-semibold text-on-surface">
                {totalTransactions}
              </TableCell>
              <TableCell className="tabular-nums text-right font-semibold text-on-surface">
                100.00%
              </TableCell>
              <TableCell className="tabular-nums text-right font-semibold text-primary">
                {formatCurrency(totalExpense, currency)}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </CardContent>
    </Card>
  );
}
