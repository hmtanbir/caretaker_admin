'use client';

import { useState } from 'react';
import { getApartments } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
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
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PlusCircle, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Apartment } from '@/lib/types';
import React from 'react';
import { useToast } from '@/hooks/use-toast';

const apartmentSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: 'Apartment name is required.' }),
  floorNumber: z.coerce
    .number()
    .int()
    .min(0, { message: 'Floor number must be a positive number.' }),
  size: z.coerce
    .number()
    .int()
    .min(1, { message: 'Size must be a positive number.' }),
});

type ApartmentFormData = z.infer<typeof apartmentSchema>;

const ApartmentForm = ({
  apartment,
  onSave,
  onClose,
}: {
  apartment?: ApartmentFormData;
  onSave: (data: ApartmentFormData) => void;
  onClose: () => void;
}) => {
  const form = useForm<ApartmentFormData>({
    resolver: zodResolver(apartmentSchema),
    defaultValues: apartment || {
      name: '',
      floorNumber: 0,
      size: 0,
    },
  });

  const onSubmit = (data: ApartmentFormData) => {
    onSave(data);
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <DialogHeader>
          <DialogTitle>
            {apartment ? 'Edit Apartment' : 'Add New Apartment'}
          </DialogTitle>
          <DialogDescription>
            {apartment
              ? 'Update the details of the existing apartment.'
              : 'Fill in the details to add a new apartment.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Apartment Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Unit 101" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="floorNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Floor</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="size"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Size (sqft)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 850" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                form.reset();
                onClose();
              }}
            >
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit">Save Apartment</Button>
        </DialogFooter>
      </form>
    </Form>
  );
};

export default function ApartmentsPage() {
  const [apartments, setApartments] = React.useState<Apartment[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingApartment, setEditingApartment] = useState<
    Apartment | undefined
  >(undefined);
  const { toast } = useToast();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [apartmentToDelete, setApartmentToDelete] = useState<
    Apartment | undefined
  >(undefined);

  React.useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  const handleSave = (data: ApartmentFormData) => {
    if (editingApartment) {
      setApartments(
        apartments.map((apt) =>
          apt.id === editingApartment.id
            ? { ...apt, ...data, id: editingApartment.id }
            : apt
        )
      );
      toast({
        title: 'Success',
        description: 'The apartment has been updated successfully.',
        variant: 'success',
      });
    } else {
      const newApartment = { ...data, id: `apt${Date.now()}` };
      setApartments((prevApartments) => [...prevApartments, newApartment]);
      toast({
        title: 'Success',
        description: 'The new apartment has been added successfully.',
        variant: 'success',
      });
    }
    setIsDialogOpen(false);
    setEditingApartment(undefined);
  };

  const handleEdit = (apartment: Apartment) => {
    setEditingApartment(apartment);
    setIsDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingApartment(undefined);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingApartment(undefined);
  };

  const handleDelete = (apartment: Apartment) => {
    setApartmentToDelete(apartment);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (apartmentToDelete) {
      setApartments(
        apartments.filter((apt) => apt.id !== apartmentToDelete.id)
      );
      toast({
        title: 'Success',
        description: `Apartment "${apartmentToDelete.name}" has been deleted.`,
        variant: 'success',
      });
    }
    setIsDeleteDialogOpen(false);
    setApartmentToDelete(undefined);
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Apartments</h2>
          <p className="text-muted-foreground">
            Manage all apartments in the property.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddNew}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Apartment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <ApartmentForm
              apartment={editingApartment}
              onSave={handleSave}
              onClose={handleCloseDialog}
            />
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardContent className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Apartment Name</TableHead>
                <TableHead>Floor</TableHead>
                <TableHead>Size (sqft)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apartments.map((apartment) => (
                <TableRow key={apartment.id}>
                  <TableCell className="font-medium">{apartment.name}</TableCell>
                  <TableCell>{apartment.floorNumber}</TableCell>
                  <TableCell>{apartment.size.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(apartment)}>
                          <Edit className="mr-2 h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(apartment)}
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
              apartment "{apartmentToDelete?.name}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setApartmentToDelete(undefined)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
