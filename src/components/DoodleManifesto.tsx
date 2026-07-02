import React from 'react';
import './doodle-manifesto.css';

export const DoodleManifesto = () => {
  return (
    <div className="doodlepro">
      <input className="doodlepro__checkbox" type="checkbox" id="doodlepro-mood" />
      <div className="doodlepro__stage">
        <label className="doodlepro__toggle" htmlFor="doodlepro-mood">
          <span className="doodlepro__toggle-text">SWITCH MOOD</span>
          <span className="doodlepro__toggle-icon" />
        </label>
        <div className="doodlepro__poster">
          <div className="doodlepro__grid" />
          <span className="doodlepro__tape doodlepro__tape--left" />
          <span className="doodlepro__tape doodlepro__tape--right" />
          <span className="doodlepro__star doodlepro__star--one" />
          <div className="doodlepro__label">ARCADE MANIFESTO</div>
          <div className="doodlepro__title">
            <span>STAY</span>
            <span>LUCKY</span>
          </div>
          <div className="doodlepro__ribbon">
            <div className="doodlepro__ribbon-track">
              <span>LUCKY POP ARCADE · EST 2026 · PIXEL PERFECT · </span>
              <span>LUCKY POP ARCADE · EST 2026 · PIXEL PERFECT · </span>
              <span>LUCKY POP ARCADE · EST 2026 · PIXEL PERFECT · </span>
            </div>
          </div>
          <div className="doodlepro__footer">
            <div className="doodlepro__barcode" />
            <div className="doodlepro__caption">
              <strong>VOL. 777</strong>
              <p>Handmade pixels. Arcade chaos.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DoodleManifesto;
