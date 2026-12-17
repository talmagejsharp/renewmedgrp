import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { layout } from "./src/shell.js";
import * as pages from "./src/pages.js";
import { specialties } from "./content/programs.js";
import { team } from "./content/team.js";

rmSync("dist", { recursive: true, force: true });
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/.nojekyll", "");

const routes = new Set();
function render(slug, title, body) {
  if (routes.has(slug)) throw Error("Duplicate URL " + slug);
  routes.add(slug);
  const prefix = slug ? "../" : "./";
  const html = layout(title, body).replace(/(href|src)="\//g, '$1="' + prefix);
  mkdirSync("dist/" + slug, { recursive: true });
  writeFileSync("dist/" + slug + "/index.html", html);
}
render("", "", pages.home());
render("about", "About", pages.about());
render("services", "Services", pages.services());
render("our-team", "Our Team", pages.directory());
render("for-providers", "For Clinicians", pages.clinicians());
render("contact-us", "Contact Us", pages.contact());
render("privacy-policy", "Privacy Policy", pages.privacy());
for (const item of specialties) render(item.slug, item.name, pages.specialty(item));
for (const member of team) render(member[0], member[1], pages.bio(member));
console.log("Built " + routes.size + " pages.");
