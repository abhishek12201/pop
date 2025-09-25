
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Logo } from '../logo';
import {
  LayoutDashboard,
  HeartHandshake,
  Building2,
  Upload,
  GitBranch,
  Compass,
  Settings,
  QrCode,
  User,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/donate', icon: HeartHandshake, label: 'Donate' },
  { href: '/ngos', icon: Building2, label: 'NGOs' },
  { href: '/claim', icon: QrCode, label: 'Claim Aid' },
  {
    href: '/transparency-explorer',
    icon: Compass,
    label: 'Explorer',
  },
];

const bottomNavItems = [
  { href: '/profile', icon: User, label: 'Profile' },
  { href: '/settings', icon: Settings, label: 'Settings' }
];

export function Sidebar() {
  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-card px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center">
          <Logo />
        </div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navItems.map(item => (
                  <SidebarNavItem key={item.href} {...item} />
                ))}
              </ul>
            </li>
            <li className="mt-auto">
              <ul role="list" className="-mx-2 space-y-1">
                {bottomNavItems.map(item => (
                  <SidebarNavItem key={item.href} {...item} />
                ))}
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export function SidebarNav() {
  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-card px-6 pb-4">
      <div className="flex h-16 shrink-0 items-center">
        <Logo />
      </div>
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navItems.map(item => (
                <SidebarNavItem key={item.href} {...item} />
              ))}
            </ul>
          </li>
          <li className="mt-auto">
            <ul role="list" className="-mx-2 space-y-1">
              {bottomNavItems.map(item => (
                <SidebarNavItem key={item.href} {...item} />
              ))}
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  );
}

function SidebarNavItem({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== '/dashboard' && pathname.startsWith(href));

  return (
    <li>
      <Link
        href={href}
        className={cn(
          'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6',
          isActive
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-accent hover:text-foreground'
        )}
      >
        <Icon
          className={cn(
            'h-6 w-6 shrink-0',
            isActive
              ? 'text-primary-foreground'
              : 'text-muted-foreground group-hover:text-foreground'
          )}
          aria-hidden="true"
        />
        {label}
      </Link>
    </li>
  );
}
