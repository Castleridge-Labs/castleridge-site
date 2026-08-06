import type { CSSProperties } from 'react';

import LoopField from '@/components/LoopField';
import Reveal from '@/components/Reveal';

/* ── Product diagrams ─────────────────────────────────────────────────
   Abstract system diagrams, not screenshots or mockups. They describe the
   shape of each product's recurring loop without claiming UI we have not
   shown. Decorative — labelled aria-hidden. */

function DiagramPractice() {
  return (
    <svg viewBox="0 0 240 140" className="diagram" aria-hidden="true">
      <path className="diagram__trace" d="M12 118 C 60 118, 62 78, 104 78 S 152 40, 196 40 L 228 26" />
      <path className="diagram__ghost" d="M12 128 C 70 128, 74 104, 120 104 S 176 84, 228 78" />
      {[
        [12, 118],
        [66, 106],
        [104, 78],
        [152, 58],
        [196, 40],
        [228, 26],
      ].map(([cx, cy], i) => (
        <circle key={cx} className="diagram__node" cx={cx} cy={cy} r={i === 5 ? 5 : 3.2} />
      ))}
      <g className="diagram__grid">
        {[26, 54, 82, 110].map((y) => (
          <line key={y} x1="4" y1={y} x2="236" y2={y} />
        ))}
      </g>
    </svg>
  );
}

function DiagramCalendar() {
  return (
    <svg viewBox="0 0 240 140" className="diagram" aria-hidden="true">
      <g className="diagram__grid">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={20 + i * 40} y1="14" x2={20 + i * 40} y2="126" />
        ))}
      </g>
      {[
        [20, 44, 26],
        [60, 62, 18],
        [100, 34, 34],
        [140, 70, 22],
        [180, 50, 30],
      ].map(([x, y, h]) => (
        <rect key={x} className="diagram__card" x={x} y={y} width="30" height={h} rx="1.5" />
      ))}
      <path className="diagram__trace" d="M20 92 L 60 92 L 100 92 L 140 92 L 180 92 L 224 92" />
      <circle className="diagram__node" cx="100" cy="92" r="5" />
    </svg>
  );
}

function DiagramFleet() {
  return (
    <svg viewBox="0 0 240 140" className="diagram" aria-hidden="true">
      <path className="diagram__ghost" d="M24 70 H 210" />
      {[24, 86, 148, 210].map((x, i) => (
        <g key={x}>
          <rect
            className={i === 3 ? 'diagram__gate diagram__gate--open' : 'diagram__gate'}
            x={x - 11}
            y="56"
            width="22"
            height="28"
            rx="1.5"
          />
          <circle className="diagram__node" cx={x} cy="70" r="2.6" />
        </g>
      ))}
      <path className="diagram__trace" d="M24 70 C 55 70, 55 42, 86 42 S 117 70, 148 70" />
      <path className="diagram__trace diagram__trace--faint" d="M148 70 C 179 70, 179 98, 210 98" />
    </svg>
  );
}

const PRODUCTS = [
  {
    num: '01',
    name: 'James Peralta',
    href: 'https://jamesperalta.com',
    loop: 'Study, practise, apply — every week until the offer lands.',
    body:
      'Interview preparation that compounds across learning, mock interviews, resume work, and applications, instead of resetting every session.',
    status: 'Live',
    statusClass: 'status--live',
    Diagram: DiagramPractice,
  },
  {
    num: '02',
    name: 'UFC Calendar',
    href: 'https://ufccalendar.tech',
    loop: 'Check the card, follow the night, look up the result.',
    body:
      'Fast, trustworthy access to UFC fights, results, and stats — the same lookup, thousands of times, done properly once.',
    status: 'Live',
    statusClass: 'status--live',
    Diagram: DiagramCalendar,
  },
  {
    num: '03',
    name: 'Agent Fleet',
    href: null,
    loop: 'The recurring operational work behind running a company.',
    body:
      'An exploration into reusable, role-specific business agents for repetitive operational work. Scope, autonomy, and viability are still being tested — nothing is being sold.',
    status: 'In development',
    statusClass: 'status--dev',
    Diagram: DiagramFleet,
  },
];

export default function Home() {
  return (
    <main id="main">
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-headline">
        <div className="hero__canvas">
          <LoopField />
          <div className="hero__veil" aria-hidden="true" />
        </div>

        <div className="hero__frame" aria-hidden="true">
          <span className="hero__reg hero__reg--tl" />
          <span className="hero__reg hero__reg--tr" />
          <span className="hero__reg hero__reg--bl" />
          <span className="hero__reg hero__reg--br" />
        </div>

        <div className="hero__inner container">
          <p className="hero__mark">
            Castleridge<span className="hero__mark-sub"> Labs</span>
          </p>
          <h1 className="hero__headline" id="hero-headline">
            Software for the things people do
            <span className="hero__headline-em"> again and again.</span>
          </h1>
          <p className="hero__sub">
            Focused products that turn repeated work into reliable systems.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#portfolio">
              See the products
            </a>
            <a className="button button--quiet" href="#thesis">
              How we work
            </a>
          </div>
        </div>

        <div className="hero__meta" aria-hidden="true">
          <span>FIG. 01 — SIGNALS SETTLING INTO LOOPS</span>
          <span>INDEPENDENT PRODUCT COMPANY</span>
        </div>
      </section>

      {/* ── Thesis / transformation ─────────────────────────────── */}
      <section className="thesis" id="thesis" aria-labelledby="thesis-heading">
        <div className="container">
          <Reveal as="header" className="section-head">
            <h2 className="label" id="thesis-heading">
              The thesis
            </h2>
          </Reveal>

          <Reveal className="thesis__lede" delay={60}>
            <p>
              Most work is not new. It repeats — daily, weekly, without fail —
              and is held together by memory, spreadsheets, and workarounds. We
              find those loops and build the smallest complete product that
              makes them dependable.
            </p>
          </Reveal>

          <ol className="transform" aria-label="How repeated work becomes a system">
            {[
              ['Noise', 'The same job done a slightly different way each time.'],
              ['Pattern', 'The shape of the loop becomes visible and repeatable.'],
              ['System', 'A product runs the loop the same way, every time.'],
              ['Compound', 'What it teaches carries into the next product.'],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} className="transform__step" delay={i * 80}>
                <span className="transform__num label">{`0${i + 1}`}</span>
                <span className="transform__bar" aria-hidden="true">
                  <span
                    className="transform__bar-fill"
                    style={{ '--fill': `${25 * (i + 1)}%` } as CSSProperties}
                  />
                </span>
                <h3 className="transform__title">{title}</h3>
                <p className="transform__body">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Products ────────────────────────────────────────────── */}
      <section className="products" id="portfolio" aria-labelledby="products-heading">
        <div className="container">
          <Reveal as="header" className="section-head">
            <h2 className="label" id="products-heading">
              Products
            </h2>
            <p className="section-head__note">Each one is a loop we decided to own.</p>
          </Reveal>

          <ul className="products__list">
            {PRODUCTS.map(({ num, name, href, loop, body, status, statusClass, Diagram }, i) => (
              <Reveal as="li" key={num} className="product" delay={i * 90}>
                <article className="product__inner">
                  <div className="product__figure">
                    <Diagram />
                    <span className="product__figure-label label" aria-hidden="true">
                      {`FIG. 0${i + 2}`}
                    </span>
                  </div>

                  <div className="product__body">
                    <div className="product__top">
                      <span className="product__num label">{num}</span>
                      <span className={`product__status ${statusClass}`}>{status}</span>
                    </div>

                    <h3 className="product__name">
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {name}
                          <span className="product__arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      ) : (
                        name
                      )}
                    </h3>

                    <p className="product__loop">
                      <span className="label">The loop</span>
                      {loop}
                    </p>
                    <p className="product__desc">{body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Method / philosophy ─────────────────────────────────── */}
      <section className="method" aria-labelledby="method-heading">
        <div className="container">
          <Reveal as="header" className="section-head">
            <h2 className="label" id="method-heading">
              How we operate
            </h2>
          </Reveal>

          <ul className="method__list">
            {[
              ['Ship it', 'Half-finished software teaches nothing. Products go live and run in production.'],
              ['Scope is a decision', 'Every feature we skip is something we chose not to get wrong.'],
              ['Repetition is the signal', 'If someone does it twice a week, it deserves to be solved properly.'],
              ['Models are infrastructure', 'The durable advantage is owning the workflow, not the model behind it.'],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} className="method__item" delay={i * 70}>
                <h3 className="method__title">{title}</h3>
                <p className="method__body">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Invitation ──────────────────────────────────────────── */}
      <section className="invite" aria-labelledby="invite-heading">
        <div className="container">
          <Reveal>
            <h2 className="invite__headline" id="invite-heading">
              If you do it again tomorrow, it should not feel new.
            </h2>
            <p className="invite__body">
              Castleridge is an independent product company. The work is public —
              the products are live, and the code we open is on GitHub.
            </p>
            <div className="invite__actions">
              <a
                className="button button--primary"
                href="https://github.com/Castleridge-Labs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Castleridge on GitHub ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="footer" role="contentinfo">
        <div className="container footer__inner">
          <span className="footer__mark">Castleridge Labs</span>
          <span className="footer__note label">Independent product company</span>
        </div>
      </footer>
    </main>
  );
}
