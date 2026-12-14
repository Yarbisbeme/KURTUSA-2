import { NEEDS, PRODUCT_ASSET_BASE } from '@/data/catalog';

export function NeedsSection() {
  return (
    <section className="sec wrap max on-light" id="needs">
      <div className="sec-head">
        <div>
          <div className="kicker">Shop by exposure</div>
          <h2 className="h2">
            <span className="reveal-line">
              <span>Protection for every</span>
            </span>
            <span className="reveal-line">
              <span>stage of the work.</span>
            </span>
          </h2>
        </div>
        <p className="lede">The risk grows with the dog. Start where your training is today — we&apos;ll grow with you.</p>
      </div>
      <div className="needs" id="needs-grid">
        {NEEDS.map((n) => (
          <a className="need" href={n.go || '#shop'} data-stage={n.t} key={n.t}>
            <div className="pic">
              {n.img ? (
                <img src={`${PRODUCT_ASSET_BASE}${n.img}.webp`} alt="" />
              ) : (
                <img
                  src={`/assets/${n.photo}`}
                  alt=""
                  style={{ maxHeight: 260, borderRadius: 4 }}
                />
              )}
            </div>
            <div className="txt">
              <div className="risk">
                Exposure{' '}
                <i>
                  {[1, 2, 3].map((k) => (
                    <b key={k} className={k <= n.lvl ? 'on' : undefined} />
                  ))}
                </i>
              </div>
              <h3 className="h3">{n.t}</h3>
              <p className="muted" style={{ marginTop: '.45rem', fontSize: '.95rem' }}>
                {n.d}
              </p>
              <div className="go">
                <span>Shop {n.t.toLowerCase()}</span>
                <span className="arr">→</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
