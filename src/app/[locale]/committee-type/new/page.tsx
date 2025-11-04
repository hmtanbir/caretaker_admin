'use client';

import { CommitteeTypeForm } from '@/components/committee-type/committee-type-form';
import type { CommitteeType } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { usePathname } from 'next/navigation';

export default function NewCommitteeTypePage() {
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const handleSave = (data: Omit<CommitteeType, 'id'>) => {
    // In a real app, you'd save this to a database.
    console.log('Saving new committee type', data);
    toast({
      title: 'Success',
      description: 'The new committee type has been added successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/committee-type`);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Add New Committee Type
          </h2>
          <p className="text-muted-foreground">
            Fill in the name to add a new committee type.
          </p>
        </div>
      </div>
      <CommitteeTypeForm onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
