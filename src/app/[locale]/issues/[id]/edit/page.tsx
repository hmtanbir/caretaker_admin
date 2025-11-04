'use client';

import { useEffect, useState } from 'react';
import { IssueForm, type IssueFormData } from '@/components/issues/issue-form';
import type { Issue } from '@/lib/types';
import { getIssueById } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function EditIssuePage({
  params,
}: {
  params: { id: string; locale: string };
}) {
  const [issue, setIssue] = useState<Issue | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    getIssueById(params.id).then(setIssue);
  }, [params.id]);

  const handleSave = (data: IssueFormData) => {
    // In a real app, you'd save this to a database.
    console.log('Updating issue', params.id, data);
    toast({
      title: 'Success',
      description: 'The issue has been updated successfully.',
      variant: 'success',
    });
    router.push(`/${params.locale}/issues`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (!issue) {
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
            Edit Issue
          </h2>
          <p className="text-muted-foreground">
            Update the details for this issue.
          </p>
        </div>
      </div>
      <IssueForm
        issue={issue}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
