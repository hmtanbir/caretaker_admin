'use client';

import { CategoryForm } from '@/components/settings/category-form';
import type { MaintenanceCategory } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { usePathname } from 'next/navigation';

export default function NewCategoryPage() {
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const handleSave = (data: Omit<MaintenanceCategory, 'id'>) => {
    // In a real app, you'd save this to a database.
    console.log('Saving new category', data);
    toast({
      title: 'Success',
      description: 'The new category has been added successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/settings/categories`);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
       <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Add New Category</h2>
          <p className="text-muted-foreground">
            Fill in the details to add a new maintenance category.
          </p>
        </div>
      </div>
      <CategoryForm onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
