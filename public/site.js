const mobile = document.querySelector("#menu");
const specialty = document.querySelector(".dropdown button");
const toggle = (button, open) => button.setAttribute("aria-expanded", String(open));
for (const button of [mobile, specialty]) {
  button.addEventListener("click", () =>
    toggle(button, button.getAttribute("aria-expanded") !== "true"),
  );
}
function closeOutside(target) {
  if (!target.closest(".dropdown")) toggle(specialty, false);
  if (!target.closest("header")) toggle(mobile, false);
}
document.addEventListener("click", (e) => closeOutside(e.target));
document.addEventListener("focusin", (e) => closeOutside(e.target));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const active = [specialty, mobile].find((b) => b.getAttribute("aria-expanded") === "true");
  if (active) {
    toggle(active, false);
    active.focus();
  }
});

const filter = document.querySelector("#region");
if (filter) {
  filter.addEventListener("change", () => {
    for (const el of document.querySelectorAll("[data-region]")) {
      el.hidden = !!filter.value && filter.value !== el.dataset.region;
    }
  });
}
