
'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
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
import type { CategoricalChartData } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const FALLBACK_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

type CategoryPieChartProps = {
  title: string;
  data: CategoricalChartData | null;
  id: string;
  tableId?: string;
};

export function CategoryPieChart({ title, data, id, tableId }: CategoryPieChartProps) {
  if (!data) {
    return (
        <Card id={id}>
            <CardHeader>
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-3/4 mt-1" />
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center h-[200px]">
                    <Skeleton className="h-48 w-48 rounded-full" />
                </div>
                 <Skeleton className="h-32 w-full mt-4" />
            </CardContent>
        </Card>
    );
  }
  
  const description = `Total: $${data.total.toLocaleString()}`

  return (
    <Card id={id}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {data.data.length > 0 ? (
          <>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={data.data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {data.data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color || FALLBACK_COLORS[index % FALLBACK_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))',
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <Table className="mt-4" id={tableId}>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-right">Percentage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.tableData.map((row) => (
                  <TableRow key={row.category}>
                    <TableCell>{row.category}</TableCell>
                    <TableCell>${row.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{row.percentage}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        ) : (
          <div className="flex h-[200px] items-center justify-center text-muted-foreground">
            No data for the selected period.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
