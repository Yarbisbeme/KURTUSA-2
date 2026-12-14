'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export interface ToastMessage {
  id: number;
  text: string;
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  const toastRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = toastRef.current;
    if (!toast || !el) return;

    gsap.killTweensOf(el);
    gsap
      .timeline()
      .to(el, { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' })
      .to(el, { opacity: 0, y: 16, duration: 0.3, delay: 2 });
  }, [toast]);

  return (
    <div id="toast" ref={toastRef} role="status">
      {toast?.text ?? ''}
    </div>
  );
}
