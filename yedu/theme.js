// Day or night: follows the browser until the switch says otherwise. The main page of this site keeps its choice under the same name.
{
  const root = document.documentElement, system = matchMedia("(prefers-color-scheme:dark)"), button = document.querySelector(".mode"), street = document.querySelector("#city2");
  const saved = () => { try { const t = localStorage.getItem("theme"); return t == "dark" || t == "light" ? t : null } catch { return null } };
  let drawn = null;
  const apply = t => {
    const dark = t ? t == "dark" : system.matches;
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector("meta[name=theme-color]").content = dark ? "#10142a" : "#edf3f6";
    button.setAttribute("aria-pressed", dark);
    if (drawn != dark) { street.innerHTML = city(!dark); drawn = dark }
  };
  apply(saved());
  system.addEventListener("change", () => apply(saved()));
  addEventListener("storage", e => { if (e.key == "theme" || !e.key) apply(saved()) });
  addEventListener("pageshow", e => { if (e.persisted) apply(saved()) });
  button.onclick = () => {
    const t = root.dataset.theme == "dark" ? "light" : "dark";
    apply(t);
    // back on the browser's own setting: follow it again
    try { (t == "dark") == system.matches ? localStorage.removeItem("theme") : localStorage.setItem("theme", t) } catch { }
  };
}
