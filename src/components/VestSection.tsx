export function VestSection() {
  return (
    <section className="vest" id="vest">
      <div className="media" id="vest-media">
        <img src="/assets/photos/388116d6.webp" alt="Working K9 in a tactical vest on a bite" />
      </div>
      <div className="shade" />
      <div className="copy wrap">
        <div>
          <div className="kicker" style={{ color: 'rgba(255,255,255,.6)', marginBottom: '1rem' }}>
            Tactical K-9 Systems
          </div>
          <h2 className="h2">Protect your partner too.</h2>
          <p className="lede" style={{ marginTop: '1rem' }}>
            The TK9S vest is built for working dogs on patrol and special operations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '.8rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="mono" style={{ color: 'rgba(255,255,255,.75)' }}>
            From $525
          </span>
          <a className="btn btn-primary" href="#">
            Shop K9 vests <span className="arr">→</span>
          </a>
        </div>
      </div>
      <span className="footage-note">Photo source to confirm</span>
    </section>
  );
}
