
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  HeartHandshake,
  Building2,
  List,
  Compass,
  QrCode
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/donate', icon: HeartHandshake, label: 'Donate' },
  { href: '/ngos', icon: Building2, label: 'NGOs' },
  { href: '/claim', icon: QrCode, label: 'Claim' },
  { href: '/transparency-explorer', icon: Compass, label: 'Explorer' },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 h-16 border-t border-border bg-card lg:hidden">
      <nav className="grid h-full grid-cols-5">
        {navItems.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 text-xs font-medium',
              pathname === item.href
                ? 'text-primary'
                : 'text-muted-foreground hover:text-primary'
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
