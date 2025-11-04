
'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getDistricts } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

const propertySettingsSchema = z.object({
  houseName: z.string().min(1, 'House Name is required.'),
  houseNo: z.string().min(1, 'House No. is required.'),
  roadNo: z.string().min(1, 'Road No. is required.'),
  postOffice: z.string().min(1, 'Post Office is required.'),
  thana: z.string().min(1, 'Thana is required.'),
  district: z.string().min(1, 'District is required.'),
});

type PropertySettingsFormData = z.infer<typeof propertySettingsSchema>;

// In a real app, you would fetch these initial values from your backend
const defaultValues: Partial<PropertySettingsFormData> = {
  houseName: 'Rose Villa',
  houseNo: '15/A',
  roadNo: '2',
  postOffice: 'Gulshan',
  thana: 'Gulshan',
  district: 'Dhaka',
};

export function PropertySettingsForm() {
  const [districts, setDistricts] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<PropertySettingsFormData>({
    resolver: zodResolver(propertySettingsSchema),
    defaultValues,
  });

  useEffect(() => {
    getDistricts().then(setDistricts);
  }, []);

  const onSubmit = (data: PropertySettingsFormData) => {
    console.log('Saving property settings:', data);
    toast({
      title: 'Settings Saved',
      description: 'The property details have been updated successfully.',
      variant: 'success',
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="houseName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>House Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Rose Villa" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="houseNo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>House No</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 123/B" {...field} />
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
                  <Input placeholder="e.g., Road 5" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FormField
            control={form.control}
            name="postOffice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Post Office</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Banani" {...field} />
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
                  <Input placeholder="e.g., Banani" {...field} />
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

        <div className="flex justify-end">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Form>
  );
}