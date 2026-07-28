/* Shared chrome: nav, footer, WhatsApp float, reveal animations */

const WA_NUMBER = "971500000000"; // placeholder — replace with Vineyard's WhatsApp business line
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hello Vineyard — I'd like to speak to a consultant.")}`;

const NAV_ITEMS = [
  ["index.html", "Home"],
  ["properties.html", "Properties"],
  ["off-plan.html", "Off-Plan"],
  ["areas.html", "Communities"],
  ["services.html", "Services"],
  ["about.html", "About"],
  ["contact.html", "Contact"]
];

function buildNav() {
  const root = document.getElementById("nav-root");
  if (!root) return;
  const mode = root.dataset.nav || "solid";
  const active = root.dataset.active || "";
  const links = NAV_ITEMS.map(([href, label]) =>
    `<li><a href="${href}" class="${href === active ? "active" : ""}">${label}</a></li>`).join("");

  root.outerHTML = `
  <header class="nav ${mode === "solid" ? "nav--solid" : ""}" id="site-nav">
    <div class="wrap">
      <a class="brand" href="index.html">
        <span class="brand__word">Vineyard</span>
        <span class="brand__sub">Real Estate · Dubai</span>
      </a>
      <ul class="nav__links">${links}</ul>
      <div class="nav__cta">
        <div class="nav__lang" title="Multilingual — demo"><span class="on">EN</span><span>عربي</span><span>РУ</span></div>
        <a class="btn btn--solid" href="contact.html">Book a Consultation</a>
        <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>
  <nav class="mobile-menu" id="mobile-menu" aria-hidden="true">
    ${NAV_ITEMS.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
    <div class="mm-meta">realestate@vineyardholding.com<br>Dubai, United Arab Emirates</div>
  </nav>`;

  const nav = document.getElementById("site-nav");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobile-menu");
  if (mode !== "solid") {
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    menu.setAttribute("aria-hidden", String(!open));
  });
}

function buildFooter() {
  const root = document.getElementById("footer-root");
  if (!root) return;
  root.outerHTML = `
  <footer class="footer">
    <div class="footer__cta">
      <div class="wrap">
        <h2 class="display-lg">Your next address is a <em>conversation</em> away.</h2>
        <a class="btn btn--outline-light" href="contact.html">Talk to Vineyard</a>
      </div>
    </div>
    <div class="wrap footer__grid">
      <div>
        <span class="brand__word serif">Vineyard</span>
        <p class="about-blurb">A Dubai brokerage under Vineyard Holding — advising private clients on residences, investments and off-plan opportunities across the Emirates.</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="properties.html">Properties for Sale</a></li>
          <li><a href="properties.html?intent=rent">Properties for Rent</a></li>
          <li><a href="off-plan.html">Off-Plan Projects</a></li>
          <li><a href="areas.html">Communities</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="contact.html#faq">FAQ</a></li>
        </ul>
      </div>
      <div>
        <h4>Head Office</h4>
        <ul>
          <li>Dubai, United Arab Emirates</li>
          <li><a href="mailto:realestate@vineyardholding.com">realestate@vineyardholding.com</a></li>
          <li><a href="${WA_LINK}" target="_blank" rel="noopener">WhatsApp Business</a></li>
          <li><a href="https://www.linkedin.com/company/vineyardrealestate/" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a></li>
        </ul>
        <p style="margin-top:20px"><span class="badge-demo">Design concept — demo preview</span></p>
      </div>
    </div>
    <div class="footer__wordmark" aria-hidden="true">VINEYARD</div>
    <div class="footer__legal">
      <div class="wrap">
        <span>© <span id="yr"></span> Vineyard Real Estate · Part of Vineyard Holding</span>
        <span>DED License 000000 · RERA ORN 00000 <em>(placeholders)</em></span>
        <span><a href="#">Privacy</a> · <a href="#">Terms</a></span>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="${WA_LINK}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2.05 22l5.3-1.38a9.87 9.87 0 0 0 4.69 1.19h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c.01-4.54 3.7-8.23 8.25-8.23m-3.53 4.44c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28-.25-.13-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.05-.38-1.99-1.23a7.44 7.44 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.84-.2-.48-.4-.42-.55-.42h-.49z"/></svg>
    <span>WhatsApp us</span>
  </a>`;
  document.getElementById("yr").textContent = new Date().getFullYear();
}

function initReveal() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".rv").forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
}

/* Count-up numbers: <span data-count="1200" data-prefix="AED " data-suffix="M+"> */
function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; io.unobserve(el);
      const target = parseFloat(el.dataset.count);
      const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
      const dur = 1400, t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(target * eased).toLocaleString() + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  els.forEach(el => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  buildNav();
  buildFooter();
  /* reveal AFTER dynamic sections render */
  requestAnimationFrame(() => { initReveal(); initCounters(); });
});
