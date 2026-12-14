'use client';

import { FormEvent, useState } from 'react';

export function SiteFooter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("You're on the restock list (demo).");
    setEmail('');
  };

  return (
    <footer id="contact">
      <div className="cols wrap max">
        <div>
          <span className="tape">Kurt USA.</span>
          <p style={{ color: 'rgba(255,255,255,.6)', marginTop: '1.2rem', maxWidth: '22rem' }}>
            Bite protection and K9 training equipment, handmade in San Antonio, TX since 2003.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li>
              <a href="#demanet">Demanet bite suits</a>
            </li>
            <li>
              <a href="#needs">Arm &amp; leg sleeves</a>
            </li>
            <li>
              <a href="#shop">Bite developers</a>
            </li>
            <li>
              <a href="#vest">K9 vests</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li>
              <a href="#">Size &amp; fit guide</a>
            </li>
            <li>
              <a href="#">Return &amp; refund policy</a>
            </li>
            <li>
              <a href="#">Testimonials</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>252 509-4211</li>
            <li>kurtusamfg@gmail.com</li>
            <li>San Antonio, TX 78233</li>
          </ul>
          <form className="news" id="news" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="Email for restocks"
              aria-label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">Join</button>
          </form>
          <p id="news-msg" style={{ fontSize: '.85rem', color: 'var(--kurt)', marginTop: '.6rem', minHeight: '1.2em' }}>
            {message}
          </p>
        </div>
      </div>
      <div className="legal wrap max">
        <span>© 2026 Kurt USA. Concept mockup.</span>
        <span>Veteran-owned · Handmade in USA</span>
      </div>
    </footer>
  );
}
