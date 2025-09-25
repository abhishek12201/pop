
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  FileCheck2,
  List,
  PartyPopper,
  Repeat,
  Target,
  Loader2,
} from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Calendar as CalendarIcon } from 'lucide-react';

const steps = [
  { id: '01', name: 'Select Recipients' },
  { id: '02', name: 'Define Rules' },
  { id: '03', name: 'Deploy' },
];

export default function CreateDistributionPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);
  const [isDeployed, setIsDeployed] = useState(false);
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const [recipientList, setRecipientList] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('');


  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleDeploy = () => {
    setIsDeploying(true);
    // Simulate deployment
    setTimeout(() => {
      setIsDeployed(true);
      setIsDeploying(false);
    }, 1500);
  };
  
  const isNextDisabled = () => {
      if(currentStep === 0) return !recipientList;
      if(currentStep === 1) return !amount || !frequency;
      return false;
  }

  if (isDeployed) {
    return (
      <Card className="mx-auto max-w-2xl text-center">
        <CardHeader>
          <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
            <PartyPopper className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="pt-4 text-2xl">
            Distribution Contract Deployed!
          </CardTitle>
          <CardDescription>
            Your rules have been deployed to a simulated Starknet contract.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-secondary p-4">
            <p className="text-sm text-muted-foreground">
              Simulated Contract ID
            </p>
            <p className="break-all font-mono">
              0xPOP_DIST_CONTRACT_SIM_01
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            You can now initiate fund distribution from this contract on the
            Distributions page.
          </p>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => window.location.reload()}
            className="w-full"
          >
            Create Another Distribution
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-2 text-center text-3xl font-bold">
        Create a New Distribution
      </h1>
      <p className="mb-8 text-center text-muted-foreground">
        Set up rules to distribute funds to a list of recipients.
      </p>

      <Stepper currentStep={currentStep} steps={steps} />

      <div className="mt-10">
        {currentStep === 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <List className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle>Select Recipient List</CardTitle>
                  <CardDescription>
                    Choose a pre-uploaded list of recipients.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Label htmlFor="recipient-list">Recipient List</Label>
              <Select value={recipientList} onValueChange={setRecipientList}>
                <SelectTrigger id="recipient-list">
                  <SelectValue placeholder="Select a list..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="list-1">
                    Refugees_India_Sept2025 (1,203 recipients)
                  </SelectItem>
                  <SelectItem value="list-2">
                    Flood_Victims_Kerala_Aug2025 (450 recipients)
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                Need to add a new list?{' '}
                <a href="/ngos" className="text-primary underline">
                  Upload a new CSV
                </a>.
              </p>
            </CardContent>
          </Card>
        )}

        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Repeat className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle>Set Distribution Rules</CardTitle>
                  <CardDescription>
                    Define when and how much each recipient can claim.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount per Recipient ($)</Label>
                  <Input id="amount" type="number" placeholder="e.g., 10" value={amount} onChange={(e) => setAmount(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select value={frequency} onValueChange={setFrequency}>
                    <SelectTrigger id="frequency">
                      <SelectValue placeholder="Select frequency..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="one-time">One-Time</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                 <div className="space-y-2">
                    <Label htmlFor="start-date">Distribution Start Date</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !date && 'text-muted-foreground'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, 'PPP') : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                 </div>
                 <div className="space-y-2">
                  <Label htmlFor="cap">Total Claims per Address</Label>
                  <Input id="cap" type="number" placeholder="e.g., 52" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        {currentStep === 2 && (
           <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                <Target className="h-12 w-12 text-primary" />
              </div>
              <CardTitle>Ready to Deploy</CardTitle>
              <CardDescription>
                Review and deploy your distribution rules to a smart contract. This action is simulated.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 rounded-md bg-secondary p-4 text-left">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipient List:</span>
                  <span>Refugees_India_Sept2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span>${amount} / recipient</span>
                </div>
                 <div className="flex justify-between">
                  <span className="text-muted-foreground">Frequency:</span>
                  <span className='capitalize'>{frequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Network:</span>
                  <span>Starknet (Simulated)</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleDeploy} size="lg" className="w-full" disabled={isDeploying}>
                {isDeploying ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Deploying...</>
                ) : 'Deploy Simulated Contract'}
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>

      <div className="mt-8 flex justify-between">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 0 || isDeploying}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        {currentStep < steps.length - 1 && (
          <Button onClick={nextStep} disabled={isNextDisabled()}>
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
