'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';

import { usePathname, useRouter } from '@/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const getPageTitle = (pathname: string, t: (key: string) => string) => {
  const normalizedPath = pathname.substring(1) || '/';

  switch (normalizedPath) {
    case '/':
      return t('dashboard');
    case 'registry':
      return t('registry');
    case 'apartments':
      return t('apartments');
    case 'ledger':
      return t('ledger');
    case 'issues':
      return t('issues');
    case 'committee':
      return t('committee');
    case 'staff':
      return t('staff');
    case 'reports':
      return t('reports');
    case 'categories':
      return t('categories');
    case 'committee-role':
      return t('committee_role');
    case 'committee-type':
      return t('committee_type');
    case 'settings':
      return t('settings');
    default:
      if (normalizedPath.startsWith('registry/')) return t('registry');
      if (normalizedPath.startsWith('apartments/')) return t('apartments');
      if (normalizedPath.startsWith('ledger/')) return t('ledger');
      if (normalizedPath.startsWith('issues/')) return t('issues');
      if (normalizedPath.startsWith('staff/')) return t('staff');
      if (normalizedPath.startsWith('reports/')) return t('reports');
      if (normalizedPath.startsWith('categories/')) return t('categories');
      if (normalizedPath.startsWith('committee-role/')) return t('committee_role');
      if (normalizedPath.startsWith('committee-type/')) return t('committee_type');
      return 'PropTracker';
  }
};

export function Header() {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const t = useTranslations('Header');
  const title = getPageTitle(pathname, t);
  const locale = useLocale();
  const router = useRouter();

  const onSelectChange = (value: string) => {
    router.replace(pathname, { locale: value });
  };

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
      {isMobile && <SidebarTrigger />}
      <h1 className="text-lg font-semibold md:text-xl">{title}</h1>
      <div className="ml-auto">
        <Select defaultValue={locale} onValueChange={onSelectChange}>
          <SelectTrigger className="w-[100px]">
            <SelectValue placeholder={t('language')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">{t('english')}</SelectItem>
            <SelectItem value="bn">{t('bengali')}</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </header>
  );
}
