
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PropertySettingsForm } from '@/components/settings/property-settings-form';
import { useTranslations } from 'next-intl';
import { AppearanceSettingsForm } from '@/components/settings/appearance-settings-form';

export default function SettingsPage() {
  const t = useTranslations('Settings.page');

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t('title')}</h2>
          <p className="text-muted-foreground">
            {t('description')}
          </p>
        </div>
      </div>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('property_details_title')}</CardTitle>
            <CardDescription>
              {t('property_details_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PropertySettingsForm />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t('appearance_title')}</CardTitle>
            <CardDescription>
              {t('appearance_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AppearanceSettingsForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
