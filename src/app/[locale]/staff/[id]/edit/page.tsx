'use client';

import { useEffect, useState } from 'react';
import { StaffForm, type StaffFormData } from '@/components/staff/staff-form';
import type { Staff } from '@/lib/types';
import { getStaffById } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

export default function EditStaffPage({
  params,
}: {
  params: { id: string; locale: string };
}) {
  const [staff, setStaff] = useState<Staff | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    getStaffById(params.id).then(setStaff);
  }, [params.id]);

  const handleSave = (data: StaffFormData) => {
     const staffData = {
      ...data,
      joinDate: format(data.joinDate, 'yyyy-MM-dd'),
      leaveDate: data.leaveDate ? format(data.leaveDate, 'yyyy-MM-dd') : undefined,
    };
    // In a real app, you'd save this to a database.
    console.log('Updating staff member', params.id, staffData);
    toast({
      title: 'Success',
      description: 'The staff member has been updated successfully.',
      variant: 'success',
    });
    router.push(`/${params.locale}/staff`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (!staff) {
    return (
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <div className="space-y-4 mt-8">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-full" />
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
            Edit Staff Member
          </h2>
          <p className="text-muted-foreground">
            Update the details for {staff.fullName}.
          </p>
        </div>
      </div>
      <StaffForm staff={staff} onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
