
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ArrowRight, HandHeart, CheckCircle, QrCode } from 'lucide-react';
import { Logo } from '@/components/logo';
import mockData from '@/lib/mock-data.json';
import { LandingHeader } from '@/components/layout/landing-header';

export default function LandingPage() {
  const { stats } = mockData;

  const howItWorks = [
    {
      icon: <HandHeart className="h-10 w-10 text-primary" />,
      title: '1. Donate',
      description:
        'Choose a currency and donate any amount. Your funds are pooled for distribution.',
    },
    {
      icon: <CheckCircle className="h-10 w-10 text-primary" />,
      title: '2. NGO Verifies',
      description:
        'Partner NGOs verify recipients based on need, issuing private digital credentials.',
    },
    {
      icon: <QrCode className="h-10 w-10 text-primary" />,
      title: '3. Recipient Claims',
      description:
        'Recipients use their credentials to privately claim aid without revealing their identity.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="relative w-full py-20 text-center md:py-32 lg:py-40 bg-grid-white/[0.05]">
          <div className="absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] pointer-events-none"></div>
          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-3xl space-y-6">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Proof-of-Poverty
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                A privacy-preserving protocol for direct and transparent
                micro-aid.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="transition-all duration-200 hover:shadow-glow-accent"
                >
                  <Link href="/dashboard">
                    Donate Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/ngos">For NGOs</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-secondary py-16 sm:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
              <div>
                <p className="text-4xl font-bold text-primary">
                  ${stats.totalDonatedUSD.toLocaleString()}
                </p>
                <p className="text-muted-foreground">Total Donated</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">
                  {stats.recipientsHelped.toLocaleString()}
                </p>
                <p className="text-muted-foreground">Recipients Helped</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">
                  {stats.ngosOnboarded}
                </p>
                <p className="text-muted-foreground">NGOs Onboarded</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A simple, transparent, and private process from donation to
                claim.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {howItWorks.map(step => (
                <Card
                  key={step.title}
                  className="border-glass bg-card/50 p-8 text-center shadow-soft backdrop-blur-sm"
                >
                  <div className="mb-6 flex justify-center">{step.icon}</div>
                  <CardHeader className="p-0">
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardDescription className="mt-2 text-base text-muted-foreground">
                    {step.description}
                  </CardDescription>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-6">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Logo />
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} PoP Rails. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
