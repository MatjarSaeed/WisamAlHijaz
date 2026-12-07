(() => {
  "use strict";
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ================= Language ================= */
  const AR = {}, AR_PH = {};
  $$("[data-i18n]").forEach(el => { if (!(el.dataset.i18n in AR)) AR[el.dataset.i18n] = el.innerHTML; });
  $$("[data-i18n-ph]").forEach(el => { AR_PH[el.dataset.i18nPh] = el.placeholder; });
  let lang = lsGet("wh-lang") === "en" ? "en" : "ar";
  const tr = k => (lang === "en" ? window.I18N_EN[k] : AR[k]) ?? AR[k] ?? k;

  const SUBS = {
    ar: {
      maint: ["كهرباء", "سباكة", "تكييف", "دهانات", "تشغيل ونظافة", "عقد صيانة دوري"],
      tours: ["المدينة المنورة التاريخية", "جدة التاريخية والكورنيش", "الطائف: الهدا والشفا", "جولة مخصّصة"],
      labor: ["عاملة منزلية", "سائق خاص", "عمالة مهنية للمنشآت"],
      refund: ["استرداد رسوم", "استرداد مستحقات", "أخرى"]
    },
    en: {
      maint: ["Electrical", "Plumbing", "Air conditioning", "Painting", "Operation & cleaning", "Periodic contract"],
      tours: ["Historic Madinah", "Historic Jeddah & Corniche", "Taif: Al-Hada & Al-Shafa", "Custom tour"],
      labor: ["Domestic worker", "Private driver", "Skilled labor for businesses"],
      refund: ["Fee refund", "Dues recovery", "Other"]
    }
  };
  const RC = {
    ar: ["التاريخ", "مقدّم الطلب", "الصفة", "الجوال", "المدينة", "الخدمة", "نوع الخدمة"],
    en: ["Date", "Applicant", "Type", "Mobile", "City", "Service", "Service type"]
  };

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { el.innerHTML = tr(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach(el => { el.placeholder = lang === "en" ? (window.I18N_EN[el.dataset.i18nPh] ?? AR_PH[el.dataset.i18nPh]) : AR_PH[el.dataset.i18nPh]; });
    $("#langLabel").textContent = lang === "ar" ? "English" : "العربية";
    document.title = lang === "ar" ? "مؤسسة وسام الحجاز | الموقع الرسمي" : "Wisam Al-Hijaz Establishment | Official Website";
    fillSubs(true);
    if (lastReceipt) renderReceipt(lastReceipt);
  }
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    lsSet("wh-lang", lang);
    applyLang();
  });

  /* ================= Header / nav ================= */
  const hdr = $("#hdr"), nav = $("#nav"), burger = $("#burger");
  addEventListener("scroll", () => hdr.classList.toggle("is-solid", scrollY > 40), { passive: true });
  const setNav = open => {
    if (open) nav.style.top = hdr.getBoundingClientRect().bottom + "px";
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  $$("a", nav).forEach(a => a.addEventListener("click", () => setNav(false)));
  addEventListener("keydown", e => e.key === "Escape" && setNav(false));
  matchMedia("(min-width: 1100px)").addEventListener("change", e => { if (e.matches) { setNav(false); nav.style.top = ""; } });

  /* ================= Directory tabs ================= */
  const tabs = $$(".dtab");
  function selectTab(key, focus) {
    tabs.forEach(t => {
      const on = t.dataset.tab === key;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) t.focus();
      if (on) t.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t.dataset.tab));
    t.addEventListener("keydown", e => {
      const keys = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: lang === "ar" ? 1 : -1, ArrowRight: lang === "ar" ? -1 : 1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      selectTab(tabs[(i + keys[e.key] + tabs.length) % tabs.length].dataset.tab, true);
    });
  });
  $$("a[data-tab]").forEach(a => a.addEventListener("click", () => selectTab(a.dataset.tab)));

  /* ================= Application form ================= */
  const form = $("#form"), svcSel = $("#svcSel"), subSel = $("#subSel"), err = $("#formErr");
  const receipt = $("#receipt"), doc = $(".form__doc");
  let lastReceipt = null;

  function fillSubs(keep) {
    const prev = subSel.value, svc = svcSel.value;
    if (!svc) { subSel.innerHTML = `<option value="">${tr("chooseSvc")}</option>`; subSel.disabled = true; return; }
    const list = SUBS[lang][svc];
    subSel.innerHTML = `<option value="">${tr("choose")}</option>` + list.map((s, i) => `<option value="${i}">${s}</option>`).join("");
    subSel.disabled = false;
    if (keep && prev !== "") subSel.value = prev;
  }
  svcSel.addEventListener("change", () => fillSubs(false));
  form.addEventListener("change", e => {
    if (e.target.name === "ctype") form.classList.toggle("is-org", e.target.value === "org");
    const f = e.target.closest(".fld, .ack");
    if (f) f.classList.remove("is-bad");
  });
  form.addEventListener("input", e => e.target.closest(".fld")?.classList.remove("is-bad"));

  const validPhone = v => /^(\+?966|0)?5\d{8}$/.test(v.replace(/[\s-]/g, ""));
  function check() {
    const els = form.elements;
    const rules = [
      [els.name, v => v.trim().length >= 3],
      [els.phone, validPhone],
      [els.city, v => !!v],
      [els.service, v => !!v],
      [els.sub, v => v !== ""]
    ];
    let first = null;
    rules.forEach(([el, ok]) => {
      const bad = !ok(el.value);
      el.closest(".fld").classList.toggle("is-bad", bad);
      if (bad && !first) first = el;
    });
    const ackBad = !els.ack.checked;
    els.ack.closest(".ack").classList.toggle("is-bad", ackBad);
    if (ackBad && !first) first = els.ack;
    return first;
  }

  function renderReceipt(r) {
    $("#rcRef").textContent = r.ref;
    const svcName = { maint: "s1", tours: "s2", labor: "s3", refund: "s4" }[r.svc];
    const vals = [
      new Date(r.time).toLocaleDateString(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { year: "numeric", month: "long", day: "numeric" }),
      r.name + (r.org ? ` — ${r.org}` : ""),
      tr(r.ctype),
      r.phone,
      r.cityIdx > 0 ? form.elements.city.options[r.cityIdx].textContent : "",
      tr(svcName),
      SUBS[lang][r.svc][r.sub]
    ];
    $("#rcList").innerHTML = RC[lang].map((k, i) => `<div><dt>${k}</dt><dd>${esc(vals[i])}</dd></div>`).join("");
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const bad = check();
    err.hidden = !bad;
    if (bad) { bad.focus(); return; }
    const els = form.elements;
    lastReceipt = {
      ref: `WH-${new Date().getFullYear()}-${String(Math.floor(10000 + Math.random() * 90000))}`,
      time: Date.now(), name: els.name.value.trim(), org: els.ctype.value === "org" ? els.orgname.value.trim() : "",
      ctype: els.ctype.value, phone: els.phone.value.trim(), cityIdx: els.city.selectedIndex, svc: els.service.value, sub: +els.sub.value
    };
    renderReceipt(lastReceipt);
    doc.hidden = true;
    receipt.hidden = false;
    receipt.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  form.addEventListener("reset", () => {
    setTimeout(() => { fillSubs(false); form.classList.remove("is-org"); $$(".is-bad", form).forEach(x => x.classList.remove("is-bad")); err.hidden = true; });
  });
  $("#printBtn").addEventListener("click", () => { try { print(); } catch (e) {} });
  // Printing is blocked inside embedded previews: hide the button there
  try { if (window.self !== window.top) $("#printBtn").style.display = "none"; } catch (e) { $("#printBtn").style.display = "none"; }
  $("#newBtn").addEventListener("click", () => {
    form.reset(); lastReceipt = null; receipt.hidden = true; doc.hidden = false;
    doc.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // "Request this service" buttons preselect the form
  $$("[data-apply]").forEach(a => a.addEventListener("click", () => {
    if (!receipt.hidden) $("#newBtn").click();
    svcSel.value = a.dataset.apply;
    fillSubs(false);
    svcSel.closest(".fld").classList.remove("is-bad");
  }));

  /* ================= Init ================= */
  $("#year").textContent = new Date().getFullYear();
  if (lang !== "ar") applyLang();
})();
