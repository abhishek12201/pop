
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { CheckCircle, DollarSign, Users, Upload, GitBranch } from 'lucide-react';
import mockData from '@/lib/mock-data.json';
import { RecipientUploader } from '@/components/recipient-uploader';
import Link from 'next/link';

export default function NgoDashboardPage() {
  const { ngos } = mockData;
  const ngo = ngos[0];
  const [showOnboarding, setShowOnboarding] = useState(true);

  if (showOnboarding) {
    return <NgoOnboarding onFinished={() => setShowOnboarding(false)} />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">NGO Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your distributions and recipients.
        </p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="recipients">Recipients</TabsTrigger>
          <TabsTrigger value="distributions">Distributions</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Funds Received
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${ngo.fundsReceivedUSD.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  Across all donations
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Recipients
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+1,203</div>
                <p className="text-xs text-muted-foreground">
                  Pending distribution
                </p>
              </CardContent>
            </Card>
             <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Distributions Made
                </CardTitle>
                <GitBranch className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5</div>
                 <p className="text-xs text-muted-foreground">
                  In the last 6 months
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="recipients" className="mt-6">
          <RecipientUploader />
        </TabsContent>
        <TabsContent value="distributions" className="mt-6">
           <Card>
            <CardHeader>
                <CardTitle>Create a New Distribution</CardTitle>
                <CardDescription>Set up rules to distribute funds to a list of recipients.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">
                    You can define how much each recipient receives, the frequency, and other parameters.
                </p>
                <Button asChild>
                  <Link href="/distributions/create">
                    Create Distribution
                  </Link>
                </Button>
            </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function NgoOnboarding({ onFinished }: { onFinished: () => void }) {
  // In a real app, this would be a multi-step form with state management
  return (
    <Card className="mx-auto max-w-2xl text-center">
      <CardHeader>
        <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
          <CheckCircle className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="pt-4 text-2xl">
          Welcome to PoP Rails
        </CardTitle>
        <CardDescription>
          This is a simulated onboarding flow. In a real application, you would
          complete a form to get verified.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          For this prototype, we'll skip the form and take you directly to the
          NGO dashboard.
        </p>
      </CardContent>
      <CardFooter>
        <Button onClick={onFinished} className="w-full">
          Go to Dashboard
        </Button>
      </CardFooter>
    </Card>
  );
}
