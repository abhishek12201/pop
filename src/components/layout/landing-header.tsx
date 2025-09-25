import Link from 'next/link';
import { Logo } from '../logo';
import { Button } from '../ui/button';
import { ConnectWalletButton } from '../connect-wallet-button';

export function LandingHeader() {
  return (
    <header className="absolute left-0 right-0 top-0 z-20 flex h-16 items-center justify-between bg-transparent px-4 lg:px-6">
      <Link
        href="/"
        className="flex items-center justify-center"
        prefetch={false}
      >
        <Logo />
      </Link>
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild>
          <Link href="/transparency-explorer">Explorer</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/dashboard">App</Link>
        </Button>
        <ConnectWalletButton />
      </div>
    </header>
  );
}
