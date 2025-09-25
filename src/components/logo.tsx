import { Shield, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="relative h-8 w-8">
        <Shield className="h-8 w-8 text-primary" strokeWidth={1.5} />
        <Heart className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 fill-primary text-primary" />
      </div>
      <span className="font-headline text-xl font-bold tracking-tight">
        PoP Rails
      </span>
    </div>
  );
}
