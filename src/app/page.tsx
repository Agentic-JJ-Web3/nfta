const navItems = ['Home', 'Community', 'Affiliates', 'Contact'];

const affiliateLinks = [
  { name: 'Exness', href: '#' },
  { name: 'Funding Pips', href: '#' },
  { name: 'Other Prop Firms', href: '#' },
];

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M19.59 6.69A4.83 4.83 0 0 1 16 5.13V16a6 6 0 1 1-6-6c.22 0 .44 0 .66.04v3.04a3 3 0 1 0 2.34 2.92V2h3a4.83 4.83 0 0 0 3.59 4.69Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.75A4 4 0 0 0 3.75 7.75v8.5a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-8.5a4 4 0 0 0-4-4h-8.5Zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="top-nav glass motion-rise">
        <p className="logo">NFTA</p>
        <nav>
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className="hero motion-rise-delay">
        <p className="eyebrow">Nazill Forex Trading Academy</p>
        <h1>A clean, focused trading community built for growth.</h1>
        <p className="hero-copy">
          Founded by <strong>Nazill FX</strong>, NFTA brings modern education, practical guidance,
          and a serious trader mindset in one premium community.
        </p>

        <div className="cta-row">
          <a className="btn btn-primary" href="#community">
            Join the Community
          </a>
          <a className="btn btn-secondary" href="#affiliate">
            Explore Affiliates
          </a>
        </div>

        <div className="socials" aria-label="social links">
          <a href="#" aria-label="TikTok">
            <TikTokIcon />
            TikTok
          </a>
          <a href="#" aria-label="Instagram">
            <InstagramIcon />
            Instagram
          </a>
        </div>
      </section>

      <section id="community" className="card-row">
        <article className="glass card motion-up">
          <h2>WhatsApp Community</h2>
          <p>
            Join our WhatsApp group to get market updates, share setups, and engage with traders
            in real-time.
          </p>
          <a className="text-link" href="#">
            Request WhatsApp Invite →
          </a>
        </article>

        <article id="affiliate" className="glass card motion-up-delay">
          <h2>Affiliate Partners</h2>
          <p>Trusted links for brokers and prop firms recommended by the NFTA team.</p>
          <ul className="affiliate-list">
            {affiliateLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
