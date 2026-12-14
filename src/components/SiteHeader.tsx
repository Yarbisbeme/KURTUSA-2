'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { NAV_LINKS } from '@/data/catalog';

interface SiteHeaderProps {
  cartCount: number;
  menuOpen: boolean;
  onOpenMenu: () => void;
  onCloseMenu: () => void;
  onOpenCart: () => void;
}

export function SiteHeader({
  cartCount,
  menuOpen,
  onOpenMenu,
  onCloseMenu,
  onOpenCart,
}: SiteHeaderProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const countRef = useRef<HTMLElement | null>(null);
  const hasMountedMenu = useRef(false);
  const prevCartCount = useRef(cartCount);

  useEffect(() => {
    if (!hasMountedMenu.current) {
      hasMountedMenu.current = true;
      return;
    }
    const mm = menuRef.current;
    if (!mm) return;

    if (menuOpen) {
      gsap.to(mm, { clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: 'expo.out' });
    } else {
      gsap.to(mm, { clipPath: 'inset(0 0 100% 0)', duration: 0.4, ease: 'power3.in' });
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, onCloseMenu]);

  useEffect(() => {
    if (cartCount > prevCartCount.current && countRef.current) {
      gsap.fromTo(
        countRef.current,
        { scale: 1.6 },
        { scale: 1, duration: 0.4, ease: 'back.out(3)' }
      );
    }
    prevCartCount.current = cartCount;
  }, [cartCount]);

  return (
    <>
      <div className="concept">
        Redesign concept v3 · mockup for internal review · not the official store · checkout disabled
      </div>

      <header className="site wrap" id="hdr">
        <a href="#top" aria-label="Kurt USA home">
          <span className="tape">Kurt USA.</span>
        </a>
        <nav className="primary" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a key={item.index} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="h-actions">
          <label className="search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" placeholder="Search gear" aria-label="Search" />
          </label>
          <button className="icon-btn menu-btn" id="menu-open" aria-label="Menu" onClick={onOpenMenu}>
            Menu
          </button>
          <button className="icon-btn" id="cart-open" aria-label="Cart" onClick={onOpenCart}>
            Cart <b id="cart-count" ref={countRef}>{cartCount}</b>
          </button>
        </div>
      </header>

      <div id="mmenu" ref={menuRef} aria-hidden={!menuOpen}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.6rem' }}>
          <span className="tape">Kurt USA.</span>
          <button className="btn btn-ghost btn-sm" id="menu-close" onClick={onCloseMenu}>
            Close
          </button>
        </div>
        {NAV_LINKS.map((item) => (
          <a key={item.index} href={item.href} onClick={onCloseMenu}>
            {item.label} <span>{item.index}</span>
          </a>
        ))}
      </div>
    </>
  );
}
