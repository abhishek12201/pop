'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { useModal } from '@/contexts/modal-context';
import { Button } from './ui/button';
import { Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Wallet = 'Xverse' | 'ArgentX';

export function WalletModal() {
  const { isWalletModalOpen, closeWalletModal } = useModal();
  const [step, setStep] = useState(0);
  const [selectedWallet, setSelectedWallet] = useState<Wallet | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleSelectWallet = (wallet: Wallet) => {
    setSelectedWallet(wallet);
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      setStep(1);
    }, 1500);
  };

  const resetAndClose = () => {
    // Delay reset to allow closing animation
    setTimeout(() => {
      setStep(0);
      setSelectedWallet(null);
      setIsConnected(false);
      setIsConnecting(false);
    }, 300);
    closeWalletModal();
  };

  return (
    <Dialog open={isWalletModalOpen} onOpenChange={resetAndClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {step === 0 ? 'Connect Wallet' : 'Confirm Donation'}
          </DialogTitle>
          <DialogDescription>
            This is a frontend-only demo. No real wallet will be connected.
          </DialogDescription>
        </DialogHeader>

        {step === 0 && (
          <div className="grid gap-4 py-4">
            <Button
              variant="outline"
              size="lg"
              className={cn(
                'h-16 justify-start text-left',
                isConnecting && selectedWallet !== 'Xverse' && 'opacity-50'
              )}
              onClick={() => handleSelectWallet('Xverse')}
              disabled={isConnecting}
            >
              <div className="flex w-full items-center justify-between">
                <span>Xverse Wallet (BTC)</span>
                {isConnecting && selectedWallet === 'Xverse' && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
              </div>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className={cn(
                'h-16 justify-start text-left',
                isConnecting && selectedWallet !== 'ArgentX' && 'opacity-50'
              )}
              onClick={() => handleSelectWallet('ArgentX')}
              disabled={isConnecting}
            >
              <div className="flex w-full items-center justify-between">
                <span>ArgentX (Starknet)</span>
                {isConnecting && selectedWallet === 'ArgentX' && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
              </div>
            </Button>
          </div>
        )}

        {step === 1 && (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-medium">Wallet Connected!</h3>
            <p className="text-sm text-muted-foreground">
              You have successfully simulated connecting your {selectedWallet}{' '}
              wallet.
            </p>
          </div>
        )}

        <DialogFooter>
          {step === 1 && (
            <Button onClick={resetAndClose} className="w-full">
              Proceed
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
