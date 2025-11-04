'use client';

import { PersonForm } from '@/components/registry/person-form';
import type { Person } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function NewPersonPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSave = (data: Omit<Person, 'id' | 'initials'>) => {
    // In a real app, you'd save this to a database.
    console.log('Saving new person', data);
    toast({
      title: 'Success',
      description: 'The new person has been added successfully.',
      variant: 'success',
    });
    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
       <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Add New Person</h2>
          <p className="text-muted-foreground">
            Fill in the details to add a new owner or tenant.
          </p>
        </div>
      </div>
      <PersonForm onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
