'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import {
  CartItem,
  IMPACT_FRAME_COUNT,
  IMPACT_MARKS,
  IMPACT_STATES,
  Product,
} from '@/data/catalog';
import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { LabelBand } from './LabelBand';
import { ImpactStudy } from './ImpactStudy';
import { NeedsSection } from './NeedsSection';
import { DemanetSection } from './DemanetSection';
import { ShopSection } from './ShopSection';
import { VestSection } from './VestSection';
import { AssuranceSection } from './AssuranceSection';
import { SiteFooter } from './SiteFooter';
import { CartDrawer } from './CartDrawer';
import { Toast, ToastMessage } from './Toast';

gsap.registerPlugin(ScrollTrigger, Flip);

export function KurtStorefront() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const drawFrameRef = useRef<(index: number) => void>(() => {});
  const toastIdRef = useRef(0);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string) => {
    toastIdRef.current += 1;
    setToast({ id: toastIdRef.current, text });
  }, []);

  const handleQuickAction = useCallback(
    (product: Product) => {
      if (product.price === null) {
        showToast('Demo: opens product page to choose size & options');
        return;
      }
      const price = product.price;
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { ...product, price, qty: 1 }];
      });
      showToast(`Added · ${product.name}`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleCheckout = useCallback(() => {
    showToast(cart.length ? 'Demo · checkout not connected' : 'Your cart is empty');
  }, [cart.length, showToast]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const steps = gsap.utils.toArray<HTMLElement>('.step');
      const stateEl = document.getElementById('state');
      const tcEl = document.getElementById('tc');

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          reduce: '(prefers-reduced-motion: reduce)',
          desktop: '(min-width: 901px)',
        },
        (c) => {
          const conditions = c.conditions ?? {};
          const motion = Boolean(conditions.motion);
          const desktop = Boolean(conditions.desktop);

          /* Hero */
          if (motion) {
            gsap.from('.hero .ln>span', {
              yPercent: 105,
              duration: 1,
              ease: 'expo.out',
              stagger: 0.1,
              delay: 0.15,
            });
            gsap.from('.hero .lede, .hero-ctas, .trustbar', {
              y: 24,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.08,
              delay: 0.45,
            });
            gsap.to('#hero-video', {
              scale: 1.12,
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
            gsap.to('.hero-inner', {
              y: -80,
              opacity: 0.2,
              ease: 'none',
              scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
          } else {
            const heroVideo = document.getElementById('hero-video') as HTMLVideoElement | null;
            heroVideo?.pause();
          }

          /* Label band — moves with scroll, speeds up with velocity */
          const band = document.getElementById('band');
          if (band) {
            const loop = gsap.to(band, {
              xPercent: -33.333,
              repeat: -1,
              duration: 40,
              ease: 'none',
            });
            if (!motion) loop.pause();
            ScrollTrigger.create({
              start: 0,
              end: 'max',
              onUpdate: (s) => {
                if (!motion) return;
                const v = s.getVelocity();
                const d = v < 0 ? -1 : 1;
                gsap.to(loop, {
                  timeScale: gsap.utils.clamp(1, 8, 1 + Math.abs(v) / 250) * d,
                  duration: 0.15,
                  overwrite: true,
                  onComplete: () => {
                    gsap.to(loop, { timeScale: d, duration: 1 });
                  },
                });
              },
            });
          }

          /* Impact study — pinned frame scrub */
          if (steps.length > 0 && stateEl && tcEl) {
            const seqObj = { f: 0 };
            gsap.set(steps, { opacity: 0, y: 30 });
            gsap.set(steps[0], { opacity: 1, y: 0 });
            let active = 0;

            const setStep = (k: number) => {
              if (k === active) return;
              gsap.to(steps[active], {
                opacity: 0,
                y: -30,
                duration: 0.35,
                ease: 'power2.in',
                overwrite: true,
              });
              gsap.fromTo(
                steps[k],
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', delay: 0.1, overwrite: true }
              );
              stateEl.textContent = IMPACT_STATES[k][0];
              gsap.to(stateEl, { color: IMPACT_STATES[k][1], duration: 0.3 });
              active = k;
            };

            const tbar = document.getElementById('tbar');
            const meter = document.getElementById('meter');

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: '#impact-stage',
                  start: 'top top',
                  end: motion ? (desktop ? '+=320%' : '+=220%') : '+=100%',
                  pin: true,
                  scrub: motion ? 0.4 : false,
                  onUpdate: (s) => {
                    const p = s.progress;
                    let k = 0;
                    IMPACT_MARKS.forEach((m, i) => {
                      if (p >= m) k = i;
                    });
                    setStep(k);
                    if (tbar) tbar.style.width = `${p * 100}%`;
                    if (meter) meter.style.width = `${Math.min(1, p / 0.55) * 100}%`;
                    tcEl.textContent = `00:0${(p * 5).toFixed(1)}`;
                  },
                },
              })
              .to(seqObj, {
                f: motion ? IMPACT_FRAME_COUNT - 1 : 40,
                ease: 'none',
                onUpdate: () => drawFrameRef.current(Math.round(seqObj.f)),
              });

            stateEl.style.color = IMPACT_STATES[0][1];
          }

          if (!motion) return;

          /* Section heading reveals */
          gsap.utils.toArray<HTMLElement>('.sec-head h2, .demanet h2').forEach((h) => {
            gsap.from(h.querySelectorAll('.reveal-line>span'), {
              yPercent: 110,
              duration: 1,
              ease: 'expo.out',
              stagger: 0.08,
              scrollTrigger: { trigger: h, start: 'top 85%' },
            });
          });

          /* Need tiles rise in */
          gsap.from('.need', {
            y: 60,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: '#needs-grid', start: 'top 82%' },
          });

          /* Demanet photo parallax */
          gsap.utils.toArray<HTMLImageElement>('.photo-pair img').forEach((im) => {
            const up = Number(im.dataset.speed) < 0;
            gsap.fromTo(
              im,
              { yPercent: up ? -15 : 0 },
              {
                yPercent: up ? 0 : -15,
                ease: 'none',
                scrollTrigger: {
                  trigger: '.photo-pair',
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          });
          gsap.from('.lineup a', {
            x: -30,
            opacity: 0,
            stagger: 0.07,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.lineup', start: 'top 85%' },
          });

          /* Products */
          gsap.from('.prod', {
            y: 40,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.04,
            scrollTrigger: { trigger: '#products', start: 'top 85%' },
          });

          /* Vest — frame opens to full bleed as you scroll in */
          gsap
            .timeline({
              scrollTrigger: {
                trigger: '#vest',
                start: 'top 80%',
                end: 'top top',
                scrub: true,
              },
            })
            .to('#vest-media', { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' })
            .fromTo('#vest-media img', { yPercent: -10 }, { yPercent: 0, ease: 'none' }, 0);

          gsap.from('.vest .copy > *', {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: '#vest', start: 'top 20%' },
          });

          /* Assurance numbers */
          gsap.from('.assure>div', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.assure', start: 'top 85%' },
          });
          gsap.from('.custom', {
            clipPath: 'inset(0 0 100% 0 round 6px)',
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: '.custom', start: 'top 85%' },
          });
        }
      );

      /* Header hides on scroll down, returns on scroll up */
      const hdr = document.getElementById('hdr');
      if (hdr) {
        ScrollTrigger.create({
          start: 200,
          end: 'max',
          onUpdate: (s) => hdr.classList.toggle('hide', s.direction === 1 && s.scroll() > 400),
        });
      }

      return () => {
        mm.revert();
      };
    }, rootRef);

    const onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoadRefresh);
    document.fonts?.ready.then(onLoadRefresh).catch(() => {});

    return () => {
      window.removeEventListener('load', onLoadRefresh);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <SiteHeader
        cartCount={cartCount}
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onCloseMenu={() => setMenuOpen(false)}
        onOpenCart={() => setCartOpen(true)}
      />
      <main id="top">
        <HeroSection />
        <LabelBand />
        <ImpactStudy drawFrameRef={drawFrameRef} />
        <NeedsSection />
        <DemanetSection />
        <ShopSection onQuickAction={handleQuickAction} />
        <VestSection />
        <AssuranceSection />
      </main>
      <SiteFooter />
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onCheckout={handleCheckout}
      />
      <Toast toast={toast} />
    </div>
  );
}
