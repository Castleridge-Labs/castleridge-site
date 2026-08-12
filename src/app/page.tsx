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
      alt: 'The public jamesperalta.com landing page with the headline “Make the hard part familiar”, practice actions, and a candidate rehearsing at a laptop.',
      width: 1920,
      height: 813,
    },
    detail: {
      src: '/product-captures/james-peralta-detail.jpg',
      alt: 'The James Peralta live sample interview: a conversation between interviewer and candidate beside a Python editor.',
      width: 1920,
      height: 877,
      caption: 'The product in motion — reasoning, follow-ups, and code in one interview surface.',
    },
    plates: ['FIG. 02 — PRODUCT PROMISE', 'FIG. 03 — INTERVIEW SURFACE'],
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
      alt: 'The public ufccalendar.tech landing page with the headline “Never miss a fight again”, user proof, and the browser extension entering the frame.',
      width: 1920,
      height: 869,
    },
    detail: {
      src: '/product-captures/ufc-calendar-detail.jpg',
      alt: 'The UFC Calendar browser extension showing an upcoming fight card, local start time, fighter matchups, Main Card and Prelims tabs, and spoiler controls.',
      width: 1920,
      height: 869,
      caption: 'The lookup, in-tab — local start time, matchups, card tabs, and spoiler control.',
    },
    plates: ['FIG. 04 — PRODUCT PROMISE', 'FIG. 05 — EXTENSION SURFACE'],
  },
  {
    key: 'aivas',
    index: '03',
    name: 'AI VAs',
    href: 'https://www.aivas.cloud/',
    domain: 'aivas.cloud',
    outcome: 'One inbox, every enquiry answered.',
    headline: 'One inbox, every enquiry answered.',
    standfirst: 'AI Virtual Assistants for business chat that keep the conversation going.',
    loop: ['Enquire', 'Reply', 'Review', 'Book'],
    body:
      'Business enquiries arrive in Instagram DMs at all hours — openings, prices, bookings — and go cold when nobody is free to answer. The product closes that loop in the inbox where it already happens: the assistant replies in the operator’s voice, escalates anything off-script for human sign-off, and carries a qualified lead through to a booked appointment.',
    observed:
      'The public surface leads with a single promise — one inbox, every enquiry answered — and shows the loop as four moves: answered DMs, a human review queue for off-script asks, logged conversion, and a calendar confirmation instead of another to-do.',
    hero: {
      src: '/product-captures/aivas-hero.jpg',
      alt: 'The public aivas.cloud sign-in page with the AI VAs mark, the promise “One inbox, every enquiry answered”, and a showcase of Instagram DM, review, analytics, and booking cards.',
      width: 1920,
      height: 900,
    },
    detail: {
      src: '/product-captures/aivas-detail.jpg',
      alt: 'AI VAs public showcase: an Instagram business chat booking a Thursday session, conversion bars, calendar confirmation, and off-script escalations to a human.',
      width: 1920,
      height: 1493,
      caption: 'The loop in the inbox — reply, review, convert, and book without leaving the chat.',
    },
    plates: ['FIG. 06 — PRODUCT PROMISE', 'FIG. 07 — INBOX SURFACE'],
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
            <p className="section-head__note">Three products, one method.</p>
          </Reveal>

          <ul className="method__list">
            {[
              [
                'One loop, closed end to end',
                'A product earns its place by finishing a loop, not by covering a category. Learn → Teach → Interview → Apply. Card → Night → Result. Enquire → Reply → Review → Book.',
              ],
              [
                'Meet the loop where it happens',
                'Interview prep lives on a study surface. A fight lookup lives in the browser tab. Business chat lives in the Instagram inbox. The shape of the product follows the shape of the habit.',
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
