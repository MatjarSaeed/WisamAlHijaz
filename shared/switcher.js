/* مبدّل الثيمات المشترك: يُضمَّن في كل ثيم مع data-theme="<id>" */
(() => {
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const me = document.currentScript;
  const current = me.dataset.theme;
  const themes = window.WH_THEMES || [];
  lsSet("wh-theme", current);

  const L = () => (document.documentElement.lang === "en" ? "en" : "ar");
  const txt = {
    btn: { ar: "التصميم", en: "Design" },
    title: { ar: "اختر تصميم الموقع", en: "Choose a site design" },
    now: { ar: "الحالي", en: "Current" }
  };

  const root = document.createElement("div");
  root.className = "wh-switch";
  root.innerHTML = `
    <button class="wh-switch__btn" type="button" aria-expanded="false" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.6-.75 1.6-1.67 0-.43-.17-.83-.44-1.13-.29-.3-.44-.7-.44-1.12 0-.92.75-1.67 1.67-1.67H16.4c3.08 0 5.6-2.52 5.6-5.6C22 6.04 17.5 2 12 2z"/></svg>
      <span class="wh-switch__label"></span>
    </button>
    <div class="wh-switch__panel" role="dialog" hidden>
      <strong class="wh-switch__title"></strong>
      <ul class="wh-switch__list"></ul>
    </div>`;
  document.body.appendChild(root);

  const btn = root.querySelector(".wh-switch__btn");
  const panel = root.querySelector(".wh-switch__panel");

  function render() {
    const l = L();
    root.dir = l === "ar" ? "rtl" : "ltr";
    root.querySelector(".wh-switch__label").textContent = txt.btn[l];
    root.querySelector(".wh-switch__title").textContent = txt.title[l];
    root.querySelector(".wh-switch__list").innerHTML = themes.map(t => `
      <li><a href="../${t.id}/index.html" class="${t.id === current ? "is-current" : ""}" ${t.id === current ? 'aria-current="true"' : ""}>
        <span class="wh-switch__sw">${t.swatch.map(c => `<i style="background:${c}"></i>`).join("")}</span>
        <span class="wh-switch__txt"><b>${t.name[l]}</b><small>${t.desc[l]}</small></span>
        ${t.id === current ? `<em>${txt.now[l]}</em>` : ""}
      </a></li>`).join("");
  }
  const setOpen = open => { panel.hidden = !open; btn.setAttribute("aria-expanded", open); if (open) render(); };
  btn.addEventListener("click", () => setOpen(panel.hidden));
  document.addEventListener("click", e => { if (!root.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  render();
})();
