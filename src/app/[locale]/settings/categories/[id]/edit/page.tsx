'use client';

import { useEffect, useState } from 'react';
import { CategoryForm } from '@/components/settings/category-form';
import type { MaintenanceCategory } from '@/lib/types';
import { getCategoryById } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation';

export default function EditCategoryPage({ params }: { params: { id: string } }) {
  const [category, setCategory] = useState<MaintenanceCategory | null>(null);
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';


  useEffect(() => {
    getCategoryById(params.id).then(setCategory);
  }, [params.id]);

  const handleSave = (data: Omit<MaintenanceCategory, 'id'>) => {
    // In a real app, you'd save this to a database.
    console.log('Updating category', params.id, data);
    toast({
      title: 'Success',
      description: 'The category has been updated successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/settings/categories`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (!category) {
    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="space-y-2">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="space-y-4 mt-8">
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
          <h2 className="text-3xl font-bold tracking-tight">Edit Category</h2>
          <p className="text-muted-foreground">
            Update the details for {category.name}.
          </p>
        </div>
      </div>
      <CategoryForm category={category} onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
