'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface Step {
  id: string;
  name: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li
            key={step.name}
            className={cn('relative', { 'flex-1': stepIdx !== steps.length - 1 })}
          >
            <>
              {stepIdx < currentStep ? (
                <div className="group flex w-full items-center">
                  <span className="flex items-center px-6 py-2 text-sm font-medium">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary">
                      <Check className="h-6 w-6 text-primary-foreground" />
                    </span>
                    <span className="ml-4 hidden text-sm font-medium text-foreground md:inline-block">
                      {step.name}
                    </span>
                  </span>
                </div>
              ) : stepIdx === currentStep ? (
                <div
                  className="flex items-center px-6 py-2 text-sm font-medium"
                  aria-current="step"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary">
                    <span className="text-primary">{step.id}</span>
                  </span>
                  <span className="ml-4 hidden text-sm font-medium text-primary md:inline-block">
                    {step.name}
                  </span>
                </div>
              ) : (
                <div className="group flex items-center">
                  <span className="flex items-center px-6 py-2 text-sm font-medium">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-muted">
                      <span className="text-muted-foreground">{step.id}</span>
                    </span>
                    <span className="ml-4 hidden text-sm font-medium text-muted-foreground md:inline-block">
                      {step.name}
                    </span>
                  </span>
                </div>
              )}

              {stepIdx !== steps.length - 1 ? (
                <div
                  className="absolute right-0 top-0 hidden h-full w-5 md:block"
                  aria-hidden="true"
                >
                  <svg
                    className="h-full w-full text-muted"
                    viewBox="0 0 22 80"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0.5 0V30L10.5 40L0.5 50V80"
                      stroke="currentcolor"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              ) : null}
            </>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export type { Step };
