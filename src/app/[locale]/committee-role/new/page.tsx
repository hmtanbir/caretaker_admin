'use client';

import { CommitteeRoleForm } from '@/components/committee-role/committee-role-form';
import type { CommitteeRole } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { usePathname } from 'next/navigation';

export default function NewCommitteeRolePage() {
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const handleSave = (data: Omit<CommitteeRole, 'id'>) => {
    // In a real app, you'd save this to a database.
    console.log('Saving new committee role', data);
    toast({
      title: 'Success',
      description: 'The new committee role has been added successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/committee-role`);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Add New Committee Role
          </h2>
          <p className="text-muted-foreground">
            Fill in the name to add a new committee role.
          </p>
        </div>
      </div>
      <CommitteeRoleForm onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
