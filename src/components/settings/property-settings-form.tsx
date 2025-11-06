
'use client';

import { useEffect, useState } from 'react';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getDistricts } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useTranslations } from 'next-intl';

export function PropertySettingsForm() {
  const t = useTranslations('Settings');
  const propertySettingsSchema = z.object({
    house_name: z.string().min(1, t('validation.house_name_required')),
    house_no: z.string().min(1, t('validation.house_no_required')),
    road_no: z.string().min(1, t('validation.road_no_required')),
    post_office: z.string().min(1, t('validation.post_office_required')),
    thana: z.string().min(1, t('validation.thana_required')),
    district: z.string().min(1, t('validation.district_required')),
  });
  type PropertySettingsFormData = z.infer<typeof propertySettingsSchema>;
  const [districts, setDistricts] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<PropertySettingsFormData>({
    resolver: zodResolver(propertySettingsSchema)
  });

  useEffect(() => {
    getDistricts().then(setDistricts);
  }, []);

  const onSubmit = (data: PropertySettingsFormData) => {
    console.log('Saving property settings:', data);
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
          name="house_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('property-form.house_name_label')}</FormLabel>
              <FormControl>
                <Input placeholder={t('property-form.house_name_placeholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="house_no"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('property-form.house_no_label')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('property-form.house_no_placeholder')} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="road_no"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('property-form.road_no_label')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('property-form.road_no_placeholder')} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FormField
            control={form.control}
            name="post_office"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('property-form.post_office_label')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('property-form.post_office_placeholder')} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="thana"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('property-form.thana_label')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('property-form.thana_placeholder')} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="district"
            render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('property-form.district_label')}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t('property-form.district_placeholder')} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {districts.map((district) => (
                        <SelectItem key={district} value={district}>
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit">{t('property-form.save')}</Button>
        </div>
      </form>
    </Form>
  );
}