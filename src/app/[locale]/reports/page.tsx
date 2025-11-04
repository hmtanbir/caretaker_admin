
'use client';

import { useState, useEffect, useRef } from 'react';
import type { DateRange } from 'react-day-picker';
import {
  startOfMonth,
  endOfMonth,
  subMonths,
  startOfWeek,
  endOfWeek,
  startOfYear,
  endOfYear,
  format,
} from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar as CalendarIcon, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  CategoricalChartData,
  MonthlyData,
  Transaction,
} from '@/lib/types';
import {
  getCategoricalChartData,
  getYearlyChartData,
  getTransactionsInRange,
} from '@/lib/data';
import { CategoryPieChart } from '@/components/reports/category-pie-chart';
import { IncomeExpenseBarChart } from '@/components/reports/income-expense-bar-chart';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { notoSansBengaliNormal } from '@/lib/fonts';

export default function ReportsPage() {
  const t = useTranslations('Reports');
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: startOfYear(new Date()),
    to: endOfYear(new Date()),
  });

  const [incomeData, setIncomeData] = useState<CategoricalChartData | null>(
    null
  );
  const [expenseData, setExpenseData] = useState<CategoricalChartData | null>(
    null
  );
  const [monthlyChartData, setMonthlyChartData] = useState<
    MonthlyData[] | null
  >(null);
  const [transactionHistory, setTransactionHistory] = useState<
    Transaction[] | null
  >(null);

  useEffect(() => {
    if (dateRange?.from && dateRange.to) {
      getCategoricalChartData(
        { from: dateRange.from, to: dateRange.to },
        'Income'
      ).then(setIncomeData);
      getCategoricalChartData(
        { from: dateRange.from, to: dateRange.to },
        'Expense'
      ).then(setExpenseData);
      getTransactionsInRange({
        from: dateRange.from,
        to: dateRange.to,
      }).then(setTransactionHistory);
      getYearlyChartData({
        from: dateRange.from,
        to: dateRange.to,
      }).then(setMonthlyChartData);
    } else {
      setIncomeData(null);
      setExpenseData(null);
      setTransactionHistory(null);
      setMonthlyChartData(null);
    }
  }, [dateRange]);

  const handleDatePresetChange = (value: string) => {
    const now = new Date();
    switch (value) {
      case 'this_week':
        setDateRange({ from: startOfWeek(now), to: endOfWeek(now) });
        break;
      case 'this_month':
        setDateRange({ from: startOfMonth(now), to: endOfMonth(now) });
        break;
      case 'last_month':
        setDateRange({
          from: startOfMonth(subMonths(now, 1)),
          to: endOfMonth(subMonths(now, 1)),
        });
        break;
      case 'this_year':
        setDateRange({ from: startOfYear(now), to: endOfYear(now) });
        break;
      default:
        break;
    }
  };

  const downloadFullReportPDF = async () => {
    const doc = new jsPDF('p', 'pt', 'a4');
    let currentY = 40;
    const leftMargin = 40;
    const rightMargin = 40;
    const tableTheme = 'striped';
    const headStyles = { fillColor: [41, 128, 185], font: 'noto_sans_bengali_normal' };
    const bodyStyles = { font: 'noto_sans_bengali_normal' };
    const footStyles = { font: 'noto_sans_bengali_normal' };

    doc.addFileToVFS('NotoSansBengali-Regular.ttf', notoSansBengaliNormal);
    doc.addFont('NotoSansBengali-Regular.ttf', 'noto_sans_bengali_normal', 'normal');
    doc.setFont('noto_sans_bengali_normal', 'normal');
    
    // Main Title
    doc.setFontSize(18);
    doc.setFont('noto_sans_bengali_normal', 'normal');
    doc.text(t('pdf.report_title'), leftMargin, currentY);
    currentY += 30;

    // Date Range
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.setFont('noto_sans_bengali_normal', 'normal');
    const fromDate = dateRange?.from ?? new Date();
    const toDate = dateRange?.to ?? new Date();
    const dateStr = `${format(fromDate, 'LLL dd, y')} - ${format(
      toDate,
      'LLL dd, y'
    )}`;
    doc.text(t('pdf.date_range', { dateStr }), leftMargin, currentY);
    currentY += 30;

    // Income by Category
    if (incomeData && incomeData.tableData.length > 0) {
      doc.setFontSize(14);
      doc.setFont('noto_sans_bengali_normal', 'normal');
      doc.text(t('page.pie_income_title'), leftMargin, currentY);
      currentY += 25;
      (doc as any).autoTable({
        startY: currentY,
        head: [
          [
            t('pie_chart.table_header_category'),
            t('pie_chart.table_header_amount'),
            t('pie_chart.table_header_percentage'),
          ],
        ],
        body: incomeData.tableData.map((d) => [
          d.category,
          `$${d.amount.toLocaleString()}`,
          d.percentage,
        ]),
        theme: tableTheme,
        headStyles,
        bodyStyles,
        margin: { left: leftMargin, right: rightMargin },
        didDrawPage: (data: any) => {
          currentY = data.cursor.y;
        },
      });
      currentY = (doc as any).lastAutoTable.finalY + 40;
    }

    // Expense by Category
    if (expenseData && expenseData.tableData.length > 0) {
      doc.setFontSize(14);
      doc.setFont('noto_sans_bengali_normal', 'normal');
      doc.text(t('page.pie_expense_title'), leftMargin, currentY);
      currentY += 25;
      (doc as any).autoTable({
        startY: currentY,
        head: [
          [
            t('pie_chart.table_header_category'),
            t('pie_chart.table_header_amount'),
            t('pie_chart.table_header_percentage'),
          ],
        ],
        body: expenseData.tableData.map((d) => [
          d.category,
          `$${d.amount.toLocaleString()}`,
          d.percentage,
        ]),
        theme: tableTheme,
        headStyles,
        bodyStyles,
        margin: { left: leftMargin, right: rightMargin },
        didDrawPage: (data: any) => {
          currentY = data.cursor.y;
        },
      });
      currentY = (doc as any).lastAutoTable.finalY + 40;
    }

    // Income vs Expense Summary
    if (monthlyChartData && monthlyChartData.length > 0) {
      doc.setFontSize(14);
      doc.setFont('noto_sans_bengali_normal', 'normal');
      doc.text(t('page.bar_chart_title'), leftMargin, currentY);
      currentY += 25;
      (doc as any).autoTable({
        startY: currentY,
        head: [
          [
            t('page.table_header_month'),
            t('page.table_header_income'),
            t('page.table_header_expense'),
          ],
        ],
        body: monthlyChartData.map((d) => [
          d.month,
          `$${d.Income.toLocaleString()}`,
          `$${d.Expense.toLocaleString()}`,
        ]),
        foot: [
          [
            t('page.table_footer_total'),
            `$${totalYearlyIncome.toLocaleString()}`,
            `$${totalYearlyExpense.toLocaleString()}`,
          ],
        ],
        theme: tableTheme,
        headStyles,
        bodyStyles,
        footStyles,
        margin: { left: leftMargin, right: rightMargin },
        didDrawPage: (data: any) => {
          currentY = data.cursor.y;
        },
      });
      currentY = (doc as any).lastAutoTable.finalY + 40;
    }

    // Transaction History
    if (transactionHistory && transactionHistory.length > 0) {
      doc.setFontSize(14);
      doc.setFont('noto_sans_bengali_normal', 'normal');
      doc.text(t('page.transaction_history_title'), leftMargin, currentY);
      currentY += 25;
      (doc as any).autoTable({
        startY: currentY,
        head: [
          [
            t('history_table.header_date'),
            t('history_table.header_description'),
            t('history_table.header_category'),
            t('history_table.header_type'),
            t('history_table.header_amount'),
          ],
        ],
        body: transactionHistory.map((d) => [
          format(new Date(d.date), 'yyyy-MM-dd'),
          d.description,
          d.category,
          t(`history_table.type_${d.type.toLowerCase()}`),
          `$${d.amount.toLocaleString()}`,
        ]),
        theme: tableTheme,
        headStyles,
        bodyStyles,
        margin: { left: leftMargin, right: rightMargin },
      });
    }

    doc.save('financial_report.pdf');
  };

  const totalYearlyIncome =
    monthlyChartData?.reduce((sum, item) => sum + item.Income, 0) || 0;
  const totalYearlyExpense =
    monthlyChartData?.reduce((sum, item) => sum + item.Expense, 0) || 0;

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            {t('page.title')}
          </h2>
          <p className="text-muted-foreground">{t('page.description')}</p>
        </div>
        <div className="flex w-full md:w-auto items-center gap-2">
          <Select onValueChange={handleDatePresetChange}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder={t('page.select_preset')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this_week">{t('page.this_week')}</SelectItem>
              <SelectItem value="this_month">{t('page.this_month')}</SelectItem>
              <SelectItem value="last_month">{t('page.last_month')}</SelectItem>
              <SelectItem value="this_year">{t('page.this_year')}</SelectItem>
            </SelectContent>
          </Select>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full md:w-[240px] justify-start text-left font-normal',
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
                  <span>{t('page.pick_date_range')}</span>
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
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setDateRange(undefined)}
                >
                  {t('page.clear')}
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          <Button onClick={downloadFullReportPDF} disabled={!transactionHistory}>
            <Download className="mr-2 h-4 w-4" />
            {t('page.download_pdf')}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <CategoryPieChart
          id="income-pie-chart"
          title={t('page.pie_income_title')}
          data={incomeData}
        />
        <CategoryPieChart
          id="expense-pie-chart"
          title={t('page.pie_expense_title')}
          data={expenseData}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('page.bar_chart_title')}</CardTitle>
          <CardDescription>
            {dateRange?.from && dateRange?.to
              ? `${format(dateRange.from, 'LLL dd, y')} - ${format(
                  dateRange.to,
                  'LLL dd, y'
                )}`
              : t('page.bar_chart_date_range_default')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {monthlyChartData ? (
            <IncomeExpenseBarChart data={monthlyChartData} />
          ) : (
            <div className="flex h-[350px] items-center justify-center">
              <Skeleton className="h-[300px] w-full" />
            </div>
          )}
          {monthlyChartData && monthlyChartData.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('page.table_header_month')}</TableHead>
                  <TableHead>{t('page.table_header_income')}</TableHead>
                  <TableHead className="text-right">
                    {t('page.table_header_expense')}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthlyChartData.map((item) => (
                  <TableRow key={item.month}>
                    <TableCell>{item.month}</TableCell>
                    <TableCell>${item.Income.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      ${item.Expense.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell className="font-bold">
                    {t('page.table_footer_total')}
                  </TableCell>
                  <TableCell className="font-bold">
                    ${totalYearlyIncome.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-bold">
                    ${totalYearlyExpense.toLocaleString()}
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          ) : (
            <div className="flex h-[100px] items-center justify-center text-muted-foreground">
              {t('page.no_data')}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <div>
            <CardTitle>{t('page.transaction_history_title')}</CardTitle>
            <CardDescription>
              {t('page.transaction_history_description')}
            </CardDescription>
          </div>
          <div className="mt-4 md:mt-0 flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                if (!transactionHistory) return;
                const headers = [
                  'Date',
                  'Description',
                  'Category',
                  'Type',
                  'Amount',
                ];
                const rows = transactionHistory.map((t) =>
                  [
                    format(new Date(t.date), 'yyyy-MM-dd'),
                    `"${t.description.replace(/"/g, '""')}"`,
                    t.category,
                    t.type,
                    t.amount,
                  ].join(',')
                );
                const csvContent =
                  'data:text/csv;charset=utf-8,' +
                  [headers.join(','), ...rows].join('\n');
                const link = document.createElement('a');
                link.setAttribute('href', encodeURI(csvContent));
                link.setAttribute('download', 'transaction_history.csv');
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              disabled={!transactionHistory || transactionHistory.length === 0}
            >
              <Download className="mr-2 h-4 w-4" />
              {t('page.download_csv')}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {transactionHistory && transactionHistory.length > 0 ? (
            <Table className="mt-4">
              <TableHeader>
                <TableRow>
                  <TableHead>{t('history_table.header_date')}</TableHead>
                  <TableHead>
                    {t('history_table.header_description')}
                  </TableHead>
                  <TableHead>
                    {t('history_table.header_category')}
                  </TableHead>
                  <TableHead>{t('history_table.header_type')}</TableHead>
                  <TableHead className="text-right">
                    {t('history_table.header_amount')}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactionHistory.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      {format(new Date(transaction.date), 'PPP')}
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>{transaction.category}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          transaction.type === 'Income'
                            ? 'outline'
                            : 'secondary'
                        }
                      >
                        {t(
                          `history_table.type_${transaction.type.toLowerCase()}`
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className={cn(
                        'text-right font-medium',
                        transaction.type === 'Income'
                          ? 'text-green-600'
                          : 'text-red-600'
                      )}
                    >
                      {transaction.type === 'Income' ? '+' : '-'}$
                      {transaction.amount.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex h-[200px] items-center justify-center text-muted-foreground">
              {t('page.no_data')}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
