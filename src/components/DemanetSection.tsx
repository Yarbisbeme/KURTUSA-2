import { DEMANET_LINEUP } from '@/data/catalog';

export function DemanetSection() {
  return (
    <section className="demanet sec" id="demanet">
      <div className="grid2 wrap max">
        <div className="photo-pair">
          <div className="a">
            <img
              data-speed="-10"
              src="/assets/photos/b992218d.webp"
              alt="Decoy wearing a Demanet bite suit on the training field"
            />
          </div>
          <div className="b">
            <img data-speed="8" src="/assets/photos/d2ed3df7.webp" alt="Demanet jacket and bite pants" />
          </div>
        </div>
        <div>
          <div className="kicker" style={{ marginBottom: '1rem' }}>
            Demanet bite suits · since 2003
          </div>
          <h2 className="h2">
            <span className="reveal-line">
              <span>Full-body protection</span>
            </span>
            <span className="reveal-line">
              <span>for full commitment.</span>
            </span>
          </h2>
          <p className="lede" style={{ marginTop: '1.4rem' }}>
            When the work moves from sleeve to suit, the stakes change. Demanet suits are built to order in your size,
            for the discipline you compete or work in.
          </p>
          <div className="lineup">
            {DEMANET_LINEUP.map((item) => (
              <a href={item.href} key={item.name}>
                <span className="h3">{item.name}</span>
                <span className="p">{item.price}</span>
                <span>→</span>
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '.8rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <a className="btn btn-primary" href="#">
              Compare suits <span className="arr">→</span>
            </a>
            <a className="btn btn-ghost" href="#custom">
              Size &amp; fit guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
