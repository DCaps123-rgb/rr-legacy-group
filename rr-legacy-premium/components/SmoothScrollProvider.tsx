'use client';

import { useSmoothScroll } from '@/lib/smoothScroll';

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useSmoothScroll();
  return <>{children}</>;
}
