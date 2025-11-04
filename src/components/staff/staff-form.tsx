'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format, parseISO } from 'date-fns';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import type { Staff, Apartment } from '@/lib/types';
import { getApartments, getDistricts } from '@/lib/data';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Separator } from '../ui/separator';

const staffSchema = z
  .object({
    fullName: z.string().min(1, 'Full name is required.'),
    houseNo: z.string().min(1, 'House No. is required'),
    roadNo: z.string().min(1, 'Road No. is required'),
    postOffice: z.string().min(1, 'Post Office is required'),
    thana: z.string().min(1, 'Thana is required'),
    district: z.string().min(1, 'District is required'),
    nid: z.string().min(10, 'A valid NID is required.'),
    phone1: z.string().min(1, 'Primary phone number is required.'),
    phone2: z.string().optional(),
    type: z.enum([
      'Guard',
      'Manager',
      'Housekeeper',
      'Driver',
      'Sweeper',
      'Others',
    ]),
    status: z.enum(['active', 'inactive']),
    joinDate: z.date({ required_error: 'Join date is required.' }),
    leaveDate: z.date().optional(),
    isPresent: z.boolean().default(false),
    apartment: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.isPresent && !data.leaveDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Leave date is required when staff is not presently working.',
        path: ['leaveDate'],
      });
    }
    if (data.isPresent && data.leaveDate) {
      data.leaveDate = undefined;
    }
  });

export type StaffFormData = z.infer<typeof staffSchema>;

type StaffFormProps = {
  staff?: Staff;
  onSave: (data: StaffFormData) => void;
  onCancel: () => void;
};

export function StaffForm({ staff, onSave, onCancel }: StaffFormProps) {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);

  const form = useForm<StaffFormData>({
    resolver: zodResolver(staffSchema),
    defaultValues: staff
      ? {
          ...staff,
          joinDate: staff.joinDate ? parseISO(staff.joinDate) : new Date(),
          leaveDate: staff.leaveDate ? parseISO(staff.leaveDate) : undefined,
          apartment: staff.apartment || 'none',
        }
      : {
          fullName: '',
          houseNo: '',
          roadNo: '',
          postOffice: '',
          thana: '',
          district: '',
          nid: '',
          phone1: '',
          phone2: '',
          type: 'Guard',
          status: 'active',
          joinDate: new Date(),
          isPresent: true,
          apartment: 'none',
        },
  });

  useEffect(() => {
    getApartments().then(setApartments);
    getDistricts().then(setDistricts);
  }, []);

  const isPresent = form.watch('isPresent');

  useEffect(() => {
    if (isPresent) {
      form.setValue('leaveDate', undefined);
      form.clearErrors('leaveDate');
    }
  }, [isPresent, form]);

  const onSubmit = (data: StaffFormData) => {
    const dataToSave = {
      ...data,
      apartment: data.apartment === 'none' ? '' : data.apartment,
    };
    onSave(dataToSave);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardContent className="space-y-6 pt-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <FormLabel>Address</FormLabel>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="houseNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>House No</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 123" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="roadNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Road No</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 4/A" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="postOffice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Post Office</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Gulshan" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="thana"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Thana</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Gulshan" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>District</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a district" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {districts.map((district) => (
                            <SelectItem key={district} value={district}>
                              {district}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="nid"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>NID</FormLabel>
                    <FormControl>
                      <Input placeholder="National ID number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select staff type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Guard">Guard</SelectItem>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Housekeeper">Housekeeper</SelectItem>
                        <SelectItem value="Driver">Driver</SelectItem>
                        <SelectItem value="Sweeper">Sweeper</SelectItem>
                        <SelectItem value="Others">Others</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="phone1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone 1</FormLabel>
                    <FormControl>
                      <Input placeholder="Primary phone number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone 2 (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Secondary phone number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="apartment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apartment (Optional)</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value || 'none'}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Assign an apartment" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        {apartments.map((apt) => (
                          <SelectItem key={apt.id} value={apt.name}>
                            {apt.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="isPresent"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">
                      Presently Working
                    </FormLabel>
                    <FormDescription>
                      Is this staff member currently working?
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="joinDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Join Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="leaveDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Leave Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            disabled={isPresent}
                            className={cn(
                              'pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={isPresent}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit">Save Staff</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
