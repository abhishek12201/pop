'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Copy, FileCheck2, Users, HandHeart } from 'lucide-react';
import type { Donation } from '@/lib/types';

interface DonationDetailsModalProps {
  donation: Donation | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DonationDetailsModal({
  donation,
  isOpen,
  onClose,
}: DonationDetailsModalProps) {
  const { toast } = useToast();

  if (!donation) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: 'The proof hash has been copied.',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Donation Details</DialogTitle>
          <DialogDescription>
            Details for your ${donation.amountUSD} {donation.currency} donation.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {donation.status === 'Distributed' && donation.proof ? (
            <>
              <div className="flex items-center justify-between rounded-lg border bg-card p-3">
                <div className="flex items-center gap-3">
                  <FileCheck2 className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">Proof of Donation</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {donation.proof}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopy(donation.proof!)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between rounded-lg border bg-card p-3">
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">Impact</p>
                    <p className="text-xs text-muted-foreground">
                      Reached {donation.recipients} recipients
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-dashed bg-card p-8 text-center">
              <HandHeart className="h-10 w-10 text-muted-foreground" />
              <div className="space-y-1">
                <p className="font-semibold">Distribution Pending</p>
                <p className="text-sm text-muted-foreground">
                  Your donation is waiting to be distributed by an NGO. A proof
                  will be generated once it's complete.
                </p>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={onClose} variant="secondary" className="w-full">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
