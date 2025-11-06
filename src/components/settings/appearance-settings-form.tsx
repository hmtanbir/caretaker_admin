'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLocale, useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { usePathname, useRouter } from '@/navigation';

const appearanceSettingsSchema = z.object({
  language: z.string(),
});

type AppearanceSettingsFormData = z.infer<typeof appearanceSettingsSchema>;

export function AppearanceSettingsForm() {
  const t = useTranslations('Settings.appearance_form');
  const { toast } = useToast();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const form = useForm<AppearanceSettingsFormData>({
    resolver: zodResolver(appearanceSettingsSchema),
    defaultValues: {
      language: locale,
    },
  });

  const onLanguageChange = (lang: string) => {
    router.replace(pathname, { locale: lang });
  };

  const onSubmit = (data: AppearanceSettingsFormData) => {
    console.log('Saving appearance settings:', data);
    toast({
      title: t('toast.save_success_title'),
      description: t('toast.save_success_description'),
      variant: 'success',
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="language"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('language_label')}</FormLabel>
              <Select
                onValueChange={(value) => {
                  field.onChange(value);
                  onLanguageChange(value);
                }}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger className="w-[280px]">
                    <SelectValue placeholder={t('language_placeholder')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="en">{t('language_english')}</SelectItem>
                  <SelectItem value="bn">{t('language_bengali')}</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit">{t('save')}</Button>
        </div>
      </form>
    </Form>
  );
}
