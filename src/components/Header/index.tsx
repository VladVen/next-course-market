'use client';
import { memo } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { routes } from '@/components/Header/constants';
import UserDropDown from '@/components/Header/UserDropDown';
import { ThemeToggle } from '@/components/theme/theme-toggle';

import { cn } from '@/lib/utils';

const Header = () => {
  const { t } = useTranslation();
  const pathname = usePathname();

  return (
    <div className="bg-sidebar text-sidebar-foreground border-sidebar-border border-b px-4 py-2 flex justify-between items-center mb-2">
      <div className="flex gap-4">
        {routes.map(item => (
          <Link
            href={item.to}
            key={item.to}
            className={cn('font-semibold hover:underline underline-offset-4', {
              underline: pathname === item.to,
            })}
          >
            {t(item.label)}
          </Link>
        ))}
      </div>

      <div className="flex gap-4 items-center">
        <ThemeToggle />
        <UserDropDown />
      </div>
    </div>
  );
};

export default memo(Header);
