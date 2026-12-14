import { Fragment } from 'react';
import { BAND_ITEMS } from '@/data/catalog';

export function LabelBand() {
  return (
    <div className="band" aria-hidden="true">
      <div className="band-track" id="band">
        {[0, 1, 2].map((copy) => (
          <Fragment key={copy}>
            {BAND_ITEMS.map((text) => (
              <Fragment key={`${copy}-${text}`}>
                <span className="tape">Kurt USA.</span>
                <span className="txt">{text}</span>
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
