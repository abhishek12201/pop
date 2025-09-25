'use client';

import { useModal } from '@/contexts/modal-context';
import { Button } from './ui/button';

export function ConnectWalletButton() {
  const { openWalletModal } = useModal();

  return (
    <Button onClick={openWalletModal} variant="outline">
      Connect Wallet
    </Button>
  );
}
