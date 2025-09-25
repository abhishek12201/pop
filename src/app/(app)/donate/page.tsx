

'use client';

import { useState } from 'react';
import { Stepper, Step } from '@/components/stepper';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Bitcoin,
  CircleDollarSign,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  PartyPopper,
  Loader2,
} from 'lucide-react';
import { useModal } from '@/contexts/modal-context';

const steps = [
  { id: '01', name: 'Currency' },
  { id: '02', name: 'Amount' },
  { id: '03', name: 'Connect & Confirm' },
];

export default function DonatePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [currency, setCurrency] = useState<'BTC' | 'USDC' | ''>('');
  const [amount, setAmount] = useState('');
  const { openWalletModal } = useModal();
  const [isDonating, setIsDonating] = useState(false);
  const [isDonated, setIsDonated] = useState(false);

  const nextStep = () =>
    setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
  const prevStep = () => setCurrentStep(prev => (prev > 0 ? prev - 1 : prev));

  const handleConnect = () => {
    setIsDonating(true);
    openWalletModal();
    // In a real app, you'd wait for modal confirmation
    // and then proceed with the donation logic.
    // For this simulation, we just show a loader and then the success state.
    setTimeout(() => {
      setIsDonated(true);
      setIsDonating(false);
    }, 2000);
  };

  if (isDonated) {
    return (
      <Card className="mx-auto max-w-2xl text-center">
        <CardHeader>
          <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
            <PartyPopper className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="pt-4 text-2xl">
            Thank you for your donation!
          </CardTitle>
          <CardDescription>
            Your contribution makes a real difference. A simulated transaction
            hash has been generated.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-secondary p-4">
            <p className="text-sm text-muted-foreground">
              Simulated Transaction Hash
            </p>
            <p className="break-all font-mono">
              0xPOP_DONATE_TX_03_SIMULATED
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Your proof of donation will appear on your dashboard after the funds
            have been distributed by an NGO.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => window.location.reload()} className="w-full">
            Make Another Donation
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-2 text-center text-3xl font-bold">Make a Donation</h1>
      <p className="mb-8 text-center text-muted-foreground">
        Your support enables direct, private aid to those in need.
      </p>

      <Stepper currentStep={currentStep} steps={steps} />

      <div className="mt-10">
        {currentStep === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Choose Currency</CardTitle>
              <CardDescription>
                Select the cryptocurrency you want to donate with.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={currency}
                onValueChange={value => setCurrency(value as 'BTC' | 'USDC')}
              >
                <Label
                  htmlFor="btc"
                  className="flex cursor-pointer items-center rounded-md border p-4 hover:bg-accent has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent"
                >
                  <RadioGroupItem value="BTC" id="btc" className="sr-only" />
                  <Bitcoin className="mr-4 h-8 w-8 text-orange-400" />
                  <div>
                    <p className="font-semibold">Bitcoin (BTC)</p>
                    <p className="text-sm text-muted-foreground">
                      Donate on the Bitcoin network.
                    </p>
                  </div>
                </Label>
                <Label
                  htmlFor="usdc"
                  className="flex cursor-pointer items-center rounded-md border p-4 hover:bg-accent has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent"
                >
                  <RadioGroupItem value="USDC" id="usdc" className="sr-only" />
                  <CircleDollarSign className="mr-4 h-8 w-8 text-green-400" />
                  <div>
                    <p className="font-semibold">USD Coin (USDC)</p>
                    <p className="text-sm text-muted-foreground">
                      Donate on the Starknet network.
                    </p>
                  </div>
                </Label>
              </RadioGroup>
            </CardContent>
          </Card>
        )}

        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Enter Amount</CardTitle>
              <CardDescription>
                Specify how much you would like to donate.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[25, 50, 100, 250].map(val => (
                  <Button
                    key={val}
                    variant="outline"
                    onClick={() => setAmount(val.toString())}
                  >
                    ${val}
                  </Button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <Input
                  type="number"
                  placeholder="Or enter a custom amount"
                  className="pl-6"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="note">Donor Note (Optional)</Label>
                <Textarea
                  id="note"
                  placeholder="Add a public message to your donation..."
                  defaultValue=""
                />
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 2 && (
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                <CheckCircle className="h-12 w-12 text-primary" />
              </div>
              <CardTitle>Ready to Go</CardTitle>
              <CardDescription>
                Connect your wallet to finalize your simulated donation of $
                {amount} in {currency}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 rounded-md bg-secondary p-4 text-left">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span>
                    ${amount} {currency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Network:</span>
                  <span>
                    {currency === 'BTC' ? 'Bitcoin' : 'Starknet'} (Simulated)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Swap:</span>
                  <span className="text-accent2">
                    Atomiq Swap (Simulated)
                  </span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleConnect} size="lg" className="w-full" disabled={isDonating}>
                {isDonating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Confirming...</> : 'Connect Wallet & Confirm'}
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>

      <div className="mt-8 flex justify-between">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 0 || isDonating}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        {currentStep < 2 && (
          <Button
            onClick={nextStep}
            disabled={
              (currentStep === 0 && !currency) || (currentStep === 1 && !amount)
            }
          >
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
