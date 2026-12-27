'use client';
import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import Studio, { Summary } from './Studio';
import { initial, catalog, colors, hex, thumbnail } from './model.mjs';
import { vehicle, products, total, fmt, change } from './shop.mjs';
const links = [
  ['catalog', 'Catalog'],
  ['studio', 'Configurator 3D'],
  ['atelier', 'Despre EVA'],
  ['contact', 'Contact'],
];
const branches = [
  ['Chișinău', 'Ion Pelivan 15', '+373 79 999 929'],
  ['Bălți', 'Mihai Viteazul 44', '+373 78 900 101'],
];
function ProductPhoto({ image, name }) {
  const crop = ['alcantara.jpg', 'fur.jpg', 'organizer.jpg'].includes(image);
  return (
    <div className={'product-photo' + (crop ? ' framed' : '')}>
      <img src={'./' + image} alt={name} />
    </div>
  );
}
function Branches() {
  return (
    <div className="grid2 branches">
      {branches.map(([city, address, phone]) => (
        <div className="box" key={city}>
          <small>
            <Icon name="pin" size={16} /> Atelier
          </small>
          <h2>{city}</h2>
          <p>
            Str. {address}
            <br />
            Luni–Vineri 09:00–18:00
            <br />
            Sâmbătă 09:00–15:00
          </p>
          <a href={'tel:' + phone.replaceAll(' ', '')}>
            {phone} <Icon name="up" size={16} />
          </a>
        </div>
      ))}
    </div>
  );
}
function About() {
  return (
    <section className="wrap">
      <div className="split">
        <img src="./why.png" alt="Covorașe EVA" />
        <div>
          <small>FABRICAT ÎN MOLDOVA</small>
          <h2>Fiecare celulă ține murdăria în loc.</h2>
          <p>
            Structura în romburi reține apa, nisipul și praful. Scoți covorașul,
            îl scuturi, îl clătești și îl lași să se usuce.
          </p>
          <a className="primary" href="#studio">
            Creează setul <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="faq">
        <div>
          <small>Ghid de cumpărare</small>
          <h2>Întrebări frecvente</h2>
          <a href="#contact">
            Contactează atelierul <Icon name="up" size={16} />
          </a>
        </div>
        <div>
          {[
            [
              'Ce include un set complet?',
              'În această simulare primești două covorașe în față și o piesă întreagă în spate. Portbagajul este opțional.',
            ],
            [
              'Unde pot ridica produsele?',
              'Ridicarea este gratuită la Chișinău și Bălți. Curierul costă 80 MDL.',
            ],
            [
              'Ce fac dacă mașina mea lipsește?',
              'Contactează unul dintre ateliere pentru măsurări. Demo-ul include 66 de generații din șase mărci.',
            ],
            [
              'Cum pot plăti?',
              'Magazinul oferă numerar și transfer bancar. În demonstrație nu se încasează bani.',
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Catalog({ category }) {
  const [query, search] = useState(''),
    [sort, order] = useState(0);
  const cats = ['Toate', 'Covorașe', 'Huse', 'Accesorii'];
  const normalize = (v) =>
    v
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const items = products
    .map((p, i) => [...p, i])
    .filter(
      ([n, c]) =>
        (!category || cats[category] === c) &&
        normalize(n + ' ' + c).includes(normalize(query)),
    )
    .sort((a, b) => sort * (a[3] - b[3]));
  return (
    <main className="wrap">
      <small>COLECȚIA EVACARS</small>
      <h1>Catalog</h1>
      <div className="filters">
        {cats.map((c, i) => (
          <a
            key={c}
            className={category === i ? 'active' : ''}
            href={'#catalog/' + i}
          >
            {c}
          </a>
        ))}
        <input
          type="search"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Caută produse…"
          aria-label="Caută produse"
        />
        <select
          aria-label="Sortare"
          value={sort}
          onChange={(e) => order(+e.target.value)}
        >
          <option value="0">Recomandate</option>
          <option value="1">Preț crescător</option>
          <option value="-1">Preț descrescător</option>
        </select>
      </div>
      <div className="cards products">
        {items.map(([name, cat, image, price, , id]) => (
          <a key={id} href={id ? '#produs/' + id : '#studio'}>
            <ProductPhoto image={image} name={name} />
            <small>{cat}</small>
            <h3>
              {name} <Icon name="up" size={16} />
            </h3>
            <p>
              {id ? '' : 'De la '}
              {fmt(price)}
            </p>
          </a>
        ))}
      </div>
      {!items.length && (
        <div className="empty">
          <h3>Nu am găsit produse.</h3>
          <a href="#catalog" className="primary" onClick={() => search('')}>
            Vezi toate produsele <Icon name="arrow" />
          </a>
        </div>
      )}
    </main>
  );
}
// Emphasize the red stitching while keeping neutral leather and metal unchanged.
const trims = [
  [11, [1, 0, 0]],
  [8, [1.6, 1.08, 0]],
  [4, [0, 0.52, 1.7]],
  [16, [1.22, 1.22, 1.22]],
];
function Home({ start, applyTrim, ready }) {
  // Only the initial page load mounts Home before the hash router is ready.
  const [intro] = useState(!ready);
  const [trim, pickTrim] = useState(null);
  const [edge, [r, g, b]] = trims[trim ?? 1];
  const [feature, selectFeature] = useState(-1);

  return (
    <main data-intro={intro ? '' : undefined}>
      <section className="hero">
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          style={{ position: 'absolute' }}
        >
          <filter id="trim-tone" colorInterpolationFilters="sRGB">
            <feColorMatrix
              values={`${r} ${1 - r} 0 0 0  ${g} ${1 - g} 0 0 0  ${b} ${-b} 1 0 0  0 0 0 1 0`}
            />
          </filter>
        </svg>
        <div className="hero-art">
          <div className="hero-frame">
            <div className="heroPhoto" aria-hidden="true" />
            <div
              className="hotspots"
              onKeyDown={(e) => {
                if (e.key === 'Escape') selectFeature(-1);
              }}
            >
              {[
                ['Margine cusută', 'Alege dintre 17 culori de bordură.'],
                [
                  'Protecție pentru călcâi',
                  'Adaugă o inserție din cauciuc sau inox.',
                ],
              ].map(([title, desc], i) => (
                <button
                  key={title}
                  aria-label={title}
                  aria-expanded={feature === i}
                  aria-describedby={feature === i ? 'feature-info' : undefined}
                  onBlur={() => selectFeature(-1)}
                  onClick={() => selectFeature(feature === i ? -1 : i)}
                >
                  <Icon name={feature === i ? 'minus' : 'plus'} />
                  {feature === i && (
                    <span
                      id="feature-info"
                      ref={(node) => {
                        node?.scrollIntoView({
                          block: 'nearest',
                          inline: 'nearest',
                        });
                      }}
                    >
                      <strong>{title}</strong>
                      {desc}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="heroCopy">
          <small>
            <span className="mark" aria-hidden="true" /> Fabricat în Moldova
          </small>
          <h1 aria-label="Covorașe EVA pe măsura mașinii tale.">
            <span>
              <span>Covorașe EVA</span>
            </span>
            <span>
              <span>pe măsura</span>
            </span>
            <span>
              <b>mașinii tale.</b>
            </span>
          </h1>
          <p>
            Alege culorile și vezi cum arată covorașele în mașina ta, direct în 3D.
          </p>
          <div className="actions">
            <a
              href="#studio"
              className="primary"
              onClick={() => {
                if (trim !== null) applyTrim(edge);
              }}
            >
              Configurează în 3D <Icon name="arrow" size={19} />
            </a>
            <a href="#contact">
              Cere o consultație <Icon name="up" size={15} />
            </a>
          </div>
          <div className="trust">
            <span>
              <Icon name="shield" /> Garanție 24 de luni
            </span>
            <span>
              <Icon name="truck" /> Livrare în Moldova
            </span>
          </div>
        </div>
        <div
          className="trim-picker"
          role="group"
          aria-label="Culoarea marginii"
        >
          <span aria-live="polite">
            Margine <strong>{colors[edge]}</strong>
          </span>
          {trims.map(([color], i) => (
            <button
              key={color}
              aria-label={colors[color]}
              aria-pressed={edge === color}
              style={{ '--sample': hex[color] }}
              onClick={() => pickTrim(i)}
            />
          ))}
        </div>
      </section>
      <div className="brands">
        <small>Alege marca <Icon name="arrow" size={15} /></small>
        {Object.keys(catalog).map((m) => (
          <button key={m} onClick={() => start(m, edge)}>
            {m}
          </button>
        ))}
      </div>
      <section className="wrap">
        <small>01 &nbsp; / &nbsp; CATALOG</small>
        <div className="between">
          <h2>Totul pentru interior</h2>
          <a href="#catalog">
            Vezi tot <Icon name="up" size={16} />
          </a>
        </div>
        <div className="cards categories">
          {['Covorașe EVA', 'Huse', 'Accesorii'].map((n, i) => (
            <a key={n} href={i ? '#catalog/' + (i + 1) : '#studio'}>
              <img
                src={'./' + ['mats.png', 'covers.png', 'organizer.jpg'][i]}
                alt=""
              />
              <h3>
                {n} <Icon name="up" size={16} />
              </h3>
            </a>
          ))}
        </div>
      </section>
      <div className="banner">
        <small>02 &nbsp; / &nbsp; STUDIO 3D</small>
        <h2>
          Negru cu galben?
          <br />
          Sau ceva mai îndrăzneț?
        </h2>
        <a className="primary" href="#studio">
          Încearcă o combinație <Icon name="arrow" />
        </a>
      </div>
      <About />
    </main>
  );
}
export default function Store() {
  const [path, route] = useState(''),
    [cart, setCart] = useState([]),
    [draft, save] = useState(initial),
    [edit, setEdit] = useState(null),
    [menu, toggle] = useState(false),
    [delivery, ship] = useState(0),
    [paid, payment] = useState(0),
    [receipt, finish] = useState(null),
    [ready, readySet] = useState(false),
    [sent, send] = useState(false);
  useEffect(() => {
    function sync() {
      route(location.hash.slice(1));
      toggle(false);
      window.scrollTo(0, 0);
    }
    try {
      const data = JSON.parse(localStorage.getItem('eva-demo-v1'));
      if (data) {
        setCart(data.cart);
        save(data.draft);
        setEdit(data.edit);
      }
    } catch {}
    readySet(true);
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          'eva-demo-v1',
          JSON.stringify({ cart, draft, edit }),
        );
      } catch {}
  }, [cart, draft, edit, ready]);
  const [page, id] = path.split('/'),
    count = cart.reduce((a, b) => a + b.qty, 0),
    subtotal = cart.reduce((a, b) => a + b.qty * b.price, 0),
    cost = delivery === 2 ? 80 : 0;
  function start(make, edge) {
    save({
      ...initial(),
      edge,
      make,
      model: Math.max(
        0,
        catalog[make].findIndex(([, a, b]) => a <= 2021 && (!b || b >= 2021)),
      ),
    });
    setEdit(null);
    location.hash = 'studio';
  }
  function add(pid) {
    const item = pid
      ? {
          pid,
          name: products[pid][0],
          price: products[pid][3],
          img: products[pid][2],
        }
      : {
          name: vehicle(draft) + ' · ' + draft.year,
          price: total(draft),
          img: 'mats.png',
          config: draft,
        };
    const index = pid ? cart.findIndex((r) => r.pid === pid) : edit;
    if (index != null && cart[index])
      setCart(
        cart.map((r, j) =>
          j === index ? { ...item, qty: r.qty + (pid ? 1 : 0) } : r,
        ),
      );
    else setCart([...cart, { ...item, qty: 1 }]);
    if (!pid) setEdit(null);
    location.hash = 'cos';
  }
  function quantity(i, qty) {
    setCart(
      cart.map((r, j) => (i === j ? { ...r, qty } : r)).filter((r) => r.qty),
    );
    if (!qty && edit !== null)
      setEdit(edit === i ? null : edit > i ? edit - 1 : edit);
  }
  const summary = (
    <div className="box order-summary">
      <small>SUMAR</small>
      {cart.map((r, i) => (
        <div key={i} className="between line">
          {r.qty} × {r.name}
          <strong>{fmt(r.price * r.qty)}</strong>
        </div>
      ))}
      {page === 'checkout' && (
        <div className="between line">
          Livrare<span>{cost ? fmt(cost) : 'Gratuit'}</span>
        </div>
      )}
      <h3 className="between">
        Total <b>{fmt(subtotal + (page === 'checkout' ? cost : 0))}</b>
      </h3>
      {page === 'cos' ? (
        <a className="primary" href="#checkout">
          Continuă spre livrare <Icon name="arrow" />
        </a>
      ) : (
        <button className="primary">
          Simulează comanda <Icon name="arrow" />
        </button>
      )}
      <p>Demo privat. Prețuri orientative. Nu se trimit date sau comenzi.</p>
    </div>
  );
  let body;
  if (page === 'studio')
    body = (
      <Studio
        s={draft}
        save={save}
        editing={edit !== null}
        add={() => add(0)}
      />
    );
  else if (page === 'catalog') body = <Catalog category={+id || 0} />;
  else if (page === 'produs' && products[id]) {
    const [n, c, img, p, d] = products[id];
    body = (
      <main className="wrap">
        <a href="#catalog">← Catalog</a>
        <div className="split detail-page">
          <ProductPhoto image={img} name={n} />
          <div>
            <small>{c}</small>
            <h2>{n}</h2>
            <p>{d}</p>
            <h3>{fmt(p)}</h3>
            <p className="availability">
              <Icon name="pin" size={16} /> Ridicare gratuită în Chișinău sau
              Bălți
            </p>
            <button
              className="primary"
              onClick={() => (+id ? add(+id) : (location.hash = 'studio'))}
            >
              {+id ? 'Adaugă în coș' : 'Configurează'} <Icon name="arrow" />
            </button>
          </div>
        </div>
      </main>
    );
  } else if (['cos', 'checkout'].includes(page) && !count)
    body = (
      <main className="wrap empty">
        <Icon name="bag" size={42} />
        <h2>Coșul tău este gol.</h2>
        <a className="primary" href="#catalog">
          Descoperă produsele <Icon name="arrow" />
        </a>
      </main>
    );
  else if (page === 'cos')
    body = (
      <main className="wrap">
        <h1>Coșul tău</h1>
        <div className="checkout">
          <div>
            {cart.map((r, i) => (
              <section className="box cart-item" key={i}>
                <div className="between">
                  <img
                    className={r.config ? 'thumb custom' : 'thumb'}
                    src={r.config ? thumbnail(r.config) : './' + r.img}
                    alt=""
                  />
                  <h3>{r.name}</h3>
                  <button aria-label="Elimină" onClick={() => quantity(i, 0)}>
                    <Icon name="close" size={16} />
                  </button>
                </div>
                {r.config && <Summary s={r.config} />}
                <div className="actions">
                  <button
                    aria-label="Scade cantitatea"
                    disabled={r.qty === 1}
                    onClick={() => quantity(i, r.qty - 1)}
                  >
                    −
                  </button>
                  {r.qty}
                  <button
                    aria-label="Crește cantitatea"
                    onClick={() => quantity(i, r.qty + 1)}
                  >
                    +
                  </button>
                  {r.config && (
                    <button
                      onClick={() => {
                        save(r.config);
                        setEdit(i);
                        location.hash = 'studio';
                      }}
                    >
                      Editează setul
                    </button>
                  )}
                </div>
              </section>
            ))}
            <a href="#catalog">← Continuă cumpărăturile</a>
          </div>
          {summary}
        </div>
      </main>
    );
  else if (page === 'checkout')
    body = (
      <main className="wrap">
        <a href="#cos">← Înapoi în coș</a>
        <h2>Livrare și plată</h2>
        <form
          className="checkout"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            finish(subtotal + cost);
            setCart([]);
            setEdit(null);
            location.hash = 'gata';
          }}
        >
          <div className="box">
            <small>01 · CONTACT DEMO</small>
            <p>Folosește date fictive.</p>
            <label>
              Nume complet
              <input required pattern=".*\S.*" />
            </label>
            <label>
              Telefon
              <input
                type="tel"
                required
                pattern="[+]?[0-9]{8,15}"
                placeholder="069000000"
              />
            </label>
            <label>
              Email (opțional)
              <input type="email" />
            </label>
            <h3>02 · Livrare</h3>
            {[
              'Ridicare Chișinău · Gratuit',
              'Ridicare Bălți · Gratuit',
              'Curier · 80 MDL',
            ].map((n, i) => (
              <button
                type="button"
                className="package"
                key={n}
                onClick={() => ship(i)}
                aria-pressed={i === delivery}
              >
                {n}
              </button>
            ))}
            {delivery === 2 ? (
              <label>
                Localitate, stradă și număr
                <input required />
              </label>
            ) : (
              <p>Str. {branches[delivery][1]}</p>
            )}
            <label>
              Note (opțional)
              <textarea />
            </label>
            <h3>03 · Plată</h3>
            <div className="grid2">
              {['Numerar', 'Transfer bancar'].map((n, i) => (
                <button
                  type="button"
                  key={n}
                  onClick={() => payment(i)}
                  aria-pressed={paid === i}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          {summary}
        </form>
      </main>
    );
  else if (page === 'gata' && receipt)
    body = (
      <main className="wrap empty">
        <Icon name="check" size={42} />
        <small>DEMO · {fmt(receipt)}</small>
        <h2>Simulare încheiată.</h2>
        <p>Nu ai plasat o comandă reală și nu s-a efectuat nicio plată.</p>
        <a href="#" className="primary">
          Înapoi acasă
        </a>
      </main>
    );
  else if (page === 'atelier') body = <About />;
  else if (page === 'contact')
    body = (
      <main className="wrap">
        <small>Contact</small>
        <h1>Atelierele noastre</h1>
        <Branches />
        <form
          className="box consultation"
          onSubmit={(e) => {
            e.preventDefault();
            send(true);
          }}
        >
          <h2>Consultație și măsurări</h2>
          <p>Formular demonstrativ. Folosește date fictive.</p>
          <label>
            Mașina ta
            <input required placeholder="Marca, modelul și anul" />
          </label>
          <label>
            Telefon
            <input required pattern="[+]?[0-9]{8,15}" />
          </label>
          <button className="primary">
            Simulează solicitarea <Icon name="arrow" />
          </button>
          {sent && (
            <p role="status">
              Simulare reușită. Solicitarea nu a fost transmisă.
            </p>
          )}
        </form>
      </main>
    );
  else
    body = (
      <Home
        ready={ready}
        start={start}
        applyTrim={(edge) => save(change(draft, 'edge', edge))}
      />
    );
  return (
    <>
      <header>
        <a href="#" className="brand">
          <img src="./logo.png" alt="EvaCars" />
        </a>
        <nav className={menu ? 'open' : ''}>
          {links.map(([url, label]) => (
            <a
              className={url === page ? 'active' : ''}
              key={url}
              onClick={() => toggle(false)}
              href={'#' + url}
            >
              {url === 'studio' && <Icon name="cube" size={16} />}
              {label}
            </a>
          ))}
        </nav>
        <a className="phone" href="tel:+37379999929">
          <Icon name="phone" size={16} /> +373 79 999 929
        </a>
        <a className="cart" href="#cos">
          <Icon name="bag" /> Coș <b key={count}>{count}</b>
        </a>
        <button
          className="menu"
          aria-label="Meniu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          <Icon name={menu ? 'close' : 'menu'} />
        </button>
      </header>
      <div key={path} className={page ? 'enter' : 'home'}>
        {body}
      </div>
      {page !== 'studio' && (
        <footer>
          <div>
            <a className="brand" href="#">
              <img src="./logo.png" alt="EvaCars Moldova" />
            </a>
            <p>Demo privat · Prețuri orientative</p>
          </div>
          <a href="#contact">
            Chișinău & Bălți <Icon name="up" size={16} />
          </a>
          <a href="mailto:info@evacars.md">info@evacars.md</a>
          <a href="#atelier">Livrare și întrebări</a>
          <a href="#studio">
            <Icon name="cube" size={16} /> Configurator 3D
          </a>
        </footer>
      )}
    </>
  );
}
