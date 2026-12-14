import { TRUST_ITEMS } from '@/data/catalog';

export function HeroSection() {
  return (
    <section className="hero">
      <video
        id="hero-video"
        src="/assets/hero-loop.mp4"
        poster="/assets/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="shade" />
      <div className="hero-inner wrap">
        <div className="kicker">
          <span className="tape sm">Kurt USA.</span> Bite protection · Handmade in San Antonio, TX
        </div>
        <h1 className="h1">
          <span className="ln">
            <span>The bite is part of the job.</span>
          </span>
          <span className="ln">
            <span className="y">The injury isn&apos;t.</span>
          </span>
        </h1>
        <p className="lede">
          Bite suits, sleeves and K9 training gear built by hand for the decoys and handlers who stand in front of the
          dog — so every session ends the way it started.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#needs">
            Find your protection <span className="arr">→</span>
          </a>
          <a className="btn btn-ghost" href="#impact">
            See it take a bite
          </a>
        </div>
        <div className="trustbar">
          {TRUST_ITEMS.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              {item.subtitle}
            </div>
          ))}
        </div>
      </div>
      <span className="footage-note">Placeholder footage — replace with Kurt USA video</span>
    </section>
  );
}
