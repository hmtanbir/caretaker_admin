'use client';

import { useEffect, useState } from 'react';
import { CommitteeTypeForm } from '@/components/committee-type/committee-type-form';
import type { CommitteeType } from '@/lib/types';
import { getCommitteeTypeById } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation';

export default function EditCommitteeTypePage({
  params,
}: {
  params: { id: string };
}) {
  const [committeeType, setCommitteeType] = useState<CommitteeType | null>(
    null
  );
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  useEffect(() => {
    getCommitteeTypeById(params.id).then(setCommitteeType);
  }, [params.id]);

  const handleSave = (data: Omit<CommitteeType, 'id'>) => {
    // In a real app, you'd save this to a database.
    console.log('Updating committee type', params.id, data);
    toast({
      title: 'Success',
      description: 'The committee type has been updated successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/committee-type`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (!committeeType) {
    return (
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <div className="space-y-4 mt-8">
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Edit Committee Type
          </h2>
          <p className="text-muted-foreground">
            Update the name for {committeeType.name}.
          </p>
        </div>
      </div>
      <CommitteeTypeForm
        committeeType={committeeType}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
