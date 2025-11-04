'use client';

import Link from 'next/link';
import { usePathname, useRouter } from '@/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
} from '@/components/ui/sidebar';
import {
  Building2,
  LayoutDashboard,
  UsersRound,
  BookText,
  Settings,
  Home,
  ClipboardList,
  AlertCircle,
  Users,
  UserCog,
  PieChart,
  LogOut,
  UserSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';

export function SidebarNav() {
  const pathname = usePathname();
  const t = useTranslations('Sidebar');
  const router = useRouter();

  const handleLogout = () => {
    // Clear the authentication cookie to log the user out
    document.cookie = 'user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    // Redirect to the login page
    router.push('/login');
  };

  const navItems = [
    {
      href: '/',
      icon: LayoutDashboard,
      label: t('dashboard'),
    },
    {
      href: '/registry',
      icon: UsersRound,
      label: t('registry'),
    },
    {
      href: '/apartments',
      icon: Home,
      label: t('apartments'),
    },
    {
      href: '/ledger',
      icon: BookText,
      label: t('ledger'),
    },
    {
      href: '/issues',
      icon: AlertCircle,
      label: t('issues'),
    },
    {
      href: '/committee',
      icon: Users,
      label: t('committee'),
    },
    {
      href: '/staff',
      icon: UserCog,
      label: t('staff'),
    },
    {
      href: '/reports',
      icon: PieChart,
      label: t('reports'),
    },
    {
      href: '/categories',
      icon: ClipboardList,
      label: t('categories'),
    },
    {
      href: '/committee-role',
      icon: Users,
      label: t('committee_role'),
    },
    {
      href: '/committee-type',
      icon: UserSquare,
      label: t('committee_type'),
    },
    {
      href: '/settings',
      icon: Settings,
      label: t('settings'),
    },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Building2 className="text-primary h-6 w-6" />
          <span className="text-lg font-semibold">PropTracker</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  className={cn('justify-start')}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>{t('logout')}</span>
        </Button>
        <p className="text-xs text-sidebar-foreground/50 p-2">
          © {new Date().getFullYear()} PropTracker Inc.
        </p>
      </SidebarFooter>
    </>
  );
}
