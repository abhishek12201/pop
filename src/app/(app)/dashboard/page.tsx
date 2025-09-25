'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import mockData from '@/lib/mock-data.json';
import type { Donation } from '@/lib/types';
import { ArrowRight, Bitcoin, CircleDollarSign, HandHeart, RefreshCw } from 'lucide-react';
import { DonationDetailsModal } from '@/components/donation-details-modal';
import Link from 'next/link';

export default function DashboardPage() {
  const allDonations = mockData.donations as Donation[];
  const [showMockData, setShowMockData] = useState(false);
  const donations = showMockData ? allDonations : [];

  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(
    null
  );

  const CurrencyIcon = ({ currency }: { currency: 'BTC' | 'USDC' }) => {
    if (currency === 'BTC') {
      return <Bitcoin className="h-5 w-5 text-orange-400" />;
    }
    return <CircleDollarSign className="h-5 w-5 text-green-400" />;
  };

  return (
    <>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Donor Dashboard</h1>
            <p className="text-muted-foreground">
              View your donation history and impact.
            </p>
          </div>
          <div className='flex items-center gap-4'>
            <Button variant="outline" size="icon" onClick={() => setShowMockData(s => !s)} title='Toggle Mock Data'>
                <RefreshCw className='h-4 w-4'/>
            </Button>
            <Button asChild>
              <Link href="/donate">
                Make a New Donation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">My Donations</h2>
          {donations.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
              {donations.map(donation => (
                <Card
                  key={donation.id}
                  className="cursor-pointer transition-all hover:shadow-glow-accent/20"
                  onClick={() => setSelectedDonation(donation)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <CurrencyIcon currency={donation.currency} />
                          <span>${donation.amountUSD.toLocaleString()}</span>
                        </CardTitle>
                        <CardDescription>
                          {new Date(donation.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          donation.status === 'Distributed'
                            ? 'success'
                            : 'secondary'
                        }
                      >
                        {donation.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="truncate text-sm text-muted-foreground">
                      Tx: {donation.tx}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <div className="ml-auto flex items-center text-sm font-medium text-primary">
                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
             <Card className="flex flex-col items-center justify-center py-20 text-center">
                <CardHeader>
                    <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                        <HandHeart className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="mt-4">No Donations Yet</CardTitle>
                    <CardDescription>
                        It looks like you haven't made any donations.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/donate">
                            Make Your First Donation
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          )}
        </div>
      </div>
      <DonationDetailsModal
        donation={selectedDonation}
        isOpen={!!selectedDonation}
        onClose={() => setSelectedDonation(null)}
      />
    </>
  );
}
