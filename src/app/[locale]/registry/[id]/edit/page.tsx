'use client';

import { useEffect, useState } from 'react';
import { PersonForm } from '@/components/registry/person-form';
import type { Person } from '@/lib/types';
import { getPersonById } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function EditPersonPage({ params }: { params: { id: string, locale: string } }) {
  const [person, setPerson] = useState<Person | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    getPersonById(params.id).then(setPerson);
  }, [params.id]);

  const handleSave = (data: Omit<Person, 'id' | 'initials'>) => {
    // In a real app, you'd save this to a database.
    console.log('Updating person', params.id, data);
    toast({
      title: 'Success',
      description: 'The person has been updated successfully.',
      variant: 'success',
    });
    router.push(`/${params.locale}/registry`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (!person) {
    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="space-y-2">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="space-y-4 mt-8">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-40 w-full" />
            </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Edit Person</h2>
          <p className="text-muted-foreground">
            Update the details for {person.name}.
          </p>
        </div>
      </div>
      <PersonForm person={person} onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
