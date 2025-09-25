import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { SidebarNav } from './sidebar';
import { ConnectWalletButton } from '../connect-wallet-button';
import { UserMenu } from '../user-menu';
import { ThemeToggle } from '../theme-toggle';

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm md:px-6">
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col bg-card">
            <SidebarNav />
          </SheetContent>
        </Sheet>
      </div>
      <div className="w-full flex-1">
        {/* Can add search bar here if needed */}
      </div>
      <div className="flex items-center gap-4">
        <ConnectWalletButton />
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
