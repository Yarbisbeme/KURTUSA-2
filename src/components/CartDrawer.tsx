'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CartItem, PRODUCT_ASSET_BASE, formatMoney } from '@/data/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onCheckout,
}: CartDrawerProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const hasMounted = useRef(false);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;
    if (!backdrop || !drawer) return;

    if (isOpen) {
      gsap.to(backdrop, { autoAlpha: 1, duration: 0.25 });
      gsap.to(drawer, { x: 0, duration: 0.5, ease: 'expo.out' });
    } else {
      gsap.to(drawer, { x: '100%', duration: 0.35, ease: 'power3.in' });
      gsap.to(backdrop, { autoAlpha: 0, duration: 0.25 });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div id="backdrop" ref={backdropRef} onClick={onClose} />
      <aside id="drawer" ref={drawerRef} aria-label="Cart" aria-hidden={!isOpen}>
        <header>
          <b>
            Your cart (<span id="d-count">{totalCount}</span>)
          </b>
          <button type="button" className="btn btn-ghost btn-sm" id="cart-close" onClick={onClose}>
            Close
          </button>
        </header>
        <div id="cart-items">
          {items.length > 0 ? (
            items.map((item) => (
              <div className="ci" key={item.id}>
                <div className="pic">
                  <img src={`${PRODUCT_ASSET_BASE}${item.img}.webp`} alt="" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, lineHeight: 1.3 }}>{item.name}</div>
                  <div className="muted" style={{ fontSize: '.82rem' }}>
                    {item.stage}
                  </div>
                  <div className="qty">
                    <button
                      type="button"
                      aria-label="Decrease"
                      onClick={() => onUpdateQty(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase"
                      onClick={() => onUpdateQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <b className="mono" style={{ fontSize: '.9rem' }}>
                  {formatMoney(item.price * item.qty)}
                </b>
              </div>
            ))
          ) : (
            <p className="muted" style={{ padding: '2.5rem 0' }}>
              Your cart is empty.
            </p>
          )}
        </div>
        <footer>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>Subtotal</span>
            <span id="subtotal" className="mono">
              {formatMoney(subtotal)}
            </span>
          </div>
          <p className="ship">Shipping and taxes calculated at checkout.</p>
          <button type="button" className="btn btn-dark" id="checkout" onClick={onCheckout}>
            Checkout <span className="arr">→</span>
          </button>
        </footer>
      </aside>
    </>
  );
}
