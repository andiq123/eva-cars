import Icon from './Icon';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { catalog, colors, hex, heel, product } from './model.mjs';
import {
  fmt,
  vehicle,
  years,
  change,
  lines,
  total,
  trunkPrice,
  pads,
  zones,
} from './shop.mjs';

function Viewer({ s, view, setView, zoom, setZoom }) {
  const ref = useRef(null),
    drag = useRef(null);
  const graphic = useMemo(() => ({ __html: product(s, view) }), [s, view]);
  const previous = useRef(s);
  useEffect(() => {
    const last = previous.current;
    previous.current = s;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const zone = s.logos.find((i) => !last.logos.includes(i));
    const target =
      s.pad !== last.pad
        ? '.heel-pad'
        : zone != null
          ? `[data-zone="${zone}"]`
          : null;
    if (target)
      ref.current.querySelector(target)?.animate(
        [
          { opacity: 0, translate: '0 -4px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 230, easing: 'ease-out' },
      );
  }, [s]);
  function pose(x, z) {
    ref.current.style.setProperty('--tilt', x + 'deg');
    ref.current.style.setProperty('--spin', z + 'deg');
  }
  function angle(name) {
    return parseFloat(getComputedStyle(ref.current).getPropertyValue(name));
  }
  return (
    <section className="viewer">
      <div className="between viewer-header">
        <div className="vehicle-name">
          <small>
            <Icon name="cube" size={15} /> STUDIO 3D
          </small>
          <h3>{vehicle(s)}</h3>
          {s.year} · {s.full ? 'Față + spate' : 'Doar față'}
        </div>
        <div className="switch" role="group" aria-label="Perspectivă">
          {[
            [0, 'Interior'],
            [3, 'Set'],
            [1, 'Șofer'],
            ...(s.full ? [[4, 'Spate']] : []),
            ...(s.boot ? [[2, 'Portbagaj']] : []),
          ].map(([i, v]) => (
            <button
              key={v}
              aria-pressed={i === view}
              onClick={() => setView(i)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <div
        className="stage"
        tabIndex={0}
        aria-label="Rotește cu mouse-ul sau cu săgețile"
        onPointerDown={(e) => {
          drag.current = [
            e.clientX,
            e.clientY,
            angle('--tilt'),
            angle('--spin'),
          ];
          e.currentTarget.setPointerCapture(e.pointerId);
          ref.current.classList.add('drag');
        }}
        onPointerMove={(e) => {
          if (drag.current) {
            const [a, b, x, z] = drag.current;
            pose(
              Math.min(68, Math.max(0, x + (e.clientY - b) * 0.32)),
              z - (e.clientX - a) * 0.46,
            );
          }
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          ref.current.classList.remove('drag');
        }}
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow')) {
            e.preventDefault();
            pose(
              Math.max(
                0,
                Math.min(
                  68,
                  angle('--tilt') +
                    (e.key === 'ArrowDown'
                      ? 10
                      : e.key === 'ArrowUp'
                        ? -10
                        : 0),
                ),
              ),
              angle('--spin') +
                (e.key === 'ArrowLeft' ? 15 : e.key === 'ArrowRight' ? -15 : 0),
            );
          }
        }}
      >
        <div className="scene" key={view}>
          <div
            className={'model ' + (view ? 'detail' : 'cabin')}
            ref={ref}
            style={{ '--zoom': zoom ? 1.58 : 1 }}
            dangerouslySetInnerHTML={graphic}
          />
        </div>
      </div>
      <div className="between tools">
        <button
          aria-label="Resetează perspectiva"
          title="Resetează perspectiva"
          onClick={() => {
            pose(view ? 27 : 24, view ? -18 : -12);
            setZoom(false);
          }}
        >
          <Icon name="reset" />
        </button>
        <span>
          <Icon name="orbit" /> Trage pentru rotire
        </span>
        <button
          aria-label={zoom ? 'Micșorează' : 'Detaliu'}
          onClick={() => setZoom(!zoom)}
        >
          <Icon name={zoom ? 'minus' : 'closer'} />
          {zoom ? 'Micșorează' : 'Detaliu'}
        </button>
        <button
          aria-label="De sus"
          onClick={() => {
            pose(0, 0);
            setZoom(false);
          }}
        >
          <Icon name="top" />
          <span>De sus</span>
        </button>
      </div>
    </section>
  );
}
export function Summary({ s }) {
  return (
    <>
      {lines(s).map(([n, p]) => (
        <div className="between line" key={n}>
          {n}
          <span>{p ? fmt(p) : 'Inclus'}</span>
        </div>
      ))}
    </>
  );
}
export default function Studio({ s, save, add, editing }) {
  const [step, go] = useState(0),
    [view, selectView] = useState(0),
    [zoom, setZoom] = useState(false),
    [max, reach] = useState(editing ? 3 : 0);
  function setView(next) {
    if (next !== view) setZoom(false);
    selectView(next);
  }
  const heading = useRef(null);
  useEffect(() => {
    if (heading.current && document.activeElement?.closest('.studio')) {
      heading.current.focus({ preventScroll: true });
    }
  }, [step]);
  const put = (k, v, zone) => {
    save(change(s, k, v));
    if (k === 'boot') setView(v ? 2 : 0);
    if (
      (k === 'logos' && !(view === 4 && zone >= 2)) ||
      k === 'make' ||
      k === 'model' ||
      (k === 'full' && view !== 3)
    )
      setView(0);
    if (k === 'bb' || k === 'be') setView(2);
    if (k === 'pad' && (view === 2 || view === 4)) setView(1);
    if ((k === 'base' || k === 'edge') && view === 2) setView(3);
  };
  function jump(i) {
    if (i === step) return;
    go(i);
    reach(Math.max(i, max));
    setView(i === 1 || i === 3 ? 3 : i === 2 ? 1 : 0);
    window.scrollTo(0, 0);
  }
  const swatches = (k, title) => (
    <div>
      <div className="between line">
        {title}
        <b>{colors[s[k]]}</b>
      </div>
      <div
        className={k === 'edge' || k === 'be' ? 'swatches fabric' : 'swatches'}
      >
        {hex.slice(0, k === 'base' || k === 'bb' ? 16 : 17).map((col, i) => (
          <button
            key={col}
            aria-pressed={s[k] === i}
            style={{ backgroundColor: col }}
            aria-label={title + ' ' + colors[i]}
            title={colors[i]}
            onClick={() => put(k, i)}
          >
            {s[k] === i && <Icon name="check" size={15} />}
          </button>
        ))}
      </div>
    </div>
  );
  const trunkOption = (
    <button
      className="package between trunk"
      aria-pressed={!!s.boot}
      onClick={() => put('boot', !s.boot)}
    >
      <svg
        width="37"
        height="32"
        viewBox="0 0 42 32"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M7 2H35Q37 2 37 4V10L41 12V28Q41 30 39 30H3Q1 30 1 28V12L5 10V4Q5 2 7 2Z" />
        <path
          d="M14 25H28"
          stroke="#18191c"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span>
        Covoraș portbagaj
        <em>
          {s.boot
            ? colors[s.bb] + ' · margine ' + colors[s.be].toLowerCase()
            : 'Opțional'}
        </em>
      </span>
      +{fmt(trunkPrice)}
      <i className="radio">{!!s.boot && <Icon name="check" size={12} />}</i>
    </button>
  );
  return (
    <main className="studio">
      <Viewer {...{ s, view, setView, zoom, setZoom }} />
      <aside>
        <div className="steps" style={{ '--progress': step }}>
          {['Mașină', 'Design', 'Opțiuni', 'Sumar'].map((n, i) => (
            <button
              key={n}
              aria-current={step === i ? 'step' : undefined}
              disabled={i > max}
              aria-pressed={step === i}
              onClick={() => jump(i)}
            >
              <Icon
                name={
                  i < step ? 'check' : ['car', 'design', 'options', 'list'][i]
                }
                size={16}
              />{' '}
              {n}
            </button>
          ))}
        </div>
        <div key={step} className="options enter">
          <h2 ref={heading} tabIndex={-1}>
            {
              [
                'Alege mașina',
                'Alege culorile',
                'Ultimele detalii',
                'Setul tău',
              ][step]
            }
          </h2>
          {step === 0 && (
            <>
              <div className="choices makes" role="group" aria-label="Marca">
                {Object.keys(catalog).map((make) => (
                  <button
                    key={make}
                    aria-pressed={s.make === make}
                    onClick={() => {
                      if (make !== s.make) put('make', make);
                    }}
                  >
                    {make}
                  </button>
                ))}
              </div>
              <div className="pair">
                <label>
                  Model și generație
                  <select
                    value={s.model}
                    onChange={(e) => put('model', +e.target.value)}
                  >
                    {catalog[s.make].map(([n, a, b], i) => (
                      <option key={n} value={i}>
                        {n} · {a}–{b || 'prezent'}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  An
                  <select
                    value={s.year}
                    onChange={(e) => put('year', +e.target.value)}
                  >
                    {years(s).map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>Acoperire</label>
              {['Doar față', 'Față + spate'].map((n, i) => (
                <button
                  className="package between pack"
                  key={n}
                  aria-pressed={s.full === i}
                  onClick={() => put('full', i)}
                >
                  <svg
                    width="37"
                    height="42"
                    viewBox="0 0 42 44"
                    fill="currentColor"
                  >
                    <path d="M3 2H15L18 8V24H3ZM24 8L27 2H39V24H24Z" />
                    <path
                      d="M3 28H16V31H26V28H39V42H3Z"
                      opacity={i ? 1 : 0.13}
                    />
                  </svg>
                  <span>
                    {n}
                    <em>{i ? '2 față + 1 piesă spate' : '2 covorașe'}</em>
                  </span>
                  {fmt(i ? 1200 : 750)}
                  <i className="radio">
                    {s.full === i && <Icon name="check" size={13} />}
                  </i>
                </button>
              ))}
              {trunkOption}
              <a className="sub" href="#contact">
                Nu găsești modelul? Solicită măsurări ↗
              </a>
            </>
          )}
          {step === 1 && (
            <>
              <div
                className="choices presets"
                role="group"
                aria-label="Combinații de culori"
              >
                {[
                  [0, 8, 'Contrast'],
                  [15, 0, 'Grafit'],
                  [0, 11, 'Sport'],
                ].map(([base, edge, name]) => (
                  <button
                    key={name}
                    aria-pressed={s.base === base && s.edge === edge}
                    onClick={() => {
                      save(change({ ...s, base }, 'edge', edge));
                      if (view === 2) setView(3);
                    }}
                  >
                    <i
                      style={{
                        backgroundColor: hex[base],
                        borderColor: hex[edge],
                      }}
                    />
                    {name}
                  </button>
                ))}
              </div>
              {swatches('base', 'Material EVA')}
              {swatches('edge', 'Margine')}
              <p>
                {s.boot
                  ? 'Poți personaliza separat covorașul de portbagaj la pasul Opțiuni.'
                  : 'Alege „Interior” pentru a vedea setul montat în mașină.'}
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <label>Protecție pentru călcâi</label>
              <div
                className="choices pads"
                role="group"
                aria-label="Protecție pentru călcâi"
              >
                {pads.map((n, i) => (
                  <button
                    key={n}
                    onClick={() => put('pad', i)}
                    aria-pressed={i === s.pad}
                  >
                    <svg
                      viewBox="-4 -5 208 110"
                      dangerouslySetInnerHTML={{
                        __html: i
                          ? heel(i, 'chip' + i)
                          : '<path d="M68 50H132" stroke="#888" stroke-width="6"/>',
                      }}
                    />
                    <span>
                      {n}
                      <em>{['Inclus', '+270 MDL', '+300 MDL'][i]}</em>
                    </span>
                  </button>
                ))}
              </div>
              <label>Emblemă · +70 MDL / buc.</label>
              <div className="grid2 zones" role="group" aria-label="Embleme">
                {zones.slice(0, s.full ? 4 : 2).map((n, i) => (
                  <button
                    key={n}
                    aria-pressed={s.logos.includes(i)}
                    onClick={() =>
                      put(
                        'logos',
                        s.logos.includes(i)
                          ? s.logos.filter((j) => j !== i)
                          : [...s.logos, i],
                        i,
                      )
                    }
                  >
                    <i className="radio">
                      {s.logos.includes(i) && <Icon name="check" size={12} />}
                    </i>
                    {n}
                  </button>
                ))}
              </div>
              {trunkOption}
              {!!s.boot && (
                <>
                  {s.saved && (
                    <button
                      className="match"
                      onClick={() => {
                        save(change(s, 'saved', false));
                        setView(2);
                      }}
                    >
                      Sincronizează culorile cu interiorul
                    </button>
                  )}
                  {swatches('bb', 'Material portbagaj')}
                  {swatches('be', 'Margine portbagaj')}
                </>
              )}
            </>
          )}
          {step === 3 && (
            <>
              <h3>
                {vehicle(s)} · {s.year}
              </h3>
              <Summary s={s} />
              <p>Tipar ilustrativ. Compatibilitatea se confirmă la atelier.</p>
            </>
          )}
        </div>
        <div className="between price">
          <div>
            <em>Total estimat</em>
            <h3 key={total(s)} aria-live="polite">
              {fmt(total(s))}
            </h3>
          </div>
          {step > 0 && (
            <button aria-label="Înapoi" onClick={() => jump(step - 1)}>
              <Icon name="back" />
            </button>
          )}
          <button
            className="primary"
            onClick={() => (step === 3 ? add() : jump(step + 1))}
          >
            {
              [
                'Personalizează',
                'Continuă',
                'Vezi sumarul',
                editing ? 'Actualizează' : 'Adaugă în coș',
              ][step]
            }{' '}
            <Icon name="arrow" />
          </button>
        </div>
      </aside>
    </main>
  );
}
