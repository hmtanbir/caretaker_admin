'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { getStaff, getDistricts } from '@/lib/data';
import type { Staff } from '@/lib/types';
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
import { MoreHorizontal, PlusCircle, Edit, Trash2, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';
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

export default function StaffPage() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  const { toast } = useToast();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [staffToDelete, setStaffToDelete] = useState<Staff | undefined>(
    undefined
  );

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');

  useEffect(() => {
    getStaff().then(setStaff);
    getDistricts().then(setDistricts);
  }, []);

  const filteredStaff = useMemo(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();

    return staff.filter((s) => {
      const nameMatch = s.fullName.toLowerCase().includes(lowercasedSearchTerm);
      const phoneMatch = s.phone1.includes(searchTerm);
      const apartmentMatch = s.apartment?.toLowerCase().includes(lowercasedSearchTerm) || false;
      const districtSearchMatch = s.district.toLowerCase().includes(lowercasedSearchTerm);
      
      const searchMatch = nameMatch || phoneMatch || apartmentMatch || districtSearchMatch;

      const statusMatch = statusFilter === 'all' || s.status === statusFilter;
      const typeMatch = typeFilter === 'all' || s.type === typeFilter;
      const districtMatch =
        districtFilter === 'all' || s.district === districtFilter;

      return searchMatch && statusMatch && typeMatch && districtMatch;
    });
  }, [staff, searchTerm, statusFilter, typeFilter, districtFilter]);

  const handleDelete = (staffMember: Staff) => {
    setStaffToDelete(staffMember);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (staffToDelete) {
      setStaff(staff.filter((s) => s.id !== staffToDelete.id));
      toast({
        title: 'Success',
        description: `Staff member "${staffToDelete.fullName}" has been deleted.`,
        variant: 'success',
      });
    }
    setIsDeleteDialogOpen(false);
    setStaffToDelete(undefined);
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Staff</h2>
          <p className="text-muted-foreground">Manage all staff members.</p>
        </div>
        <Button asChild>
          <Link href={`/${locale}/staff/new`}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Staff
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative col-span-full lg:col-span-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, phone, etc..."
            className="w-full rounded-lg bg-background pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Manager">Manager</SelectItem>
            <SelectItem value="Guard">Guard</SelectItem>
            <SelectItem value="Housekeeper">Housekeeper</SelectItem>
            <SelectItem value="Driver">Driver</SelectItem>
            <SelectItem value="Sweeper">Sweeper</SelectItem>
            <SelectItem value="Others">Others</SelectItem>
          </SelectContent>
        </Select>
        <Select value={districtFilter} onValueChange={setDistrictFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by district" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Districts</SelectItem>
            {districts.map((district) => (
              <SelectItem key={district} value={district}>
                {district}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Apartment</TableHead>
                <TableHead>Home District</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((person) => (
                <TableRow key={person.id}>
                  <TableCell className="font-medium">
                    {person.fullName}
                  </TableCell>
                  <TableCell>{person.phone1}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{person.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        person.status === 'active' ? 'outline' : 'destructive'
                      }
                    >
                      {person.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{person.apartment || 'N/A'}</TableCell>
                  <TableCell>{person.district}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/${locale}/staff/${person.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            <span>Edit</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(person)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          <span>Delete</span>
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
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              staff member "{staffToDelete?.fullName}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
