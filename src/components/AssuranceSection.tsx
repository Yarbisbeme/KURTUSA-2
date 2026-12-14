import { ASSURANCE_ITEMS } from '@/data/catalog';

export function AssuranceSection() {
  return (
    <section className="sec wrap max on-light" id="custom">
      <div className="assure">
        {ASSURANCE_ITEMS.map((item) => (
          <div key={item.n}>
            <div className="n">{item.n}</div>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
      <div className="custom" style={{ marginTop: 'clamp(3rem,6vw,5rem)' }}>
        <div>
          <div className="kicker" style={{ color: 'rgba(20,21,24,.6)', marginBottom: '.8rem' }}>
            Custom shop
          </div>
          <h2 className="h2">
            Gear made for your dog,
            <br />
            your unit, your measurements.
          </h2>
          <p className="lede" style={{ marginTop: '1rem' }}>
            Custom colors, labels and sizing — built to order by the same hands that make our catalog.
          </p>
        </div>
        <a className="btn btn-dark" href="#contact">
          Request a custom build <span className="arr">→</span>
        </a>
      </div>
    </section>
  );
}
