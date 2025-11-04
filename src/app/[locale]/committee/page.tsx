'use client';

import { useEffect, useMemo, useState } from 'react';
import { getCommittees, getApartments, getCommitteeRoles } from '@/lib/data';
import type { Committee, Apartment, CommitteeRole } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

export default function CommitteePage() {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [roles, setRoles] = useState<CommitteeRole[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [apartmentFilter, setApartmentFilter] = useState('all');

  useEffect(() => {
    getCommittees().then(setCommittees);
    getApartments().then(setApartments);
    getCommitteeRoles().then(setRoles);
  }, []);

  const filteredCommittees = useMemo(() => {
    return committees
      .filter((committee) =>
        committee.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter((committee) =>
        roleFilter === 'all' ? true : committee.committeeRole === roleFilter
      )
      .filter((committee) =>
        apartmentFilter === 'all'
          ? true
          : committee.apartments.includes(apartmentFilter)
      );
  }, [committees, searchTerm, roleFilter, apartmentFilter]);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Committee</h2>
          <p className="text-muted-foreground">
            A list of all committee members.
          </p>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative col-span-full lg:col-span-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name..."
            className="w-full rounded-lg bg-background pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            {roles.map((role) => (
              <SelectItem key={role.id} value={role.name}>
                {role.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={apartmentFilter} onValueChange={setApartmentFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by apartment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Apartments</SelectItem>
            {apartments.map((apt) => (
              <SelectItem key={apt.id} value={apt.name}>
                {apt.name}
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
                <TableHead>Committee Role</TableHead>
                <TableHead>Apartments</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCommittees.map((committee) => (
                <TableRow key={committee.id}>
                  <TableCell className="font-medium">{committee.name}</TableCell>
                  <TableCell>
                     <Badge variant="secondary">{committee.committeeRole}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {committee.apartments.map((apt) => (
                        <Badge key={apt} variant="outline">
                          {apt}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
