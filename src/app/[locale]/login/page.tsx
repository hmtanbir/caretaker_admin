'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter, Link } from '@/navigation';
import { Building2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useTranslations } from 'next-intl';

export default function LoginPage() {
  const t = useTranslations('Login');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const loginSchema = z.object({
    phone: z.string().min(1, { message: t('validation.phone_required') }),
    password: z.string().min(1, { message: t('validation.password_required') }),
  });

  type LoginFormValues = z.infer<typeof loginSchema>;

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    console.log('Login attempt with:', data);

    setTimeout(() => {
      document.cookie = 'user=authenticated; path=/';
      toast({
        title: t('toast.success_title'),
        description: t('toast.success_description'),
        variant: 'success',
      });
      router.push('/reports');
      router.refresh();
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <Building2 className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">{t('page.title')}</CardTitle>
          <CardDescription>{t('page.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('page.phone_label')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('page.phone_placeholder')}
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('page.password_label')}</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder={t('page.password_placeholder')}
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading
                  ? t('page.submit_button_loading')
                  : t('page.submit_button')}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex-col items-center justify-center text-sm">
          <Separator className="my-4" />
          <p className="text-muted-foreground">
            {t('page.register_prompt')}
            <Link
              href="/register"
              className="ml-1 text-primary hover:underline"
            >
              {t('page.register_link')}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
