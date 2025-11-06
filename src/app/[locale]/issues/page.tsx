'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  MoreHorizontal,
  PlusCircle,
  Edit,
  Trash2,
  Search,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { format } from 'date-fns';
import type { DateRange } from 'react-day-picker';
import { useTranslations } from 'next-intl';

import { getIssues, getPeople, getApartments } from '@/lib/data';
import type { Issue, Person, Apartment } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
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
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

export default function IssuesPage() {
  const t = useTranslations('Issues.page');
  const tCommon = useTranslations('Common');
  const [issues, setIssues] = useState<Issue[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  const { toast } = useToast();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [issueToDelete, setIssueToDelete] = useState<Issue | undefined>(undefined);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [createdByFilter, setCreatedByFilter] = useState('all');
  const [userTypeFilter, setUserTypeFilter] = useState('all');
  const [apartmentFilter, setApartmentFilter] = useState('all');
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  useEffect(() => {
    getIssues().then(setIssues);
    getPeople().then(setPeople);
    getApartments().then(setApartments);
  }, []);

  const filteredIssues = useMemo(() => {
    return issues
      .filter((issue) => issue.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter((issue) => (statusFilter === 'all' ? true : issue.status === statusFilter))
      .filter((issue) => (createdByFilter === 'all' ? true : issue.createdBy === createdByFilter))
      .filter((issue) => (userTypeFilter === 'all' ? true : issue.userType === userTypeFilter))
      .filter((issue) => (apartmentFilter === 'all' ? true : issue.apartment === apartmentFilter))
      .filter((issue) => {
        if (!dateRange?.from) return true;
        const issueDate = new Date(issue.createdAt);
        issueDate.setHours(0, 0, 0, 0);
        const from = new Date(dateRange.from);
        from.setHours(0, 0, 0, 0);
        if (!dateRange.to) {
          return issueDate.getTime() === from.getTime();
        }
        const to = new Date(dateRange.to);
        to.setHours(0, 0, 0, 0);
        return issueDate >= from && issueDate <= to;
      });
  }, [
    issues,
    searchTerm,
    statusFilter,
    createdByFilter,
    userTypeFilter,
    apartmentFilter,
    dateRange,
  ]);

  const handleDelete = (issue: Issue) => {
    setIssueToDelete(issue);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (issueToDelete) {
      setIssues(issues.filter((i) => i.id !== issueToDelete.id));
      toast({
        title: 'Success',
        description: `Issue "${issueToDelete.name}" has been deleted.`,
        variant: 'success',
      });
    }
    setIsDeleteDialogOpen(false);
    setIssueToDelete(undefined);
  };

  const getStatusBadgeVariant = (status: Issue['status']) => {
    switch (status) {
      case 'Open':
        return 'destructive';
      case 'In Progress':
        return 'secondary';
      case 'Closed':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t('title')}</h2>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
        <Button asChild>
          <Link href={`/${locale}/issues/new`}>
            <PlusCircle className="mr-2 h-4 w-4" />
            {t('add_issue')}
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <div className="relative col-span-full xl:col-span-2">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t('search_placeholder')}
            className="w-full rounded-lg bg-background pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue placeholder={t('filter_status_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('all_statuses')}</SelectItem>
            <SelectItem value="Open">{t('status_open')}</SelectItem>
            <SelectItem value="In Progress">{t('status_in_progress')}</SelectItem>
            <SelectItem value="Closed">{t('status_closed')}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={createdByFilter} onValueChange={setCreatedByFilter}>
          <SelectTrigger>
            <SelectValue placeholder={t('filter_creator_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('all_creators')}</SelectItem>
            {Array.from(new Set(people.map((p) => p.name))).map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={userTypeFilter} onValueChange={setUserTypeFilter}>
          <SelectTrigger>
            <SelectValue placeholder={t('filter_user_type_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('all_user_types')}</SelectItem>
            <SelectItem value="Owner">{t('owner')}</SelectItem>
            <SelectItem value="Tenant">{t('tenant')}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={apartmentFilter} onValueChange={setApartmentFilter}>
          <SelectTrigger>
            <SelectValue placeholder={t('filter_apartment_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('all_apartments')}</SelectItem>
            {apartments.map((apt) => (
              <SelectItem key={apt.id} value={apt.name}>
                {apt.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={'outline'}
              className={cn(
                'w-full justify-start text-left font-normal col-span-full sm:col-span-1',
                !dateRange && 'text-muted-foreground',
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange?.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, 'LLL dd, y')} - {format(dateRange.to, 'LLL dd, y')}
                  </>
                ) : (
                  format(dateRange.from, 'LLL dd, y')
                )
              ) : (
                <span>{t('pick_date_range')}</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange?.from}
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
            />
            <div className="p-2 border-t">
              <Button variant="outline" className="w-full" onClick={() => setDateRange(undefined)}>
                {t('clear')}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <Card>
        <CardContent className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('table_header_issue')}</TableHead>
                <TableHead>{t('table_header_status')}</TableHead>
                <TableHead>{t('table_header_reported_by')}</TableHead>
                <TableHead>{t('table_header_user_type')}</TableHead>
                <TableHead>{t('table_header_apartment')}</TableHead>
                <TableHead>{t('table_header_owner')}</TableHead>
                <TableHead>{t('table_header_reported_at')}</TableHead>
                <TableHead className="text-right">{t('table_header_actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIssues.map((issue) => (
                <TableRow key={issue.id}>
                  <TableCell className="font-medium">{issue.name}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(issue.status)}>{issue.status}</Badge>
                  </TableCell>
                  <TableCell>{issue.createdBy}</TableCell>
                  <TableCell>{issue.userType}</TableCell>
                  <TableCell>{issue.apartment}</TableCell>
                  <TableCell>{issue.ownerName}</TableCell>
                  <TableCell>{format(new Date(issue.createdAt), 'PPP')}</TableCell>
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
                          <Link href={`/${locale}/issues/${issue.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            <span>{tCommon('edit')}</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(issue)}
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
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('delete_dialog_title')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('delete_dialog_description', { name: issueToDelete?.name ?? '' })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{tCommon('cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>{tCommon('continue')}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
