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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Issue, Person } from '@/lib/types';
import { getPeople } from '@/lib/data';

const issueSchema = z.object({
  name: z.string().min(1, 'Issue name is required.'),
  description: z.string().min(1, 'Description is required.'),
  status: z.enum(['Open', 'In Progress', 'Closed']),
  createdBy: z.string().min(1, 'Please select who created the issue.'),
});

export type IssueFormData = z.infer<typeof issueSchema>;

type IssueFormProps = {
  issue?: Omit<Issue, 'id' | 'userType' | 'createdAt' | 'apartment' | 'ownerName'>;
  onSave: (data: IssueFormData) => void;
  onCancel: () => void;
};

export function IssueForm({
  issue,
  onSave,
  onCancel,
}: IssueFormProps) {
  const [people, setPeople] = useState<Person[]>([]);
  const form = useForm<IssueFormData>({
    resolver: zodResolver(issueSchema),
    defaultValues: issue
      ? issue
      : {
          name: '',
          description: '',
          status: 'Open',
          createdBy: '',
        },
  });

  useEffect(() => {
    getPeople().then(setPeople);
  }, []);

  const onSubmit = (data: IssueFormData) => {
    onSave(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardContent className="space-y-6 pt-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Issue Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Leaky Faucet" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Provide a detailed description of the issue."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
                        <SelectItem value="Open">Open</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="createdBy"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issue Created By</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a person" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {people.map((person) => (
                          <SelectItem key={person.id} value={person.name}>
                            {person.name} ({person.type})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit">Save Issue</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
