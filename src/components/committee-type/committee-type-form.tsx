'use client';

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
import { Card, CardContent } from '@/components/ui/card';
import type { CommitteeType } from '@/lib/types';

const committeeTypeSchema = z.object({
  name: z.string().min(1, { message: 'Name is required.' }),
});

type CommitteeTypeFormData = z.infer<typeof committeeTypeSchema>;

type CommitteeTypeFormProps = {
  committeeType?: Omit<CommitteeType, 'id'>;
  onSave: (data: CommitteeTypeFormData) => void;
  onCancel: () => void;
};

export function CommitteeTypeForm({
  committeeType,
  onSave,
  onCancel,
}: CommitteeTypeFormProps) {
  const form = useForm<CommitteeTypeFormData>({
    resolver: zodResolver(committeeTypeSchema),
    defaultValues: committeeType
      ? committeeType
      : {
          name: '',
        },
  });

  const onSubmit = (data: CommitteeTypeFormData) => {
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
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., President" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit">Save Committee Type</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
