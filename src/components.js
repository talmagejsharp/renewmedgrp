import { readFileSync } from "node:fs";
import { specialties, regions } from "../content/programs.js";
import { button } from "./shell.js";

const symbols = {
  anesthesia: '<path d="M7 10q0-6 5-6t5 6l3 5c2 6-18 6-16 0zM9 15h6M12 19v3M9 10h.1M15 10h.1"/>',
  radiology:
    '<circle cx="12" cy="10" r="8"/><circle cx="12" cy="10" r="4"/><path d="M3 21h18M12 10v11M8 14h8"/>',
  "hospital-medicine": '<path d="M5 21V3h14v18M2 21h20M10 21v-5h4v5M12 6v6M9 9h6"/>',
  "critical-care-icu": '<path d="M2 13h5l3-8 4 14 3-6h5M4 9a5 5 0 0 1 8-5 5 5 0 0 1 8 5M5 16l7 6 7-6"/>',
};
export function icon(s) {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${symbols[s.slug]}</svg>`;
}

export function banner(label, title, description = "") {
  return `<section class="banner"><div class="wrap"><div class="label">${label}</div><h1>${title}</h1>${description ? "<p>" + description + "</p>" : ""}</div></section>`;
}

export function points(label, title, items) {
  return `<section class="wrap section"><div class="label">${label}</div><h2>${title}</h2>
 <div class="points">${items.map(([name, description], i) => `<div><small>0${i + 1}</small><h3>${name}</h3><p>${description}</p></div>`).join("")}</div></section>`;
}

export function programs(home = false) {
  return `<section class="wrap section"><div class="label">${home ? "What We Do" : "Our Services"}</div>
  <h2>Specialty Programs, Fully Managed</h2>
  <div class="programs">${specialties.map((s) => `<a href="/${s.slug}/">${icon(s)}<h3>${s.name}</h3><p>${s.summary}</p><span aria-hidden="true">→</span></a>`).join("")}</div>
  ${home ? button("View All Services", "/services/") : ""}
 </section>`;
}

export function assessment() {
  return `<section class="strip"><div class="wrap"><div><div class="label">For hospital administrators</div><h2>Free Specialty Department Assessment</h2></div>${button("Get a Free Assessment", "/contact-us/#assessment", "light")}</div></section>`;
}

export function locations() {
  const map = readFileSync("src/states.svg", "utf8").replace(/data-name="([^"]+)"/g, (attr, state) =>
    state in regions ? attr + ' class="partner"' : attr,
  );
  return `<section class="tint"><div class="wrap section columns"><div>
  <div class="label">Our Locations</div><h2>Where We Partner</h2>
  <p>Renew partners with hospitals across the country, with a footprint that keeps growing.</p>
  <ul class="states">${Object.keys(regions)
    .map((state) => "<li>" + state + "</li>")
    .join("")}</ul>
  ${button("For Clinicians", "/for-providers/")}
 </div><div class="map">${map}</div></div></section>`;
}

export function support() {
  return `<section class="wrap section columns support">
  <div id="verification"><h2>Provider Verification</h2>
  <p>For credentialing or verification, contact our team with the provider’s full name and NPI.</p><a href="mailto:verifications@renewmedgrp.com">verifications@renewmedgrp.com</a></div>
  <div id="billing"><h2>Patient Billing</h2>
  <p>For billing questions or a copy of the HIPAA Requester Verification Form, contact the billing team. Standard email is unencrypted. Ask how to share documents securely.</p>
  <a href="mailto:patientbilling@renewmedgrp.com">patientbilling@renewmedgrp.com</a></div>
 </section>`;
}
