'use client';

import { useEffect, useState } from 'react';
import {
  TransactionForm,
  type TransactionFormData,
} from '@/components/ledger/transaction-form';
import type { Transaction } from '@/lib/types';
import { getTransactions } from '@/lib/data'; // Assuming a function to get a single transaction by ID
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { getSuggestions } from '@/lib/data';


export default function EditTransactionPage({
  params,
}: {
  params: { id: string; locale: string };
}) {
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // This is not ideal, in a real app you'd fetch by ID
    getTransactions().then((transactions) => {
      const found = transactions.find((t) => t.id === params.id) || null;
      setTransaction(found);
    });
  }, [params.id]);

  const handleSave = (data: TransactionFormData) => {
    const transactionData = { ...data, date: format(data.date, 'yyyy-MM-dd') };
    // In a real app, you'd save this to a database.
    console.log('Updating transaction', params.id, transactionData);
    toast({
      title: 'Success',
      description: 'The transaction has been updated successfully.',
      variant: 'success',
    });
    router.push(`/${params.locale}/ledger`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (!transaction) {
    return (
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <div className="space-y-4 mt-8">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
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
            Edit Transaction
          </h2>
          <p className="text-muted-foreground">
            Update the details for this transaction.
          </p>
        </div>
      </div>
      <TransactionForm
        transaction={transaction}
        onSave={handleSave}
        onCancel={handleCancel}
        getSuggestions={getSuggestions}
      />
    </div>
  );
}
