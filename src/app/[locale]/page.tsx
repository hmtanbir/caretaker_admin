'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  getFinancialSummary,
  getRecentTransactions,
  getMonthlyChartData,
} from '@/lib/data';
import { DollarSign, TrendingUp, TrendingDown, Users } from 'lucide-react';
import type { MonthlyData, Transaction } from '@/lib/types';
import { FinancialChart } from '@/components/financial-chart';
import { format } from 'date-fns';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

type FinancialSummary = {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  activeTenants: number;
};

export default function DashboardPage() {
  const t = useTranslations('Dashboard.page');
  const [summary, setSummary] = useState<FinancialSummary | null>(null);
  const [recentTransactions, setRecentTransactions] = useState<
    Transaction[] | null
  >(null);
  const [chartData, setChartData] = useState<MonthlyData[] | null>(null);

  useEffect(() => {
    getFinancialSummary().then(setSummary);
    getRecentTransactions().then(setRecentTransactions);
    getMonthlyChartData().then(setChartData);
  }, []);

  const metricCards = summary
    ? [
        {
          title: t('revenue_title'),
          value: `$${summary.totalIncome.toLocaleString()}`,
          icon: TrendingUp,
          description: t('revenue_description'),
        },
        {
          title: t('expenses_title'),
          value: `$${summary.totalExpenses.toLocaleString()}`,
          icon: TrendingDown,
          description: t('expenses_description'),
        },
        {
          title: t('profit_title'),
          value: `$${summary.netProfit.toLocaleString()}`,
          icon: DollarSign,
          description: t('profit_description'),
        },
        {
          title: t('tenants_title'),
          value: summary.activeTenants.toString(),
          icon: Users,
          description: t('tenants_description'),
        },
      ]
    : [];

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {summary
          ? metricCards.map((metric) => (
              <Card key={metric.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {metric.title}
                  </CardTitle>
                  <metric.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {metric.description}
                  </p>
                </CardContent>
              </Card>
            ))
          : Array.from({ length: 4 }).map((_, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-7 w-1/3 mb-1" />
                  <Skeleton className="h-3 w-1/2" />
                </CardContent>
              </Card>
            ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>{t('chart_title')}</CardTitle>
            <CardDescription>{t('chart_description')}</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            {chartData ? (
              <FinancialChart data={chartData} />
            ) : (
              <Skeleton className="h-[350px]" />
            )}
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>{t('recent_transactions_title')}</CardTitle>
            <CardDescription>
              {t('recent_transactions_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentTransactions ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('table_header_description')}</TableHead>
                    <TableHead>{t('table_header_category')}</TableHead>
                    <TableHead className="text-right">
                      {t('table_header_amount')}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <div className="font-medium">
                          {transaction.description}
                        </div>
                        <div className="text-sm text-muted-foreground md:inline">
                          {format(new Date(transaction.date), 'PPP')}
                        </div>
                      </TableCell>
                      <TableCell>{transaction.category}</TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={
                            transaction.type === 'Income'
                              ? 'outline'
                              : 'secondary'
                          }
                          className={
                            transaction.type === 'Income'
                              ? 'text-green-600 border-green-600'
                              : 'text-red-600 border-red-600'
                          }
                        >
                          {transaction.type === 'Income' ? '+' : '-'}$
                          {transaction.amount.toLocaleString()}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
               <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="flex justify-between items-center">
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-24" />
                        </div>
                        <Skeleton className="h-6 w-20 rounded-full" />
                    </div>
                ))}
               </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
