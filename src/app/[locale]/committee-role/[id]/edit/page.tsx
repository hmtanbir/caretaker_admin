'use client';

import { useEffect, useState } from 'react';
import { CommitteeRoleForm } from '@/components/committee-role/committee-role-form';
import type { CommitteeRole } from '@/lib/types';
import { getCommitteeRoleById } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation';

export default function EditCommitteeRolePage({
  params,
}: {
  params: { id: string };
}) {
  const [committeeRole, setCommitteeRole] = useState<CommitteeRole | null>(
    null
  );
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  useEffect(() => {
    getCommitteeRoleById(params.id).then(setCommitteeRole);
  }, [params.id]);

  const handleSave = (data: Omit<CommitteeRole, 'id'>) => {
    // In a real app, you'd save this to a database.
    console.log('Updating committee role', params.id, data);
    toast({
      title: 'Success',
      description: 'The committee role has been updated successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/committee-role`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (!committeeRole) {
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
            Edit Committee Role
          </h2>
          <p className="text-muted-foreground">
            Update the name for {committeeRole.name}.
          </p>
        </div>
      </div>
      <CommitteeRoleForm
        committeeRole={committeeRole}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
