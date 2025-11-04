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
import type { CommitteeRole } from '@/lib/types';

const committeeRoleSchema = z.object({
  name: z.string().min(1, { message: 'Name is required.' }),
});

type CommitteeRoleFormData = z.infer<typeof committeeRoleSchema>;

type CommitteeRoleFormProps = {
  committeeRole?: Omit<CommitteeRole, 'id'>;
  onSave: (data: CommitteeRoleFormData) => void;
  onCancel: () => void;
};

export function CommitteeRoleForm({
  committeeRole,
  onSave,
  onCancel,
}: CommitteeRoleFormProps) {
  const form = useForm<CommitteeRoleFormData>({
    resolver: zodResolver(committeeRoleSchema),
    defaultValues: committeeRole
      ? committeeRole
      : {
          name: '',
        },
  });

  const onSubmit = (data: CommitteeRoleFormData) => {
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
              <Button type="submit">Save Committee Role</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
