'use client';

import { StaffForm, type StaffFormData } from '@/components/staff/staff-form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { usePathname } from 'next/navigation';
import { format } from 'date-fns';

export default function NewStaffPage() {
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const handleSave = (data: StaffFormData) => {
    const staffData = {
      ...data,
      joinDate: format(data.joinDate, 'yyyy-MM-dd'),
      leaveDate: data.leaveDate ? format(data.leaveDate, 'yyyy-MM-dd') : undefined,
    };
    // In a real app, you'd save this to a database.
    console.log('Saving new staff member', staffData);
    toast({
      title: 'Success',
      description: 'The new staff member has been added successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/staff`);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Add New Staff Member</h2>
          <p className="text-muted-foreground">
            Fill in the details to add a new staff member.
          </p>
        </div>
      </div>
      <StaffForm onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
