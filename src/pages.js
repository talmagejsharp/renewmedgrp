import { button, phone, email } from "./shell.js";
import { assessment, banner, icon, locations, points, programs, support } from "./components.js";
import { specialties, model, regions } from "../content/programs.js";
import { team } from "../content/team.js";

export function home() {
  const order = [0, 2, 3, 1].map((i) => specialties[i]);
  return `<section class="hero">
   <div class="wrap">
    <div class="label">Welcome to Renew Medical Group</div>
    <h1><span>Medicine made personal.</span><em>Partnerships built to last.</em></h1>
    <p>Which best describes you?</p>
    <div class="actions">${button("I’m a Hospital Administrator", "/services/", "light")}${button("I’m a Clinician", "/for-providers/", "outline")}</div>
   </div>
  </section>
  <nav class="wrap quick" aria-label="Specialties">
   ${order.map((s) => `<a href="/${s.slug}/">${icon(s)}<span><small>Specialty</small>${s.name}</span><b aria-hidden="true">↗</b></a>`).join("")}
  </nav>
  <section class="wrap section columns">
   <div><div class="label">About Renew Medical Group</div><h2>Built Around<br>Your Hospital</h2></div>
   <div><p>Our Specialty Department Assessment focuses on improving provider efficiency and reducing hospital costs.</p>
   <p>We work with your hospital to build lasting teams across anesthesia, inpatient medicine, critical care and diagnostic imaging.</p>
   <div class="actions">${button("Connect With Us", "/contact-us/")}<a href="/about/">About Renew →</a></div></div>
  </section>
  ${locations()}${programs(true)}
  <section class="strip"><div class="wrap"><div><div class="label">Trusted Clinical Expertise</div><h2>Coverage You Can Count On</h2>
  <p>Physicians lead our programs and build teams that stay together.</p></div>${button("Contact Now", "/contact-us/", "light")}</div></section>
  ${support()}`;
}

export function about() {
  return `${banner("About Renew Medical Group", "Clinician owned.<br>Hospital focused.")}
 <section class="wrap section columns"><div><div class="label">Who We Are</div><h2>Built Around Your Hospital</h2></div>
 <div><p>Renew Medical Group is a physician services company owned and led by clinicians. We help hospitals recruit and keep physicians, stabilize clinical coverage and address the cost of hospital subsidies.</p>
 <p>Our teams take responsibility for staffing, scheduling, credentialing and clinical performance. We work with hospital leaders to plan for changing patient volumes and expand programs across facilities.</p>
 ${button("Our Team", "/our-team/")}</div></section>
 <div class="tint">${points("Our Model", "Partnership That Powers Success", [
   [
     "Full program management",
     "Renew handles the work of recruiting and scheduling clinicians, obtaining credentials and monitoring quality.",
   ],
   ["Financial alignment", "We review coverage costs and hospital subsidies with your leadership team."],
   [
     "Clinical excellence",
     "Medical directors work with clinicians to review patient outcomes and retain experienced providers.",
   ],
   [
     "Room to grow",
     "When demand changes, we help you add services and extend programs to affiliated hospitals.",
   ],
 ])}</div>${programs(true)}${assessment()}`;
}

export function services() {
  return (
    banner(
      "Services",
      "Hospital-based clinical programs",
      "Renew builds and manages specialty departments. Each hospital works with one partner for recruiting, credentialing, physician leadership and quality review.",
    ) +
    assessment() +
    programs() +
    '<div class="tint">' +
    points("Every Program", "One Model, Every Specialty", model) +
    "</div>"
  );
}

export function specialty(s) {
  const lead = team.find((t) => t[0] === s.lead);
  const profile = lead
    ? `<section class="wrap section"><div class="label">Clinical Leadership</div><h2>${lead[1]}</h2><p class="measure">${lead[3]}</p>${button("Meet " + lead[1], "/" + lead[0] + "/")}</section>`
    : "";
  return (
    banner(s.name, s.title, s.description) +
    points("What We Deliver", s.name, s.points) +
    '<div class="tint">' +
    points("End-to-End Management", "We Handle the Details", model) +
    "</div>" +
    profile +
    assessment()
  );
}

export function directory() {
  return (
    banner("Our Team", "Meet Our Professional Team") +
    `<section class="wrap section roster">${team
      .map(
        ([slug, name, role]) =>
          `<a href="/${slug}/"><h3>${name}</h3><p>${role}</p><span aria-hidden="true">↗</span></a>`,
      )
      .join("")}</section>`
  );
}

export function bio([slug, name, role, description, photo]) {
  return `<section class="tint"><div class="wrap section profile">
 ${photo ? `<img src="/images/${photo}" alt="${name}">` : ""}
 <div><div class="label">Meet the Team</div><h1>${name}</h1><h3>${role}</h3>
 ${description ? `<p>${description}</p>` : ""}
 <a href="/our-team/">← Back to Our Team</a></div></div></section>${assessment()}`;
}

export function clinicians() {
  return (
    banner(
      "For Clinicians",
      "Now Hiring",
      "Physicians and CRNAs work with Renew in eight states. Explore the regions and specialties below, or contact our recruiting team about other opportunities.",
    ) +
    `<section class="wrap section jobs">
 <div class="label">Current Openings</div><h2>Open Positions by Region</h2>
 <label for="region">Filter by state</label>
 <select id="region"><option value="">All states</option>${Object.keys(regions)
   .map((s) => "<option>" + s + "</option>")
   .join("")}</select>
 <p>Please confirm availability with recruiting before applying.</p>
 ${Object.entries(regions)
   .map(
     ([state, jobs]) => `<section data-region="${state}"><h3>${state}</h3>
 ${jobs.map(([field, roles]) => `<div><span>${field}</span><strong>${roles}</strong></div>`).join("")}</section>`,
   )
   .join("")}
 </section>
 <section class="strip"><div class="wrap"><div><div class="label">Join Renew</div><h2>Get In Touch With Our Recruiting Team</h2></div>
 ${button("Apply Now", "mailto:Recruiting@renewmedgrp.com", "light")}</div></section>`
  );
}

export function contact() {
  return (
    banner("Contact Us", "Get In Touch") +
    `<section class="wrap section columns support">
 <div id="assessment"><div class="label">For hospitals</div><h2>Free Specialty Department Assessment</h2>
 <p>Contact us to discuss your department’s coverage needs and schedule an assessment.</p>
 ${email}<br>${phone}</div>
 <div><div class="label">For clinicians</div><h2>Recruiting</h2><p>Ask about opportunities for physicians and CRNAs.</p><a href="mailto:Recruiting@renewmedgrp.com">Recruiting@renewmedgrp.com</a><br><a href="/for-providers/">Explore open positions →</a></div>
 </section><div class="tint">${support()}</div>`
  );
}

export function privacy() {
  return (
    banner("Renew Medical Group", "Privacy Policy") +
    `<section class="wrap section"><div class="measure">
 <h2>Request the current policy</h2>
 <p>This reconstruction does not contain the complete original privacy policy. Please contact Renew Medical Group for the current version or for questions about how personal information is handled.</p>
 <p>${email}<br>${phone}</p>
 <p>Mail: Renew Medical Group, 700 E. Redlands Blvd, #U302, Redlands, CA 92373</p>
 <p>This preview uses local images and fonts. It has no patient portal or submission forms. Email links open your own mail application.</p>
 </div></section>`
  );
}
