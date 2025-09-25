'use client';

import { ModalProvider } from '@/contexts/modal-context';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return <ModalProvider>{children}</ModalProvider>;
}
