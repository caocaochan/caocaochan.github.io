// Which device's pictures to show. The choice is kept for every page.
const root = document.documentElement, names = { d: "Computer", p: "Android phone", e: "Android e-reader" };
function setDevice(d, at) {
  const y = at?.getBoundingClientRect().top;
  root.dataset.device = d;
  try { localStorage.setItem("yedu-device", d) } catch { }
  document.querySelectorAll(".pick button").forEach(b => b.setAttribute("aria-pressed", b.value == d));
  if (at) scrollBy({ top: at.getBoundingClientRect().top - y, behavior: "instant" }); // the button stays under the pointer
  dispatchEvent(new Event("resize"));
}
document.querySelectorAll("[data-pick]").forEach(e => {
  const p = document.createElement("span"); p.className = "pick"; p.role = "group"; p.ariaLabel = "Show pictures for";
  for (const d of e.dataset.pick) { const b = document.createElement("button"); b.type = "button"; b.value = d; b.innerHTML = names[d].replace("Android ", "<span>Android </span>"); b.onclick = () => setDevice(d, b); p.append(b) }
  e.append(p);
});
setDevice(root.dataset.device);
