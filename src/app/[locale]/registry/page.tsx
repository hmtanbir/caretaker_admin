'use client';

import { getPeople } from '@/lib/data';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, MoreHorizontal, Edit } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Person } from '@/lib/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePathname } from 'next/navigation';

export default function RegistryPage() {
  const [people, setPeople] = useState<Person[]>([]);
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  useEffect(() => {
    getPeople().then(setPeople);
  }, []);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Owners & Tenants
          </h2>
          <p className="text-muted-foreground">
            Manage all property owners and tenants.
          </p>
        </div>
        <Button asChild>
          <Link href={`/${locale}/registry/new`}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Person
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Committee Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {people.map((person) => (
                <TableRow key={person.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{person.initials}</AvatarFallback>
                      </Avatar>
                      {person.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        person.type === 'Owner' ? 'default' : 'secondary'
                      }
                      className={
                        person.type === 'Owner'
                          ? 'bg-primary/20 text-primary-foreground hover:bg-primary/30'
                          : ''
                      }
                    >
                      {person.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{person.property}</TableCell>
                  <TableCell>{person.committeeRole || 'N/A'}</TableCell>
                   <TableCell>
                    <Badge variant={person.status === 'active' ? 'outline' : 'secondary'}>
                      {person.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{person.contact}</TableCell>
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
                          <Link href={`/${locale}/registry/${person.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            <span>Edit</span>
                          </Link>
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
    </div>
  );
}
