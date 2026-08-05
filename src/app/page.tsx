export default function Home() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-headline">
        <div className="hero__reg" aria-hidden="true">
          <span className="label">Independent product company</span>
          <span className="reg-mark" />
          <span className="reg-mark" />
        </div>
        <div className="container hero__content">
          <p className="hero__mark">Castleridge</p>
          <h1 className="hero__headline" id="hero-headline">
            Software for the things people do again and again.
          </h1>
          <p className="hero__sub">
            Focused products that turn repeated work into reliable systems.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#portfolio">
              Explore our products
            </a>
            <a className="button button--quiet" href="#about">
              About Castleridge
            </a>
          </div>
        </div>
        <div className="hero__rule" aria-hidden="true" />
      </section>

      {/* ── Thesis ───────────────────────────────────────────────── */}
      <section className="thesis" id="about" aria-labelledby="thesis-heading">
        <div className="container">
          <h2 className="label" id="thesis-heading">About</h2>
          <p className="thesis__body" style={{ marginTop: '2rem' }}>
            Repeated work deserves better than{' '}
            <em>workarounds.</em> We identify the workflows people
            return to daily, weekly, without fail — and build the
            smallest complete product that handles them well. Each
            live product runs in production and teaches us something
            we carry into the next.
          </p>
        </div>
      </section>

      {/* ── Products ─────────────────────────────────────────────── */}
      <section className="products" id="portfolio" aria-labelledby="products-heading">
        <div className="container">
          <header className="products__header">
            <h2 className="label" id="products-heading">Portfolio</h2>
          </header>
          <ul className="products__list">
            {/* James Peralta */}
            <li className="product-item">
              <span className="product-item__num label">01</span>
              <div className="product-item__body">
                <h3>
                  <a
                    href="https://jamesperalta.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-item__name"
                  >
                    James Peralta
                  </a>
                </h3>
                <p className="product-item__desc">
                  Interview preparation that compounds across learning,
                  mock interviews, resume work, and applications.
                </p>
              </div>
              <span className="product-item__status status--live">Live</span>
            </li>

            {/* UFC Calendar */}
            <li className="product-item">
              <span className="product-item__num label">02</span>
              <div className="product-item__body">
                <h3>
                  <a
                    href="https://ufccalendar.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-item__name"
                  >
                    UFC Calendar
                  </a>
                </h3>
                <p className="product-item__desc">
                  Fast, trustworthy access to UFC fights, results, and stats.
                </p>
              </div>
              <span className="product-item__status status--live">Live</span>
            </li>

            {/* Agent Fleet */}
            <li className="product-item">
              <span className="product-item__num label">03</span>
              <div className="product-item__body">
                <h3 className="product-item__name">Agent Fleet</h3>
                <p className="product-item__desc">
                  Reusable role-specific business agents that handle the
                  recurring work of operating a company — so teams can focus
                  on the parts that actually require judgment.
                </p>
              </div>
              <span className="product-item__status status--dev">In development</span>
            </li>
          </ul>
        </div>
      </section>

      {/* ── Method ───────────────────────────────────────────────── */}
      <section className="method" aria-labelledby="method-heading">
        <div className="method__loop-line" aria-hidden="true" />
        <div className="container">
          <header className="method__header">
            <h2 className="label" id="method-heading">Method</h2>
          </header>
          <ol className="method__steps" aria-label="How we work">
            <li className="method__step">
              <p className="method__step-num">— 01</p>
              <h3 className="method__step-title">Observe</h3>
              <p className="method__step-body">
                Find the repeated workflow — the thing people do every day,
                every week, that still has no good tool.
              </p>
            </li>
            <li className="method__step">
              <p className="method__step-num">— 02</p>
              <h3 className="method__step-title">Build</h3>
              <p className="method__step-body">
                Make the smallest complete product. No speculative features.
                Just what the workflow actually needs.
              </p>
            </li>
            <li className="method__step">
              <p className="method__step-num">— 03</p>
              <h3 className="method__step-title">Operate</h3>
              <p className="method__step-body">
                Ship it. Run it in production. Learn what matters
                from real use, not assumptions.
              </p>
            </li>
            <li className="method__step">
              <p className="method__step-num">— 04</p>
              <h3 className="method__step-title">Carry forward</h3>
              <p className="method__step-body">
                Every product teaches something. Infrastructure,
                patterns, judgment — all of it transfers to the next.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* ── Principles ───────────────────────────────────────────── */}
      <section className="principles" aria-labelledby="principles-heading">
        <div className="container">
          <header className="principles__header">
            <h2 className="label" id="principles-heading">Principles</h2>
          </header>
          <ul className="principles__list">
            {[
              ['01', 'Products ship. Half-finished software teaches nothing.'],
              ['02', 'Scope is a decision. Every feature we skip is something we chose not to get wrong.'],
              ['03', 'Repeated work is the signal. If someone does it twice a week, it deserves to be solved properly.'],
              ['04', 'One product informs the next. We do not start over — we compound.'],
            ].map(([num, text]) => (
              <li key={num} className="principle-item">
                <span className="principle-item__num label">{num}</span>
                <p className="principle-item__text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="footer" role="contentinfo">
        <div className="container footer__inner">
          <span className="footer__mark">Castleridge Labs</span>
          <a
            href="https://github.com/Castleridge-Labs"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__contact"
          >
            GitHub ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
