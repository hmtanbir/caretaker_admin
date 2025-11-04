'use client';

import { IssueForm, type IssueFormData } from '@/components/issues/issue-form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { usePathname } from 'next/navigation';

export default function NewIssuePage() {
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const handleSave = (data: IssueFormData) => {
    // In a real app, you'd save this to a database.
    console.log('Saving new issue', data);
    toast({
      title: 'Success',
      description: 'The new issue has been created successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/issues`);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Create New Issue
          </h2>
          <p className="text-muted-foreground">
            Fill in the details to report a new issue.
          </p>
        </div>
      </div>
      <IssueForm onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
