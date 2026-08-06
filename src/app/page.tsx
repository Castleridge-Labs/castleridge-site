import type { CSSProperties } from 'react';
import Image from 'next/image';

import LoopField from '@/components/LoopField';
import Reveal from '@/components/Reveal';

/* ═══════════════════════════════════════════════════════════════════════
   Castleridge — Product Stories v3

   Editorial thesis: an industrial field journal. The parent brand holds a
   graphite/bone/copper ground; each product chapter opens a sharply distinct
   visual aperture and pins in real, publicly captured evidence of the live
   product. Everything asserted below is visible on the public, logged-out
   pages of the products themselves — no dashboards, no user data, no
   authenticated surfaces, no invented metrics.
   ═════════════════════════════════════════════════════════════════════ */

type Chapter = {
  key: string;
  index: string;
  name: string;
  href: string;
  domain: string;
  outcome: string;
  /** verbatim public headline from the product's own landing page */
  headline: string;
  standfirst: string;
  loop: string[];
  body: string;
  observed: string;
  hero: { src: string; alt: string; width: number; height: number };
  detail: { src: string; alt: string; width: number; height: number; caption: string };
  plates: [string, string];
};

const CHAPTERS: Chapter[] = [
  {
    key: 'peralta',
    index: '01',
    name: 'James Peralta',
    href: 'https://jamesperalta.com',
    domain: 'jamesperalta.com',
    outcome: 'Make software interviews feel familiar.',
    headline: 'Make the hard part familiar.',
    standfirst: 'Interview preparation that compounds instead of resetting.',
    loop: ['Learn', 'Teach', 'Interview', 'Apply'],
    body:
      'Interview prep normally starts from zero every session — new notes, new questions, no memory of what went wrong last time. The product turns that into one continuous loop: study a concept, explain it back, rehearse it under interview conditions, then carry the same context into the application.',
    observed:
      'The public site organises the entire product around four moves — Learn, Teach, Interview, Apply — and leads with a single promise: repetition is what makes difficulty ordinary.',
    hero: {
      src: '/product-captures/james-peralta-hero.jpg',
      alt: 'The public jamesperalta.com landing page: a warm off-white layout with the headline “Make the hard part familiar.” and Learn, Teach, Interview and Apply navigation.',
      width: 1600,
      height: 724,
    },
    detail: {
      src: '/product-captures/james-peralta-detail.jpg',
      alt: 'Close crop of the jamesperalta.com hero showing the eyebrow “Interview preparation that compounds”, the headline, and the “Start practicing” and “See it work” buttons.',
      width: 1200,
      height: 500,
      caption: 'Entry point — the loop begins with a single practice session.',
    },
    plates: ['FIG. 02 — LANDING SURFACE', 'FIG. 03 — ENTRY DETAIL'],
  },
  {
    key: 'ufc',
    index: '02',
    name: 'UFC Calendar',
    href: 'https://ufccalendar.tech',
    domain: 'ufccalendar.tech',
    outcome: 'Never miss a fight.',
    headline: 'Never miss a fight again.',
    standfirst: 'The fight-night lookup, done properly once.',
    loop: ['Card', 'Night', 'Result'],
    body:
      'Checking when a card starts, which fights are on the main card, and what happened afterwards is a lookup people repeat every few weeks — usually across three unreliable sources. This is that lookup collapsed into one browser-native surface that sits where the fan already is.',
    observed:
      'Shipped as a browser extension rather than another destination site: the schedule appears in the tab you already have open, with the main card and prelims split the way fans actually read them.',
    hero: {
      src: '/product-captures/ufc-calendar-hero.jpg',
      alt: 'The public ufccalendar.tech landing page: a black layout with the headline “Never miss a fight again” and a preview of the browser extension below it.',
      width: 1440,
      height: 1000,
    },
    detail: {
      src: '/product-captures/ufc-calendar-detail.jpg',
      alt: 'Close crop of the UFC Calendar browser extension panel showing an event strip of upcoming UFC Fight Night cards with a date and Main Card and Prelims tabs.',
      width: 1000,
      height: 240,
      caption: 'The lookup, in-tab — event strip, start time, main card and prelims.',
    },
    plates: ['FIG. 04 — LANDING SURFACE', 'FIG. 05 — EXTENSION DETAIL'],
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
            AI research and
            <span className="hero__headline-em"> software studio.</span>
          </h1>
          <p className="hero__sub">
            We turn repeated work into focused products people can rely on —
            then carry what we learn into the next one.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#chapters">
              Explore the products
            </a>
            <a className="button button--quiet" href="#thesis">
              What we build
            </a>
          </div>

          <ul className="hero__index" aria-label="Live products">
            {CHAPTERS.map((chapter) => (
              <li key={chapter.key} className="hero__index-item">
                <a href={`#${chapter.key}`}>
                  <span className="hero__index-num label">{chapter.index}</span>
                  <span className="hero__index-name">{chapter.name}</span>
                  <span className="hero__index-domain">{chapter.outcome}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__meta" aria-hidden="true">
          <span>FIG. 01 — SIGNALS SETTLING INTO LOOPS</span>
          <span>AI RESEARCH + SOFTWARE STUDIO</span>
        </div>
      </section>

      {/* ── Operating thesis ────────────────────────────────────── */}
      <section className="thesis" id="thesis" aria-labelledby="thesis-heading">
        <div className="container">
          <Reveal as="header" className="section-head">
            <h2 className="label" id="thesis-heading">
              Studio thesis
            </h2>
            <p className="section-head__note">Research through products, not demos.</p>
          </Reveal>

          <Reveal className="thesis__lede" delay={60}>
            <p>
              Our research starts with repeated work: the habits, decisions,
              and handoffs held together by memory, tabs, and workarounds. We
              study one loop, build the smallest complete product that closes
              it, and learn from how people actually use it.
            </p>
          </Reveal>

          <ol className="transform" aria-label="How repeated work becomes a system">
            {[
              ['Noise', 'The same job done a slightly different way each time.'],
              ['Pattern', 'The shape of the loop becomes visible and repeatable.'],
              ['System', 'A shipped product runs the loop the same way, every time.'],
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

      {/* ── Product chapters ────────────────────────────────────── */}
      <div id="chapters">
        <h2 className="sr-only">Products</h2>

        {CHAPTERS.map((chapter, i) => (
          <section
            key={chapter.key}
            id={chapter.key}
            className={`chapter chapter--${chapter.key}`}
            aria-labelledby={`${chapter.key}-name`}
          >
            <div className="chapter__rule" aria-hidden="true" />

            <div className="container chapter__grid">
              <Reveal className="chapter__lead">
                <p className="chapter__index label">
                  <span>Chapter {chapter.index}</span>
                  <span className="chapter__status">Live</span>
                </p>

                <h3 className="chapter__name" id={`${chapter.key}-name`}>
                  {chapter.name}
                </h3>

                <blockquote className="chapter__quote">
                  <p>{chapter.headline}</p>
                  <cite>Stated on {chapter.domain}</cite>
                </blockquote>

                <p className="chapter__standfirst">{chapter.standfirst}</p>

                <ol className="chapter__loop" aria-label={`${chapter.name} loop`}>
                  {chapter.loop.map((step) => (
                    <li key={step} className="chapter__loop-step">
                      {step}
                    </li>
                  ))}
                </ol>

                <p className="chapter__body">{chapter.body}</p>
                <p className="chapter__observed">{chapter.observed}</p>

                <a
                  className="chapter__cta"
                  href={chapter.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open {chapter.name}</span>
                  <span className="chapter__cta-arrow" aria-hidden="true">
                    ↗
                  </span>
                  <span className="chapter__cta-domain">{chapter.domain}</span>
                </a>
              </Reveal>

              <div className="chapter__evidence">
                <Reveal className="plate plate--wide" delay={80}>
                  <figure className="plate__figure">
                    <span className="plate__aperture">
                      <Image
                        className="plate__img"
                        src={chapter.hero.src}
                        alt={chapter.hero.alt}
                        width={chapter.hero.width}
                        height={chapter.hero.height}
                        sizes="(max-width: 900px) 100vw, 55vw"
                        priority={i === 0}
                      />
                    </span>
                    <figcaption className="plate__caption label">
                      <span>{chapter.plates[0]}</span>
                      <span>{chapter.domain}</span>
                    </figcaption>
                  </figure>
                </Reveal>

                <Reveal className="plate plate--detail" delay={160}>
                  <figure className="plate__figure">
                    <span className="plate__aperture plate__aperture--tight">
                      <Image
                        className="plate__img"
                        src={chapter.detail.src}
                        alt={chapter.detail.alt}
                        width={chapter.detail.width}
                        height={chapter.detail.height}
                        sizes="(max-width: 900px) 100vw, 45vw"
                      />
                    </span>
                    <figcaption className="plate__caption label">
                      <span>{chapter.plates[1]}</span>
                    </figcaption>
                    <p className="plate__note">{chapter.detail.caption}</p>
                  </figure>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── Method / connective tissue ──────────────────────────── */}
      <section className="method" aria-labelledby="method-heading">
        <div className="container">
          <Reveal as="header" className="section-head">
            <h2 className="label" id="method-heading">
              The connective tissue
            </h2>
            <p className="section-head__note">
              Two products, one method — and the next loop already in the workshop.
            </p>
          </Reveal>

          <ul className="method__list">
            {[
              [
                'One loop, closed end to end',
                'A product earns its place by finishing a loop, not by covering a category. Learn → Teach → Interview → Apply. Card → Night → Result.',
              ],
              [
                'Meet the loop where it happens',
                'Interview prep lives on a study surface. A fight lookup lives in the browser tab. The shape of the product follows the shape of the habit.',
              ],
              [
                'Scope is a decision',
                'Every feature we skip is something we chose not to get wrong. Narrow is the strategy, not a limitation.',
              ],
              [
                'Research earns its way into products',
                'Models and methods change. The durable work is learning which workflows deserve automation, where judgment belongs, and what people will trust.',
              ],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} className="method__item" delay={i * 70}>
                <h3 className="method__title">{title}</h3>
                <p className="method__body">{body}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className="workshop" delay={80}>
            <p className="workshop__label label">In the workshop</p>
            <p className="workshop__body">
              <strong>Agent Fleet</strong> — an exploration into reusable,
              role-specific agents for recurring operational work. Scope,
              autonomy, and viability are still being tested. Nothing is being
              sold, and there is nothing public to show yet.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Final CTA ───────────────────────────────────────────── */}
      <section className="invite" aria-labelledby="invite-heading">
        <div className="container">
          <Reveal>
            <h2 className="invite__headline" id="invite-heading">
              Different products. One standard: make the outcome feel inevitable.
            </h2>
            <p className="invite__body">
              Castleridge Labs researches recurring work by building focused
              software around it. The clearest proof is what we have shipped.
            </p>
          </Reveal>

          <ul className="invite__products" aria-label="Live products">
            {CHAPTERS.map((chapter, i) => (
              <Reveal
                as="li"
                key={chapter.key}
                className={`invite__product invite__product--${chapter.key}`}
                delay={80 + i * 90}
              >
                <a href={chapter.href} target="_blank" rel="noopener noreferrer">
                  <span className="invite__product-num label">{chapter.index}</span>
                  <span className="invite__product-name">{chapter.name}</span>
                  <span className="invite__product-line">{chapter.outcome}</span>
                  <span className="invite__product-domain label">
                    {chapter.domain} <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal className="invite__aside" delay={240}>
            <a
              className="button button--quiet"
              href="https://github.com/Castleridge-Labs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Castleridge on GitHub ↗
            </a>
          </Reveal>
        </div>
      </section>

      <footer className="footer" role="contentinfo">
        <div className="container footer__inner">
          <span className="footer__mark">Castleridge Labs</span>
          <span className="footer__note label">AI research + software studio</span>
        </div>
      </footer>
    </main>
  );
}
