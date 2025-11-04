'use client';

import {
  TransactionForm,
  type TransactionFormData,
} from '@/components/ledger/transaction-form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { usePathname } from 'next/navigation';
import { format } from 'date-fns';
import { getSuggestions } from '@/lib/data';

export default function NewTransactionPage() {
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const handleSave = (data: TransactionFormData) => {
    const transactionData = { ...data, date: format(data.date, 'yyyy-MM-dd') };
    // In a real app, you'd save this to a database.
    console.log('Saving new transaction', transactionData);
    toast({
      title: 'Success',
      description: 'The new transaction has been added successfully.',
      variant: 'success',
    });
    router.push(`/${locale}/ledger`);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Add New Transaction
          </h2>
          <p className="text-muted-foreground">
            Fill in the details to add a new transaction.
          </p>
        </div>
      </div>
      <TransactionForm
        onSave={handleSave}
        onCancel={handleCancel}
        getSuggestions={getSuggestions}
      />
    </div>
  );
}
