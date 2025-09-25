
'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Stepper, Step } from '@/components/stepper';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  QrCode,
  Loader2,
  Copy,
  Wallet,
  PartyPopper
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';

const steps = [
  { id: '01', name: 'Enter Credential' },
  { id: '02', name: 'Generate Proof' },
  { id: '03', name: 'Claim Funds' },
];

export default function ClaimPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [credential, setCredential] = useState("cred_r_1001_mock_data_string...");
  const [isClaiming, setIsClaiming] = useState(false);
  const [isClaimed, setIsClaimed] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [proofGenerated, setProofGenerated] = useState(false);
  const { toast } = useToast();
  const [payoutMethod, setPayoutMethod] = useState<'stealth' | 'existing'>('stealth');
  const [starknetAddress, setStarknetAddress] = useState('');

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleGenerateProof = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setProofGenerated(true);
      toast({
        title: 'Proof Generated',
        description: 'A simulated ZK proof has been created.',
      });
      nextStep();
    }, 3000);
  };
  
  const handleClaim = () => {
    setIsClaiming(true);
    // Simulate final claim
    setTimeout(() => {
        setIsClaimed(true);
        setIsClaiming(false);
    }, 1500);
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
    });
  };

  const isNextDisabled = () => {
    if (currentStep === 0) return !credential;
    if (currentStep === 1) return !proofGenerated;
    return false;
  }
  
  const isClaimDisabled = () => {
      if (isClaiming) return true;
      if (payoutMethod === 'existing') return !starknetAddress;
      return false;
  }

  const handlePayoutChange = (value: 'stealth' | 'existing') => {
    setPayoutMethod(value);
    if (value === 'stealth') {
      setStarknetAddress('');
    }
  }


  if (isClaimed) {
    return (
      <Card className="mx-auto max-w-2xl text-center">
        <CardHeader>
          <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
            <PartyPopper className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="pt-4 text-2xl">
            Claim Successful!
          </CardTitle>
          <CardDescription>
            Your funds have been sent to your new stealth address.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-secondary p-4 text-left">
            <p className="text-sm text-muted-foreground">
              Simulated Stealth Address
            </p>
            <div className="flex items-center justify-between">
                <p className="break-all font-mono">
                stark_pop_1a2b3c4d5e6f...
                </p>
                <Button variant="ghost" size="icon" onClick={() => handleCopy("stark_pop_1a2b3c4d5e6f...")}>
                    <Copy className="h-4 w-4" />
                </Button>
            </div>
          </div>
           <div className="rounded-md bg-secondary p-4 text-left">
            <p className="text-sm text-muted-foreground">
              Simulated Transaction Hash
            </p>
             <div className="flex items-center justify-between">
                <p className="break-all font-mono">
                    0xPOP_CLAIM_01_SIMULATED
                </p>
                 <Button variant="ghost" size="icon" onClick={() => handleCopy("0xPOP_CLAIM_01_SIMULATED")}>
                    <Copy className="h-4 w-4" />
                </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => window.location.reload()}
            className="w-full"
          >
            Make Another Claim
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-2 text-center text-3xl font-bold">
        Claim Your Aid
      </h1>
      <p className="mb-8 text-center text-muted-foreground">
        Follow the steps to privately claim your funds.
      </p>

      <Stepper currentStep={currentStep} steps={steps} />

      <div className="mt-10">
        {currentStep === 0 && (
          <Card>
            <CardHeader>
               <div className="flex items-center gap-4">
                <QrCode className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle>Enter Your Credential</CardTitle>
                    <CardDescription>
                        Paste the credential code you received from the NGO.
                    </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Label htmlFor="credential-code">Credential Code</Label>
              <Textarea
                id="credential-code"
                placeholder="Paste your credential here..."
                rows={5}
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
              />
               <p className="text-sm text-muted-foreground mt-2">
                This credential proves eligibility only. It contains no PII in this demo.
              </p>
            </CardContent>
          </Card>
        )}
        
        {currentStep === 1 && (
            <Card className="text-center">
                 <CardHeader>
                    <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                        {isGenerating 
                            ? <Loader2 className="h-12 w-12 text-primary animate-spin" />
                            : <CheckCircle className="h-12 w-12 text-primary" />
                        }
                    </div>
                    <CardTitle>Generate ZK Proof</CardTitle>
                    <CardDescription>
                        To claim funds, you need to generate a private proof of eligibility. This action is simulated.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleGenerateProof} size="lg" className="w-full" disabled={isGenerating}>
                        {isGenerating ? "Generating Proof..." : "Generate Proof"}
                    </Button>
                     <p className="text-sm text-muted-foreground mt-4">
                       This process happens on your device to protect your identity.
                    </p>
                </CardContent>
            </Card>
        )}

        {currentStep === 2 && (
          <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Wallet className="h-8 w-8 text-primary" />
                    <div>
                        <CardTitle>Choose Payout Method</CardTitle>
                        <CardDescription>
                            Select where you want to receive your funds.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={payoutMethod}
                onValueChange={(value) => handlePayoutChange(value as 'stealth' | 'existing')}
              >
                <Label
                  htmlFor="stealth"
                  className="flex cursor-pointer flex-col rounded-md border p-4 hover:bg-accent has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent"
                >
                  <div className="flex items-center mb-2">
                     <RadioGroupItem value="stealth" id="stealth" />
                     <p className="ml-2 font-semibold">Create Stealth Wallet (Simulated)</p>
                  </div>
                  <p className="text-sm text-muted-foreground ml-6">
                    Recommended for privacy. A new, private address will be created for you.
                  </p>
                </Label>
                <Label
                  htmlFor="existing"
                  className="flex cursor-pointer flex-col rounded-md border p-4 hover:bg-accent has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent"
                >
                    <div className="flex items-center mb-2">
                        <RadioGroupItem value="existing" id="existing" />
                        <p className="ml-2 font-semibold">Use Existing Starknet Address</p>
                    </div>
                  <div className="ml-6 mt-2">
                     <Input 
                        placeholder="Enter your Starknet address (0x...)" 
                        value={starknetAddress}
                        onChange={(e) => setStarknetAddress(e.target.value)}
                        onClick={() => setPayoutMethod('existing')}
                        onFocus={() => setPayoutMethod('existing')}
                     />
                  </div>
                </Label>
              </RadioGroup>
            </CardContent>
             <CardFooter>
                <Button onClick={handleClaim} size="lg" className="w-full" disabled={isClaimDisabled()}>
                    {isClaiming ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Claiming...</> : 'Claim Funds'}
                </Button>
            </CardFooter>
          </Card>
        )}
      </div>

      <div className="mt-8 flex justify-between">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 0 || isGenerating || isClaiming}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        {currentStep < 2 && (
          <Button onClick={nextStep} disabled={isNextDisabled()}>
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
