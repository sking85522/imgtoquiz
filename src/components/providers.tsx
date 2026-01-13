
"use client";

import type { ReactNode } from 'react';
import { FirebaseAuthProvider } from '@/hooks/use-auth';

type Props = {
  children: ReactNode;
};

export default function Providers({ children }: Props) {
  return (
    <FirebaseAuthProvider>
      {children}
    </FirebaseAuthProvider>
  );
}
