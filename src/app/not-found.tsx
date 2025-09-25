import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Rocket } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background text-center">
        <div className="mx-auto w-fit rounded-full bg-primary/10 p-6">
            <Rocket className="h-16 w-16 text-primary" />
        </div>
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
        <p className="text-lg text-muted-foreground">
          Oops! The page you're looking for seems to have ventured into the
          unknown.
        </p>
      </div>
      <Button asChild size="lg">
        <Link href="/dashboard">Return to Dashboard</Link>
      </Button>
    </div>
  );
}
