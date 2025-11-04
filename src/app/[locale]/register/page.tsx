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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useRouter, Link } from '@/navigation';
import { Building2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useTranslations } from 'next-intl';

export default function RegisterPage() {
  const t = useTranslations('Register');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const registerSchema = z
    .object({
      phone: z.string().min(1, { message: t('validation.phone_required') }),
      password: z
        .string()
        .min(6, { message: t('validation.password_required') }),
      confirmPassword: z.string(),
      role: z.enum(['President', 'Secretary']),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('validation.passwords_dont_match'),
      path: ['confirmPassword'],
    });

  type RegisterFormValues = z.infer<typeof registerSchema>;

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      phone: '',
      password: '',
      confirmPassword: '',
      role: 'President',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    console.log('Registration attempt with:', {
      phone: data.phone,
      role: data.role,
    });

    setTimeout(() => {
      toast({
        title: t('toast.success_title'),
        description: t('toast.success_description'),
        variant: 'success',
      });
      router.push('/login');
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
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('page.confirm_password_label')}</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder={t('page.confirm_password_placeholder')}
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
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('page.role_label')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('page.role_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="President">
                          {t('page.role_president')}
                        </SelectItem>
                        <SelectItem value="Secretary">
                          {t('page.role_secretary')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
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
            {t('page.login_prompt')}
            <Link
              href="/login"
              className="ml-1 text-primary hover:underline"
            >
              {t('page.login_link')}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
