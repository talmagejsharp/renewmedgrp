import { specialties } from "../content/programs.js";

export const phone = '<a href="tel:+19092064495">909-206-4495</a>';
export const email = '<a href="mailto:info@renewmedgrp.com">info@renewmedgrp.com</a>';
const logo =
  '<a class="brand" href="/"><img src="/images/renew.png" width="328" height="100" alt="Renew Medical Group"></a>';
const specialtiesNav = specialties.map((s) => `<a href="/${s.slug}/">${s.name}</a>`).join("");
const arrow = '<span aria-hidden="true">→</span>';
export function button(label, href, extra = "") {
  return `<a class="button ${extra}" href="${href}">${label} ${arrow}</a>`;
}

function header() {
  return `<a class="skip" href="#main">Skip to content</a>
    <div class="utility"><div class="wrap">
      ${phone}<a href="/#verification">Provider Verification</a><a href="/#billing">Patient Billing</a>
    </div></div>
    <header class="wrap">${logo}
      <button id="menu" aria-expanded="false" aria-controls="nav">Menu <span aria-hidden="true">☰</span></button>
      <nav id="nav" aria-label="Main">
        <a href="/">Home</a><a href="/about/">About</a>
        <div class="dropdown"><a href="/services/">Services</a>
          <button type="button" aria-controls="specialties" aria-expanded="false" aria-label="Show specialties">⌄</button>
          <div id="specialties">${specialtiesNav}</div>
        </div>
        <a href="/our-team/">Our Team</a><a href="/for-providers/">For Clinicians</a>
        ${button("Contact Us", "/contact-us/")}
      </nav>
    </header>`;
}

function footer() {
  return `<footer><div class="wrap footer-grid">
  <div>${logo}<p>We offer management services customized to your healthcare facility and its specific needs.</p></div>
  <div><h3>Popular Services</h3>${specialtiesNav}</div>
  <div><h3>Get In Touch</h3>${email}${phone}<a href="/#verification">Provider Verification</a><a href="/#billing">Patient Billing</a></div>
 </div>
 <div class="wrap fine"><span>© 2026 Renew Medical Group. All Rights Reserved.</span><a href="/privacy-policy/">Privacy Policy</a></div>
 </footer>`;
}

export function layout(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${title ? title + " | " : ""}Renew Medical Group</title>
<link rel="stylesheet" href="/site.css">
<link rel="preload" as="font" href="/fonts/manrope.woff2" type="font/woff2" crossorigin>
<script defer src="/site.js"></script>
</head>
<body>${header()}<main id="main">${body}</main>${footer()}</body>
</html>`;
}
