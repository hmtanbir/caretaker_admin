'use client';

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
import { Card, CardContent } from '@/components/ui/card';
import type { Person, Apartment, CommitteeRole } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getApartments, getCommitteeRoles } from '@/lib/data';
import { useTranslations } from 'next-intl';

const personSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    type: z.enum(['Owner', 'Tenant']),
    property: z.string().min(1, 'Apartment is required'),
    contact: z.string().email('Invalid email address'),
    status: z.enum(['active', 'inactive']),
    phone1: z.string().min(1, 'Phone number is required'),
    phone2: z.string().optional(),
    nid: z.string().optional(),
    committeeRole: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.type === 'Tenant') {
        return !!data.nid && data.nid.length > 0;
      }
      return true;
    },
    {
      message: 'NID is required for tenants.',
      path: ['nid'],
    }
  );

type PersonFormData = z.infer<typeof personSchema>;

type PersonFormProps = {
  person?: Omit<Person, 'initials'>;
  onSave: (data: PersonFormData) => void;
  onCancel: () => void;
};

export function PersonForm({ person, onSave, onCancel }: PersonFormProps) {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [committeeRoles, setCommitteeRoles] = useState<CommitteeRole[]>([]);
  const t = useTranslations('Registry');

  const form = useForm<PersonFormData>({
    resolver: zodResolver(
      personSchema.refine(
        (data) => (data.type === 'Tenant' ? !!data.nid && data.nid.length > 0 : true),
        {
          message: t('validation.nid_required_for_tenant'),
          path: ['nid'],
        }
      )
    ),
    defaultValues: person
      ? person
      : {
          name: '',
          type: 'Tenant',
          property: '',
          contact: '',
          status: 'active',
          phone1: '',
          phone2: '',
          nid: '',
          committeeRole: '',
        },
  });

  useEffect(() => {
    getApartments().then(setApartments);
    getCommitteeRoles().then(setCommitteeRoles);
  }, []);

  const personType = form.watch('type');

  const onSubmit = (data: PersonFormData) => {
    const dataToSave = {
      ...data,
      committeeRole: data.committeeRole === 'none' ? '' : data.committeeRole,
    };
    onSave(dataToSave);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardContent className="space-y-6 pt-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form.name_label')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('form.name_placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form.type_label')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('form.type_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Owner">{t('form.owner')}</SelectItem>
                        <SelectItem value="Tenant">{t('form.tenant')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form.status_label')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('form.status_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="active">{t('form.status_active')}</SelectItem>
                        <SelectItem value="inactive">{t('form.status_inactive')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="property"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form.apartment_label')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('form.apartment_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {apartments.map((apt) => (
                          <SelectItem key={apt.id} value={apt.name}>
                            {apt.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="phone1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form.phone1_label')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('form.phone1_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form.phone2_label')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('form.phone2_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form.email_label')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('form.email_placeholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {personType === 'Tenant' ? (
                <FormField
                  control={form.control}
                  name="nid"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('form.nid_label')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('form.nid_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : (
                 <FormField
                  control={form.control}
                  name="committeeRole"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('form.committee_role_label')}</FormLabel>
                       <Select
                        onValueChange={field.onChange}
                        value={field.value || 'none'}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('form.committee_role_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="none">{t('form.committee_role_none')}</SelectItem>
                          {committeeRoles.map((type) => (
                            <SelectItem key={type.id} value={type.name}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={onCancel}>
                {t('form.cancel')}
              </Button>
              <Button type="submit">{t('form.save')}</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
