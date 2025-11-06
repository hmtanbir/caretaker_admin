import {
  Wrench,
  Zap,
  Droplets,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  subMonths,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  format,
  subDays,
  eachMonthOfInterval,
  parse,
} from 'date-fns';

import type {
  Transaction,
  MaintenanceCategory,
  Person,
  MonthlyData,
  Apartment,
  Issue,
  CommitteeRole,
  Committee,
  Staff,
  CategoricalChartData,
} from './types';
import suggestionsData from './suggestions.json';
import committeeData from './committee.json';
import staffData from './staff.json';
import districtData from './districts.json';

const categories: MaintenanceCategory[] = [
  { id: 'cat1', name: 'Plumbing', type: 'Expense', icon: Droplets, color: '#3b82f6' },
  { id: 'cat2', name: 'Electrical', type: 'Expense', icon: Zap, color: '#f97316' },
  { id: 'cat3', name: 'General Repair', type: 'Expense', icon: Wrench, color: '#84cc16' },
  { id: 'cat4', name: 'Lighting', type: 'Expense', icon: Lightbulb, color: '#eab308' },
  { id: 'cat5', name: 'Security', type: 'Expense', icon: ShieldCheck, color: '#14b8a6' },
  { id: 'cat6', name: 'Monthly Rent', type: 'Income', icon: TrendingUp, color: '#22c55e' },
  { id: 'cat7', name: 'Late Fees', type: 'Income', icon: TrendingDown, color: '#ef4444' },
];

const people: Person[] = [
  {
    id: 'p1',
    name: 'Alice Johnson',
    type: 'Owner',
    property: 'Unit 101',
    contact: 'alice@email.com',
    initials: 'AJ',
    status: 'active',
    phone1: '123-456-7890',
    nid: '123456789',
    committeeRole: 'President',
  },
  {
    id: 'p2',
    name: 'Bob Williams',
    type: 'Tenant',
    property: 'Unit 204',
    contact: 'bob@email.com',
    initials: 'BW',
    status: 'active',
    phone1: '123-456-7891',
    nid: '234567890',
  },
  {
    id: 'p3',
    name: 'Charlie Brown',
    type: 'Tenant',
    property: 'Unit 302',
    contact: 'charlie@email.com',
    initials: 'CB',
    status: 'inactive',
    phone1: '123-456-7892',
    nid: '345678901',
  },
  {
    id: 'p4',
    name: 'Diana Miller',
    type: 'Owner',
    property: 'Unit 405',
    contact: 'diana@email.com',
    initials: 'DM',
    status: 'active',
    phone1: '123-456-7893',
    committeeRole: 'Secretary',
  },
  {
    id: 'p5',
    name: 'Ethan Davis',
    type: 'Tenant',
    property: 'Unit 101',
    contact: 'ethan@email.com',
    initials: 'ED',
    status: 'active',
    phone1: '123-456-7894',
    nid: '567890123',
  },
  {
    id: 'p6',
    name: 'Fiona Garcia',
    type: 'Tenant',
    property: 'Unit 405',
    contact: 'fiona@email.com',
    initials: 'FG',
    status: 'inactive',
    phone1: '123-456-7895',
    nid: '678901234',
  },
];

const now = new Date();
const transactions: Transaction[] = [
  // This Week
  {
    id: 'tw1',
    type: 'Income',
    amount: 50,
    date: format(subDays(now, 1), 'yyyy-MM-dd'),
    category: 'Late Fees',
    description: 'Late fee for Unit 101',
  },
  {
    id: 'tw2',
    type: 'Expense',
    amount: 95,
    date: format(subDays(now, 2), 'yyyy-MM-dd'),
    category: 'General Repair',
    description: 'Door hinge repair',
  },

  // This Month
  {
    id: 'tm1',
    type: 'Income',
    amount: 1250,
    date: format(startOfMonth(now), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 302',
  },
  {
    id: 'tm2',
    type: 'Expense',
    amount: 200,
    date: format(subDays(startOfMonth(now), -5), 'yyyy-MM-dd'),
    category: 'Electrical',
    description: 'New outdoor lighting',
  },

  // Last Month
  {
    id: 'lm1',
    type: 'Income',
    amount: 1200,
    date: format(subMonths(now, 1), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 204',
  },
  {
    id: 'lm2',
    type: 'Expense',
    amount: 150,
    date: format(subMonths(now, 1), 'yyyy-MM-dd'),
    category: 'Plumbing',
    description: 'Fix leaky faucet in Unit 302',
  },
  {
    id: 'lm3',
    type: 'Income',
    amount: 50,
    date: format(subMonths(now, 1), 'yyyy-MM-dd'),
    category: 'Late Fees',
    description: 'Late fee for Unit 204',
  },
  {
    id: 'lm4',
    type: 'Expense',
    amount: 320,
    date: format(subMonths(now, 1), 'yyyy-MM-dd'),
    category: 'Security',
    description: 'Annual camera maintenance',
  },

  // 2 Months Ago
  {
    id: 't2m1',
    type: 'Income',
    amount: 2500,
    date: format(subMonths(now, 2), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 101',
  },
  {
    id: 't2m2',
    type: 'Expense',
    amount: 300,
    date: format(subMonths(now, 2), 'yyyy-MM-dd'),
    category: 'Electrical',
    description: 'Replace circuit breaker',
  },

  // 3 Months Ago
  {
    id: 't3m1',
    type: 'Income',
    amount: 1800,
    date: format(subMonths(now, 3), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 405',
  },
  {
    id: 't3m2',
    type: 'Expense',
    amount: 75,
    date: format(subMonths(now, 3), 'yyyy-MM-dd'),
    category: 'General Repair',
    description: 'Patch drywall in hallway',
  },

  // 4 Months Ago
  {
    id: 't4m1',
    type: 'Income',
    amount: 1200,
    date: format(subMonths(now, 4), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 204',
  },
  {
    id: 't4m2',
    type: 'Expense',
    amount: 220,
    date: format(subMonths(now, 4), 'yyyy-MM-dd'),
    category: 'Security',
    description: 'Install new lock on main door',
  },

  // 5 Months Ago
  {
    id: 't5m1',
    type: 'Income',
    amount: 2500,
    date: format(subMonths(now, 5), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 101',
  },
  {
    id: 't5m2',
    type: 'Expense',
    amount: 50,
    date: format(subMonths(now, 5), 'yyyy-MM-dd'),
    category: 'Lighting',
    description: 'Replace lobby lightbulbs',
  },

  // 6 Months Ago
  {
    id: 't6m1',
    type: 'Income',
    amount: 1800,
    date: format(subMonths(now, 6), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 405',
  },
  {
    id: 't6m2',
    type: 'Expense',
    amount: 500,
    date: format(subMonths(now, 6), 'yyyy-MM-dd'),
    category: 'Plumbing',
    description: 'Emergency pipe repair Unit 101',
  },

  // Older transactions for full 12 month chart
  {
    id: 't7m',
    type: 'Income',
    amount: 1250,
    date: format(subMonths(now, 7), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 302',
  },
  {
    id: 't8m',
    type: 'Expense',
    amount: 85,
    date: format(subMonths(now, 8), 'yyyy-MM-dd'),
    category: 'General Repair',
    description: 'Window seal repair Unit 405',
  },
  {
    id: 't9m',
    type: 'Income',
    amount: 1200,
    date: format(subMonths(now, 9), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 204',
  },
  {
    id: 't10m',
    type: 'Expense',
    amount: 150,
    date: format(subMonths(now, 10), 'yyyy-MM-dd'),
    category: 'Plumbing',
    description: 'Fix leaky faucet in Unit 302',
  },
  {
    id: 't11m',
    type: 'Income',
    amount: 2500,
    date: format(subMonths(now, 11), 'yyyy-MM-dd'),
    category: 'Monthly Rent',
    description: 'Rent for Unit 101',
  },
  {
    id: 't12m',
    type: 'Expense',
    amount: 300,
    date: format(subMonths(now, 12), 'yyyy-MM-dd'),
    category: 'Electrical',
    description: 'Replace circuit breaker',
  },
];

const apartments: Apartment[] = [
  { id: 'apt1', name: 'Unit 101', size: 850, floorNumber: 1 },
  { id: 'apt2', name: 'Unit 204', size: 1100, floorNumber: 2 },
  { id: 'apt3', name: 'Unit 302', size: 950, floorNumber: 3 },
  { id: 'apt4', name: 'Unit 405', size: 1250, floorNumber: 4 },
];

const issues: Issue[] = [
  {
    id: 'issue1',
    name: 'Leaky Faucet',
    description: 'The kitchen sink faucet is dripping continuously.',
    status: 'Open',
    createdBy: 'Bob Williams',
    userType: 'Tenant',
    createdAt: '2024-06-10T10:00:00Z',
    apartment: 'Unit 204',
    ownerName: 'Alice Johnson',
  },
  {
    id: 'issue2',
    name: 'Broken Light Fixture',
    description: 'The light in the hallway is not working.',
    status: 'In Progress',
    createdBy: 'Ethan Davis',
    userType: 'Tenant',
    createdAt: '2024-06-09T15:30:00Z',
    apartment: 'Unit 101',
    ownerName: 'Alice Johnson',
  },
  {
    id: 'issue3',
    name: 'Loud Noise Complaint',
    description: 'Loud music from the apartment above late at night.',
    status: 'Closed',
    createdBy: 'Diana Miller',
    userType: 'Owner',
    createdAt: '2024-05-20T22:00:00Z',
    apartment: 'Unit 405',
    ownerName: 'Diana Miller',
  },
  {
    id: 'issue4',
    name: 'AC not cooling',
    description: 'The air conditioning unit is running but not cooling the apartment.',
    status: 'Open',
    createdBy: 'Fiona Garcia',
    userType: 'Tenant',
    createdAt: '2024-06-11T09:00:00Z',
    apartment: 'Unit 405',
    ownerName: 'Diana Miller',
  },
];

const committeeRoles: CommitteeRole[] = [
  { id: 'cr1', name: 'President' },
  { id: 'cr2', name: 'Secretary' },
  { id: 'cr3', name: 'Member' },
];

const committees: Committee[] = committeeData.committees;
const staff: Staff[] = staffData.staff;
const districts: string[] = districtData.districts;

// Simulate API calls
export const getMaintenanceCategories = async () => Promise.resolve(categories);
export const getCategoryById = async (id: string) => {
  return Promise.resolve(categories.find((c) => c.id === id) || null);
};
export const getPeople = async () => Promise.resolve(people);
export const getPersonById = async (id: string) => {
  return Promise.resolve(people.find((p) => p.id === id) || null);
};
export const getTransactions = async () => Promise.resolve(transactions);
export const getApartments = async () => Promise.resolve(apartments);

export const getMonthlyChartData = async (): Promise<MonthlyData[]> => {
  const sixMonthsAgo = startOfMonth(subMonths(now, 5));
  const currentMonthEnd = endOfMonth(now);

  const monthlyData: Record<string, { Income: number; Expense: number }> = {};

  const months = eachMonthOfInterval({
    start: sixMonthsAgo,
    end: currentMonthEnd,
  });

  months.forEach((monthStart) => {
    const monthKey = format(monthStart, 'MMM yyyy');
    monthlyData[monthKey] = { Income: 0, Expense: 0 };
  });

  transactions.forEach((t) => {
    const transactionDate = new Date(t.date);
    if (isWithinInterval(transactionDate, { start: sixMonthsAgo, end: currentMonthEnd })) {
      const monthKey = format(startOfMonth(transactionDate), 'MMM yyyy');
      if (monthlyData[monthKey]) {
        monthlyData[monthKey][t.type] += t.amount;
      }
    }
  });

  const sortedData = Object.entries(monthlyData)
    .map(([month, values]) => ({
      monthDate: parse(month, 'MMM yyyy', new Date()),
      ...values,
    }))
    .sort((a, b) => a.monthDate.getTime() - b.monthDate.getTime());
  return Promise.resolve(
    sortedData.map((d) => ({
      month: format(d.monthDate, 'MMM'),
      Income: d.Income,
      Expense: d.Expense,
    })),
  );
};

export const getIssues = async () => Promise.resolve(issues);
export const getIssueById = async (id: string) => {
  return Promise.resolve(issues.find((i) => i.id === id) || null);
};
export const getCommitteeRoles = async () => Promise.resolve(committeeRoles);
export const getCommitteeRoleById = async (id: string) => {
  return Promise.resolve(committeeRoles.find((ct) => ct.id === id) || null);
};

export const getCommittees = async () => Promise.resolve(committees);
export const getStaff = async () => Promise.resolve(staff);
export const getStaffById = async (id: string) => {
  return Promise.resolve(staff.find((s) => s.id === id) || null);
};
export const getDistricts = async () => Promise.resolve(districts);

export const getFinancialSummary = async () => {
  const allTransactions = await getTransactions();
  const totalIncome = allTransactions
    .filter((t) => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = allTransactions
    .filter((t) => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const allPeople = await getPeople();
  const activeTenants = allPeople.filter(
    (p) => p.type === 'Tenant' && p.status === 'active',
  ).length;

  return Promise.resolve({
    totalIncome,
    totalExpenses,
    netProfit: totalIncome - totalExpenses,
    activeTenants,
  });
};

export const getRecentTransactions = async () => {
  const allTransactions = await getTransactions();
  return Promise.resolve(
    allTransactions
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5),
  );
};

export const getSuggestions = async (query: string): Promise<string[]> => {
  if (!query) {
    return [];
  }
  const lowerCaseQuery = query.toLowerCase();
  const filtered = suggestionsData.suggestions.filter((suggestion) =>
    suggestion.toLowerCase().includes(lowerCaseQuery),
  );
  return Promise.resolve(filtered);
};

// Report data functions
export const getCategoricalChartData = async (
  dateRange: { from: Date; to: Date },
  type: 'Income' | 'Expense',
): Promise<CategoricalChartData> => {
  const allTransactions = await getTransactions();
  const allCategories = await getMaintenanceCategories();

  const categoryColorMap = allCategories.reduce(
    (acc, cat) => {
      if (cat.color) acc[cat.name] = cat.color;
      return acc;
    },
    {} as Record<string, string>,
  );

  const filtered = allTransactions.filter(
    (t) =>
      t.type === type &&
      isWithinInterval(new Date(t.date), { start: dateRange.from, end: dateRange.to }),
  );

  const byCategory = filtered.reduce(
    (acc, t) => {
      if (!acc[t.category]) {
        acc[t.category] = 0;
      }
      acc[t.category] += t.amount;
      return acc;
    },
    {} as Record<string, number>,
  );

  const total = Object.values(byCategory).reduce((sum, amount) => sum + amount, 0);

  const data = Object.entries(byCategory).map(([name, value]) => ({
    name,
    value,
    color: categoryColorMap[name],
  }));

  const tableData = Object.entries(byCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? ((amount / total) * 100).toFixed(2) + '%' : '0.00%',
    }))
    .sort((a, b) => b.amount - a.amount);

  return { data, tableData, total };
};

export const getYearlyChartData = async (dateRange: {
  from: Date;
  to: Date;
}): Promise<MonthlyData[]> => {
  const allTransactions = await getTransactions();
  const monthlyData: Record<string, { Income: number; Expense: number }> = {};

  const months = eachMonthOfInterval({
    start: dateRange.from,
    end: dateRange.to,
  });

  months.forEach((monthStart) => {
    const monthKey = format(monthStart, 'MMM yyyy');
    monthlyData[monthKey] = { Income: 0, Expense: 0 };
  });

  allTransactions.forEach((t) => {
    const transactionDate = new Date(t.date);
    if (isWithinInterval(transactionDate, { start: dateRange.from, end: dateRange.to })) {
      const monthKey = format(startOfMonth(transactionDate), 'MMM yyyy');
      if (monthlyData[monthKey]) {
        monthlyData[monthKey][t.type] += t.amount;
      }
    }
  });

  const sortedData = Object.entries(monthlyData)
    .map(([month, values]) => ({
      monthDate: parse(month, 'MMM yyyy', new Date()), // Convert string → Date safely
      ...values,
    }))
    .sort((a, b) => a.monthDate.getTime() - b.monthDate.getTime());

  // Now format month for display
  return sortedData.map((d) => ({
    month: format(d.monthDate, 'MMM'),
    Income: d.Income,
    Expense: d.Expense,
  }));
};

export const getTransactionsInRange = async (dateRange: {
  from: Date;
  to: Date;
}): Promise<Transaction[]> => {
  const allTransactions = await getTransactions();
  const filtered = allTransactions.filter((t) =>
    isWithinInterval(new Date(t.date), {
      start: dateRange.from,
      end: dateRange.to,
    }),
  );
  return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
