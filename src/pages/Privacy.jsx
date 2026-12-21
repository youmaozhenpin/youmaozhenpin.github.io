import './Privacy.css';

export default function Privacy() {
  return (
    <div className="privacy-page">
      <section className="privacy-hero page-hero-photo" style={{ '--hero-img': "url('/img/products/glass-office.webp')" }}>
        <div className="container">
          <span className="hero-badge">Legal</span>
          <h1>Privacy Policy</h1>
          <p className="hero-sub">How we handle the information you share with us.</p>
        </div>
      </section>

      <section className="section-white">
        <div className="container privacy-body">
          <p className="privacy-updated">Last updated: December 2026</p>

          <h2>1. Who we are</h2>
          <p>
            This website is operated by Hebei Youmao Zhenpin Trading Co., Ltd.
            (&ldquo;Youmao Zhenpin&rdquo;, &ldquo;we&rdquo;), Hengshui, Hebei, China.
            You can reach us at <a href="mailto:youmaozhenpin@gmail.com">youmaozhenpin@gmail.com</a> or
            WhatsApp <a href="https://wa.me/8615690180200" target="_blank" rel="noopener noreferrer">+86 156 9018 0200</a>.
          </p>

          <h2>2. What we collect</h2>
          <ul>
            <li>Details you submit through our quote form: name, company, email, phone or WhatsApp number, destination country and project requirements.</li>
            <li>Messages you send us by WhatsApp or email.</li>
            <li>Basic technical data such as browser type, device type, approximate region and pages viewed, when analytics is enabled.</li>
          </ul>

          <h2>3. Why we use it</h2>
          <ul>
            <li>To answer your inquiry, prepare quotations and follow up on your project.</li>
            <li>To improve the content and performance of this website.</li>
            <li>To meet accounting, shipping and legal obligations once an order is placed.</li>
          </ul>

          <h2>4. Sharing</h2>
          <p>
            We do not sell your data. We share it only with service providers that
            help us operate: our form-delivery provider (Web3Forms), our email
            provider, and — when enabled — Google Analytics and Microsoft Clarity
            for aggregated traffic statistics. Freight forwarders receive only the
            shipping details required for delivery.
          </p>

          <h2>5. Cookies and local storage</h2>
          <p>
            We use local storage to remember a single preference: whether you turned
            the background music on or off. Analytics cookies are only set when an
            analytics ID is configured. You can clear these at any time in your
            browser settings.
          </p>

          <h2>6. Retention</h2>
          <p>
            Inquiry records are kept for up to 24 months so we can pick up a
            conversation where it left off, unless you ask us to delete them earlier.
          </p>

          <h2>7. Your rights</h2>
          <p>
            You may request access to, correction of, or deletion of the information
            you sent us by emailing <a href="mailto:youmaozhenpin@gmail.com">youmaozhenpin@gmail.com</a>.
            We respond within 30 days.
          </p>

          <h2>8. Changes</h2>
          <p>
            If this policy changes materially, we will update the date above.
          </p>
        </div>
      </section>
    </div>
  );
}