'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Transaction, MaintenanceCategory } from '@/lib/types';
import { getTransactions, getMaintenanceCategories } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  PlusCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  Search,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export default function LedgerPage() {
  const t = useTranslations('Ledger.page');
  const tCommon = useTranslations('Common');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<MaintenanceCategory[]>([]);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<
    Transaction | undefined
  >(undefined);
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  // State for filters
  const [activeTab, setActiveTab] = useState('income');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  useEffect(() => {
    getTransactions().then(setTransactions);
    getMaintenanceCategories().then(setCategories);
  }, []);

  const filteredTransactions = useMemo(() => {
    const typeToFilter = activeTab === 'income' ? 'Income' : 'Expense';

    return transactions
      .filter((t) => t.type === typeToFilter)
      .filter((t) =>
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter((t) =>
        categoryFilter === 'all' ? true : t.category === categoryFilter
      )
      .filter((t) => {
        if (!dateRange?.from) return true;
        const transactionDate = new Date(t.date);
        transactionDate.setHours(0, 0, 0, 0); // Normalize time part
        const from = new Date(dateRange.from);
        from.setHours(0, 0, 0, 0); // Normalize time part
        if (!dateRange.to) {
          return transactionDate.getTime() === from.getTime();
        }
        const to = new Date(dateRange.to);
        to.setHours(0, 0, 0, 0); // Normalize time part
        return transactionDate >= from && transactionDate <= to;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, activeTab, searchTerm, categoryFilter, dateRange]);

  const handleDelete = (transaction: Transaction) => {
    setTransactionToDelete(transaction);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (transactionToDelete) {
      setTransactions(
        transactions.filter((t) => t.id !== transactionToDelete.id)
      );
      toast({
        title: 'Success',
        description: `Transaction "${transactionToDelete.description}" has been deleted.`,
        variant: 'success',
      });
    }
    setIsDeleteDialogOpen(false);
    setTransactionToDelete(undefined);
  };

  const renderTable = (
    data: Transaction[],
    title: string,
    description: string
  ) => (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('table_header_description')}</TableHead>
              <TableHead>{t('table_header_category')}</TableHead>
              <TableHead>{t('table_header_date')}</TableHead>
              <TableHead>{t('table_header_amount')}</TableHead>
              <TableHead className="text-right">{t('table_header_actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.description}</TableCell>
                <TableCell>
                  <Badge
                    variant={item.type === 'Income' ? 'outline' : 'secondary'}
                  >
                    {item.category}
                  </Badge>
                </TableCell>
                <TableCell>{format(new Date(item.date), 'PPP')}</TableCell>
                <TableCell className="font-medium">
                  ${item.amount.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">{tCommon('open_menu')}</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/${locale}/ledger/${item.id}/edit`}>
                          <Edit className="mr-2 h-4 w-4" />
                          <span>{tCommon('edit')}</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(item)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>{tCommon('delete')}</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderFilters = () => (
    <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
      <div className="relative flex-1 w-full md:w-auto">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder={t('search_placeholder')}
          className="w-full rounded-lg bg-background pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <Select value={categoryFilter} onValueChange={setCategoryFilter}>
        <SelectTrigger className="w-full md:w-[180px]">
          <SelectValue placeholder={t('filter_category_placeholder')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t('all_categories')}</SelectItem>
          {categories
            .filter(
              (cat) => cat.type.toLowerCase() === activeTab.toLowerCase()
            )
            .map((cat) => (
              <SelectItem key={cat.id} value={cat.name}>
                {cat.name}
              </SelectItem>
            ))}
        </SelectContent>
      </Select>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={'outline'}
            className={cn(
              'w-full md:w-[300px] justify-start text-left font-normal',
              !dateRange && 'text-muted-foreground'
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {dateRange?.from ? (
              dateRange.to ? (
                <>
                  {format(dateRange.from, 'LLL dd, y')} -{' '}
                  {format(dateRange.to, 'LLL dd, y')}
                </>
              ) : (
                format(dateRange.from, 'LLL dd, y')
              )
            ) : (
              <span>{t('pick_date_range')}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange?.from}
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
            />
            <div className="p-2 border-t">
                <Button variant="outline" className="w-full" onClick={() => setDateRange(undefined)}>{t('clear')}</Button>
            </div>
        </PopoverContent>
      </Popover>
    </div>
  );

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <div className="flex items-center">
          <TabsList>
            <TabsTrigger value="income">{t('tab_income')}</TabsTrigger>
            <TabsTrigger value="expense">{t('tab_expense')}</TabsTrigger>
          </TabsList>
          <div className="ml-auto flex items-center gap-2">
            <Button asChild>
              <Link href={`/${locale}/ledger/new`}>
                <PlusCircle className="mr-2 h-4 w-4" />
                {t('add_transaction')}
              </Link>
            </Button>
          </div>
        </div>
        <TabsContent value="income" className="space-y-4">
          {renderFilters()}
          {renderTable(
            filteredTransactions,
            t('income_title'),
            t('income_description')
          )}
        </TabsContent>
        <TabsContent value="expense" className="space-y-4">
          {renderFilters()}
          {renderTable(
            filteredTransactions,
            t('expense_title'),
            t('expense_description')
          )}
        </TabsContent>
      </Tabs>
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('delete_dialog_title')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('delete_dialog_description', {description: transactionToDelete?.description ?? ''})}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{tCommon('cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              {tCommon('continue')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
