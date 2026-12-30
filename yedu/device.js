// Which device's pictures to show. In a guide one switch changes the whole page, and the choice is kept.
// Everywhere else each switch belongs to its own picture and changes nothing but that.
const root = document.documentElement, names = { d: "Computer", p: "Android phone", e: "Android e-reader" }, bar = document.querySelector(".bar");
const press = (at, d) => at.querySelectorAll(".pick button").forEach(b => b.setAttribute("aria-pressed", b.value == d));
function setGuide(d) {
  // the step you are reading stays where it is, though the ones above it change length
  const under = bar.offsetHeight, steps = [...document.querySelectorAll("main h2")].map(e => ({ e, y: e.getBoundingClientRect().top, shown: e.offsetHeight > 0 }));
  root.dataset.device = d;
  try { localStorage.setItem("yedu-device", d) } catch { }
  press(bar, d);
  if (scrollY > 0) {
    const kept = steps.filter(s => s.shown && s.e.offsetHeight), at = kept.find(s => s.y >= under && s.y < innerHeight) || kept.findLast(s => s.y < under);
    if (at) scrollBy({ top: at.e.getBoundingClientRect().top - at.y, behavior: "instant" });
  }
  dispatchEvent(new Event("resize"));
}
document.querySelectorAll("[data-pick]").forEach(e => {
  const p = document.createElement("span"), fig = e.closest("figure"), d0 = root.dataset.device; p.className = "pick"; p.role = "group"; p.ariaLabel = "Show pictures for";
  const set = fig ? d => { fig.dataset.device = d; press(fig, d) } : setGuide;
  for (const d of e.dataset.pick) { const b = document.createElement("button"); b.type = "button"; b.value = d; b.innerHTML = names[d].replace("Android ", "<span>Android </span>"); b.onclick = () => set(d); p.append(b) }
  e.append(p);
  if (fig) set(d0); else press(bar, d0);
});
if (!bar && document.querySelector("figure[data-device]")) delete root.dataset.device; // the pictures decide for themselves now
