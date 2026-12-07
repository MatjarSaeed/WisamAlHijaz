(() => {
  "use strict";
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  document.documentElement.classList.add("js");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA_NUMBER = "966500000000"; // placeholder

  /* ---------------- Language ---------------- */
  const AR = {};
  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (!(k in AR)) AR[k] = el.innerHTML; });
  const AR_PH = {};
  $$("[data-i18n-ph]").forEach(el => { AR_PH[el.dataset.i18nPh] = el.placeholder; });

  let lang = lsGet("wh-lang") || "ar";
  const t = k => (lang === "en" ? window.I18N_EN[k] : AR[k]) ?? AR[k] ?? k;

  function applyLang() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach(el => {
      const k = el.dataset.i18nPh;
      el.placeholder = lang === "en" ? (window.I18N_EN[k] ?? AR_PH[k]) : AR_PH[k];
    });
    $("#langLabel").textContent = lang === "ar" ? "EN" : "عربي";
    document.title = lang === "ar" ? "وسام الحجاز | خدمات متكاملة بثقة حجازية" : "Wisam Al-Hijaz | Integrated services you can trust";
    renderHero(current, false);
  }
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    lsSet("wh-lang", lang);
    applyLang();
  });

  /* ---------------- Demo bar ---------------- */
  $("[data-close-demo]").addEventListener("click", () => $("#demoBar").classList.add("is-hidden"));

  /* ---------------- Header / menu ---------------- */
  const header = $("#header"), nav = $("#nav"), menuBtn = $("#menuBtn");
  const onScroll = () => {
    header.classList.toggle("is-solid", scrollY > 40);
    $(".mbar").classList.toggle("is-visible", scrollY > innerHeight * 0.5);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenu = open => {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
    header.style.backdropFilter = open ? "none" : "";
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------------- Hero switcher ---------------- */
  const HERO = [
    { key: "maint", color: "var(--c-maint)",
      ar: ["صيانة وتشغيل <span class=\"accent\">بلا انقطاع</span>", "فرق فنية مؤهلة لصيانة وتشغيل المنازل والمنشآت والمجمعات، بعقود دورية واستجابة سريعة."],
      en: ["Maintenance & operation <span class=\"accent\">without interruption</span>", "Qualified technical teams maintaining and running homes, facilities and compounds, with periodic contracts and fast response."] },
    { key: "tours", color: "var(--c-tours)",
      ar: ["اكتشف الحجاز <span class=\"accent\">بعيون أهلها</span>", "جولات سياحية منظّمة في المدينة المنورة وجدة التاريخية والطائف، مع مرشدين محترفين ونقل مريح."],
      en: ["Discover Hijaz <span class=\"accent\">through local eyes</span>", "Organized tours of Madinah, Historic Jeddah and Taif, with professional guides and comfortable transport."] },
    { key: "labor", color: "var(--c-labor)",
      ar: ["عمالة موثوقة <span class=\"accent\">لبيتك ومنشأتك</span>", "تأمين عمالة وعاملات مدرَّبين بعقود نظامية وضمان استبدال، وبإجراءات سريعة وواضحة."],
      en: ["Reliable workers <span class=\"accent\">for home & business</span>", "Trained male and female workers with official contracts and a replacement guarantee, through fast, clear procedures."] },
    { key: "refund", color: "var(--c-refund)",
      ar: ["حقوقك… <span class=\"accent\">تعود إليك</span>", "نتابع إجراءات الاسترداد نيابةً عنك بكل احترافية وشفافية، من تقديم الطلب حتى استلام المستحقات."],
      en: ["Your rights… <span class=\"accent\">returned to you</span>", "We handle refund procedures on your behalf, professionally and transparently, from filing to settlement."] }
  ];
  const hero = $("#hero"), swap = $("#heroSwap");
  const imgs = $$(".hero__bg img"), dockItems = $$(".dock__item");
  let current = 0;

  function renderHero(i, animate = true) {
    const d = HERO[i];
    const write = () => {
      $("#heroTitle").innerHTML = d[lang][0];
      $("#heroText").textContent = d[lang][1];
    };
    hero.style.setProperty("--hero-accent", d.color);
    hero.dataset.service = i;
    $("#heroCta").dataset.pick = d.key;
    write();
    if (animate && !reduceMotion) { swap.classList.remove("is-in"); void swap.offsetWidth; swap.classList.add("is-in"); }
  }

  function setService(i) {
    if (i === current) return;
    current = i;
    imgs.forEach((im, k) => im.classList.toggle("is-active", k === i));
    dockItems.forEach((b, k) => {
      b.classList.toggle("is-active", k === i);
      b.setAttribute("aria-selected", k === i);
      // restart progress animation
      const bar = $(".dock__bar span", b); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
    });
    renderHero(i);
  }

  dockItems.forEach((b, k) => {
    b.addEventListener("click", () => setService(k));
    if (!reduceMotion) b.addEventListener("mouseenter", () => matchMedia("(hover:hover)").matches && setService(k));
    $(".dock__bar span", b).addEventListener("animationend", () => {
      if (!reduceMotion && k === current) setService((current + 1) % HERO.length);
    });
  });
  hero.addEventListener("mouseenter", () => hero.classList.add("is-paused"));
  hero.addEventListener("mouseleave", () => hero.classList.remove("is-paused"));
  if (reduceMotion) hero.classList.add("is-paused");
  // pause rotation while hero is off-screen
  new IntersectionObserver(([e]) => hero.classList.toggle("is-paused", !e.isIntersecting || reduceMotion)).observe(hero);

  /* ---------------- Reveal + counters ---------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const siblings = el.parentElement ? $$(":scope > [data-reveal]", el.parentElement) : [];
      el.style.transitionDelay = `${Math.max(0, siblings.indexOf(el)) * 80}ms`;
      el.classList.add("is-visible");
      $$("[data-count]", el).forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$("[data-reveal]").forEach(el => io.observe(el));

  function countUp(el) {
    const end = +el.dataset.count;
    if (reduceMotion) { el.textContent = end.toLocaleString("en"); return; }
    const dur = 1600, t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased).toLocaleString("en");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- Request wizard ---------------- */
  const form = $("#wizard");
  const panes = $$(".wizard__pane", form), stepDots = $$(".wizard__steps li", form);
  const prevBtn = $("#wizPrev"), nextBtn = $("#wizNext"), submitBtn = $("#wizSubmit");
  let step = 1;

  const selectedService = () => form.elements.service.value;

  function showStep(n) {
    step = n;
    panes.forEach(p => p.classList.toggle("is-active", +p.dataset.step === n));
    stepDots.forEach((d, i) => { d.classList.toggle("is-active", i + 1 === n); d.classList.toggle("is-done", i + 1 < n); });
    prevBtn.hidden = n === 1;
    nextBtn.hidden = n === 3;
    submitBtn.hidden = n !== 3;
    if (n === 2) $$(".fields", form).forEach(f => f.classList.toggle("is-shown", f.dataset.for === selectedService()));
    $$(".wizard__error", form).forEach(e => e.classList.remove("is-shown"));
  }

  function validPhone(v) { return /^(\+?966|0)?5\d{8}$/.test(v.replace(/[\s-]/g, "")); }

  nextBtn.addEventListener("click", () => {
    if (step === 1 && !selectedService()) { $('[data-err="1"]').classList.add("is-shown"); return; }
    showStep(step + 1);
  });
  prevBtn.addEventListener("click", () => showStep(step - 1));
  $$('input[name="service"]', form).forEach(r => r.addEventListener("change", () => {
    $('[data-err="1"]').classList.remove("is-shown");
    setTimeout(() => step === 1 && showStep(2), 250);
  }));

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (step !== 3) return;
    const name = form.elements.name.value.trim(), phone = form.elements.phone.value.trim();
    form.elements.name.classList.toggle("is-invalid", !name);
    form.elements.phone.classList.toggle("is-invalid", !validPhone(phone));
    if (!name || !validPhone(phone)) { $('[data-err="3"]').classList.add("is-shown"); return; }

    const svcLabel = t({ maint: "s1", tours: "s2", labor: "s3", refund: "s4" }[selectedService()]);
    const msg = lang === "ar"
      ? `السلام عليكم، أنا ${name}، أرغب في طلب خدمة: ${svcLabel}. رقمي: ${phone}`
      : `Hello, I'm ${name}. I'd like to request: ${svcLabel}. My number: ${phone}`;
    $("#doneWa").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

    panes.forEach(p => p.classList.remove("is-active"));
    form.classList.add("is-done");
    $(".wizard__done", form).hidden = false;
  });

  $("#wizReset").addEventListener("click", () => {
    form.reset();
    form.classList.remove("is-done");
    $(".wizard__done", form).hidden = true;
    $$(".is-invalid", form).forEach(i => i.classList.remove("is-invalid"));
    showStep(1);
  });

  // Pre-select service from any "order" link
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-pick]");
    if (!a) return;
    const r = $(`input[name="service"][value="${a.dataset.pick}"]`, form);
    if (!r) return;
    if (form.classList.contains("is-done")) $("#wizReset").click();
    r.checked = true;
    if (a.dataset.package) $("#packageSel").value = a.dataset.package;
    showStep(2);
  });

  /* ---------------- Init ---------------- */
  $("#year").textContent = new Date().getFullYear();
  showStep(1);
  if (lang !== "ar") applyLang(); else renderHero(0, false);
})();
