'use client';

import { Fragment, MutableRefObject, useEffect, useRef } from 'react';
import {
  IMPACT_FRAME_COUNT,
  IMPACT_MARKS,
  IMPACT_STEPS,
  getImpactFrameSrc,
} from '@/data/catalog';

interface ImpactStudyProps {
  drawFrameRef: MutableRefObject<(index: number) => void>;
}

export function ImpactStudy({ drawFrameRef }: ImpactStudyProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const curFrameRef = useRef(0);

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;

    const frames: HTMLImageElement[] = [];
    framesRef.current = frames;
    let isDisposed = false;

    const draw = (index: number) => {
      const clamped = Math.max(0, Math.min(IMPACT_FRAME_COUNT - 1, index));
      curFrameRef.current = clamped;
      let im = frames[clamped];
      if (!im || !im.complete || !im.naturalWidth) {
        for (let k = clamped; k >= 0; k--) {
          if (frames[k] && frames[k].complete && frames[k].naturalWidth) {
            im = frames[k];
            break;
          }
        }
      }
      if (!im || !im.naturalWidth) return;

      const cw = cvs.width;
      const ch = cvs.height;
      const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      const w = im.naturalWidth * s;
      const h = im.naturalHeight * s;
      // bias the framing to the right on desktop so the copy column stays clean
      const bias = cw > ch * 1.2 ? 0.62 : 0.5;
      ctx.drawImage(im, (cw - w) * bias, (ch - h) / 2, w, h);
    };

    drawFrameRef.current = draw;

    const sizeCanvas = () => {
      const r = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = cvs.clientWidth * r;
      cvs.height = cvs.clientHeight * r;
      draw(curFrameRef.current);
    };

    sizeCanvas();

    for (let i = 0; i < IMPACT_FRAME_COUNT; i++) {
      const im = new Image();
      im.onload = () => {
        if (!isDisposed && i === 0) {
          draw(curFrameRef.current);
        }
      };
      im.src = getImpactFrameSrc(i);
      frames[i] = im;
    }

    window.addEventListener('resize', sizeCanvas);
    return () => {
      isDisposed = true;
      window.removeEventListener('resize', sizeCanvas);
      drawFrameRef.current = () => {};
    };
  }, [drawFrameRef]);

  return (
    <section className="impact" id="impact">
      <div className="impact-stage" id="impact-stage">
        <canvas id="seq" ref={canvasRef} />
        <div className="shade" />
        <div className="impact-ui">
          <div className="steps" id="steps">
            {IMPACT_STEPS.map((step) => (
              <div className="step" key={step.tc}>
                <div className="tc">{step.tc}</div>
                <h2 className="h2">
                  {step.headingLines.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </h2>
                <p style={step.hasCta ? { marginBottom: '1.4rem' } : undefined}>{step.copy}</p>
                {step.hasCta && (
                  <a className="btn btn-primary" href="#demanet">
                    Shop bite suits <span className="arr">→</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="status" aria-live="polite">
          <div className="row">
            <span>DECOY STATUS</span>
            <span id="tc">00:00.0</span>
          </div>
          <div className="state" id="state">
            Exposed
          </div>
          <div className="meter">
            <i id="meter" />
          </div>
        </div>
        <div className="timeline">
          <span>APPROACH</span>
          <div className="bar">
            <i id="tbar" />
            <div className="marks">
              {IMPACT_MARKS.slice(1).map((mark) => (
                <b key={mark} style={{ left: `${Math.round(mark * 100)}%` }} />
              ))}
            </div>
          </div>
          <span>OUTCOME</span>
        </div>
      </div>
    </section>
  );
}
