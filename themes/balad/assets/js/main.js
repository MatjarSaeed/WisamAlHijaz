(() => {
  "use strict";
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 960px)");
  const canHover = matchMedia("(hover: hover)").matches;
  const WA = "966500000000"; // placeholder

  /* ================= Language ================= */
  const AR = {}, AR_PH = {};
  $$("[data-i18n]").forEach(el => { if (!(el.dataset.i18n in AR)) AR[el.dataset.i18n] = el.innerHTML; });
  $$("[data-i18n-ph]").forEach(el => { AR_PH[el.dataset.i18nPh] = el.placeholder; });
  let lang = lsGet("wh-lang") === "en" ? "en" : "ar";
  const tr = k => (lang === "en" ? window.I18N_EN[k] : AR[k]) ?? AR[k] ?? k;

  /* Dynamic strings */
  const D = {
    ar: {
      svc: { maint: "الصيانة والتشغيل", tours: "الجولات السياحية", labor: "تأمين العمالة والعاملات", refund: "خدمات الاسترداد" },
      want: v => `أبغى ${D.ar.svc[v]}`,
      heroReply: {
        maint: "تمام! فريقنا الفني يغطي الكهرباء والسباكة والتكييف، ونوفر عقود صيانة دورية للمنشآت.",
        tours: "حياك! عندنا جولات للمدينة المنورة وجدة التاريخية والطائف، أو نصمم لك جولة على مزاجك.",
        labor: "أبشر! نوفر عاملات منزليات وسائقين وعمالة مهنية بعقود نظامية وضمان استبدال.",
        refund: "ولا يهمك! نتابع إجراءات الاسترداد نيابةً عنك حتى تستلم مستحقاتك."
      },
      details: "التفاصيل", orderNow: "اطلب الآن",
      hello: "حياك الله! أنا مساعد وسام الحجاز. وش الخدمة اللي تحتاجها؟",
      q: {
        maint: ["وش نوع الصيانة؟", ["كهرباء", "سباكة", "تكييف", "نظافة وتشغيل", "عقد صيانة دوري"]],
        tours: ["أي جولة تفضّل؟", ["المدينة المنورة التاريخية", "جدة التاريخية والكورنيش", "الطائف: الهدا والشفا", "جولة مخصّصة"]],
        labor: ["وش نوع العمالة اللي تحتاجها؟", ["عاملة منزلية", "سائق خاص", "عمالة مهنية للمنشآت"]],
        refund: ["وش نوع الاسترداد؟", ["استرداد رسوم", "استرداد مستحقات", "أخرى"]]
      },
      pkg: { t1: 0, t2: 1, t3: 2, custom: 3 },
      city: "في أي مدينة؟", cities: ["جدة", "مكة المكرمة", "المدينة المنورة", "الطائف", "مدينة أخرى"],
      name: "ممتاز! وش اسمك الكريم؟", namePh: "اكتب اسمك هنا",
      phone: n => `تشرفنا يا ${n}. وش رقم جوالك؟`, phonePh: "05XXXXXXXX",
      phoneBad: "الرقم ما يبدو صحيح، اكتبه بهذا الشكل: 05XXXXXXXX",
      pref: "كيف تحب نتواصل معك؟", prefs: ["واتساب", "اتصال", "بريد إلكتروني"],
      sumTitle: "هذا ملخص طلبك:",
      sumKeys: ["الخدمة", "التفاصيل", "المدينة", "الاسم", "الجوال", "التواصل"],
      done: "تم استلام طلبك، وبيتواصل معك فريقنا قريباً. (نسخة عرض: الطلب ما انرسل فعلياً)",
      waCont: "أكمل عبر واتساب", again: "طلب جديد",
      waMsg: s => `السلام عليكم، أنا ${s.name}. أرغب في طلب: ${s.svcLabel} (${s.detail}) في ${s.city}. رقمي: ${s.phone}`,
      wait: "اختر من الخيارات بالأعلى",
      voices: [
        ["تعاملت معهم في عقد صيانة للعمارة، التزام بالمواعيد وشغل نظيف. أنصح فيهم بقوة.", "أبو فيصل", "جدة · الصيانة والتشغيل"],
        ["جولة جدة التاريخية كانت تجربة رائعة للعائلة، المرشد ممتاز والتنظيم مريح.", "أم عبدالله", "مكة · الجولات السياحية"],
        ["إجراءات تأمين العاملة كانت سريعة وواضحة، والمتابعة بعد الاستلام ممتازة.", "أبو سلطان", "المدينة · تأمين العمالة"]
      ]
    },
    en: {
      svc: { maint: "Maintenance & Operation", tours: "Tourist Tours", labor: "Workforce Supply", refund: "Refund Services" },
      want: v => `I need ${D.en.svc[v]}`,
      heroReply: {
        maint: "Great! Our technical team covers electrical, plumbing and A/C, plus periodic maintenance contracts for facilities.",
        tours: "Welcome! We run tours of Madinah, Historic Jeddah and Taif, or we can design one just for you.",
        labor: "Sure! We provide domestic workers, drivers and skilled labor with official contracts and a replacement guarantee.",
        refund: "No worries! We handle refund procedures on your behalf until you receive what you're owed."
      },
      details: "Details", orderNow: "Order now",
      hello: "Welcome! I'm the Wisam Al-Hijaz assistant. Which service do you need?",
      q: {
        maint: ["What kind of maintenance?", ["Electrical", "Plumbing", "Air conditioning", "Cleaning & operation", "Periodic contract"]],
        tours: ["Which tour would you like?", ["Historic Madinah", "Historic Jeddah & Corniche", "Taif: Al-Hada & Al-Shafa", "Custom tour"]],
        labor: ["What kind of worker do you need?", ["Domestic worker", "Private driver", "Skilled labor for businesses"]],
        refund: ["What type of refund?", ["Fee refund", "Dues recovery", "Other"]]
      },
      pkg: { t1: 0, t2: 1, t3: 2, custom: 3 },
      city: "Which city?", cities: ["Jeddah", "Makkah", "Madinah", "Taif", "Another city"],
      name: "Great! May I have your name?", namePh: "Type your name",
      phone: n => `Nice to meet you, ${n}. What's your mobile number?`, phonePh: "05XXXXXXXX",
      phoneBad: "That number doesn't look right. Please use this format: 05XXXXXXXX",
      pref: "How should we contact you?", prefs: ["WhatsApp", "Call", "Email"],
      sumTitle: "Here's your request:",
      sumKeys: ["Service", "Details", "City", "Name", "Mobile", "Contact"],
      done: "Your request has been received and our team will contact you shortly. (Preview: not actually sent)",
      waCont: "Continue on WhatsApp", again: "New request",
      waMsg: s => `Hello, I'm ${s.name}. I'd like to request: ${s.svcLabel} (${s.detail}) in ${s.city}. My number: ${s.phone}`,
      wait: "Pick from the options above",
      voices: [
        ["We signed a maintenance contract for our building. Punctual and clean work. Highly recommended.", "Abu Faisal", "Jeddah · Maintenance"],
        ["The Historic Jeddah tour was a wonderful family experience. Excellent guide and smooth organization.", "Umm Abdullah", "Makkah · Tours"],
        ["Getting a domestic worker was quick and clear, and the follow-up afterwards was excellent.", "Abu Sultan", "Madinah · Workforce"]
      ]
    }
  };
  const L = () => D[lang];
  const SVCS = ["maint", "tours", "labor", "refund"];
  const COLOR = { maint: "var(--c-maint)", tours: "var(--c-tours)", labor: "var(--c-labor)", refund: "var(--c-refund)" };
  const ICON = { maint: "i-wrench", tours: "i-compass", labor: "i-users", refund: "i-refund" };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { el.innerHTML = tr(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach(el => { el.placeholder = lang === "en" ? (window.I18N_EN[el.dataset.i18nPh] ?? AR_PH[el.dataset.i18nPh]) : AR_PH[el.dataset.i18nPh]; });
    $("#langLabel").textContent = lang === "ar" ? "EN" : "ع";
    document.title = lang === "ar" ? "وسام الحجاز | كل خدماتك في اتجاه واحد" : "Wisam Al-Hijaz | All your services in one direction";
    showVoice(vi, false);
  }
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    lsSet("wh-lang", lang);
    applyLang();
    $("#heroThread").innerHTML = "";
    $$("#heroChips .reply").forEach(b => b.classList.remove("is-on"));
    chat.start();
  });

  /* ================= Header ================= */
  const hdr = $("#hdr"), menu = $("#menu"), burger = $("#burger"), mbar = $("#mbar");
  const onScroll = () => {
    hdr.classList.toggle("is-solid", scrollY > 10);
    mbar.classList.toggle("is-on", scrollY > innerHeight * .6);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const setMenu = open => {
    menu.classList.toggle("is-open", open);
    hdr.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  /* ================= Compass ================= */
  const ticks = $("#ticks");
  let tk = "";
  for (let i = 0; i < 72; i++) {
    const big = i % 18 === 0, a = (i * 5 - 90) * Math.PI / 180, r1 = 192, r2 = big ? 172 : (i % 2 ? 184 : 178);
    tk += `<line class="${big ? "big" : ""}" x1="${200 + r1 * Math.cos(a)}" y1="${200 + r1 * Math.sin(a)}" x2="${200 + r2 * Math.cos(a)}" y2="${200 + r2 * Math.sin(a)}"/>`;
  }
  ticks.innerHTML = tk;

  const needle = $("#needle");
  const ANG = { maint: 0, tours: 90, labor: 180, refund: 270 };
  let needleDeg = 0, autoTimer = null, autoIdx = 0, userTouched = false;

  function point(svc) {
    let target = ANG[svc];
    let delta = ((target - needleDeg) % 360 + 540) % 360 - 180; // shortest way
    needleDeg += delta;
    needle.style.transform = `rotate(${needleDeg}deg)`;
    $("#compass").style.setProperty("--needle", COLOR[svc]);
    needle.style.setProperty("--needle", COLOR[svc]);
    $$(".cp-pt").forEach(p => p.classList.toggle("is-on", p.dataset.svc === svc));
  }

  function startAuto() {
    if (reduce || userTouched) return;
    autoTimer = setInterval(() => { autoIdx = (autoIdx + 1) % 4; point(SVCS[autoIdx]); }, 3200);
  }
  const stopAuto = () => { userTouched = true; clearInterval(autoTimer); };

  /* Hero chat */
  const thread = $("#heroThread");
  let heroBusy = 0;
  function heroPick(svc) {
    stopAuto();
    point(svc);
    $$("#heroChips .reply").forEach(b => b.classList.toggle("is-on", b.dataset.svc === svc));
    const run = ++heroBusy;
    thread.innerHTML = `<div class="bubble bubble--me"><p>${esc(L().want(svc))}</p></div>` + botTyping();
    later(() => {
      if (run !== heroBusy) return;
      thread.innerHTML = `<div class="bubble bubble--me"><p>${esc(L().want(svc))}</p></div>` +
        botBubble(esc(L().heroReply[svc])) +
        `<div class="acts"><a href="#services" class="btn-line" data-goto="${svc}">${L().details}</a>
         <a href="#request" class="btn btn--ink btn--sm" data-order="${svc}">${L().orderNow}<svg class="ic flip"><use href="#i-arrow"/></svg></a></div>`;
    }, 750);
  }
  $$("#heroChips .reply, .cp-pt").forEach(b => b.addEventListener("click", () => heroPick(b.dataset.svc)));

  function botBubble(html) {
    return `<div class="bubble"><span class="bubble__av"><svg><use href="#i-logo"/></svg></span><div class="bubble__box">${html}</div></div>`;
  }
  function botTyping() {
    return `<div class="bubble is-typing"><span class="bubble__av"><svg><use href="#i-logo"/></svg></span><span class="typing"><i></i><i></i><i></i></span></div>`;
  }
  const later = (fn, ms) => setTimeout(fn, reduce ? 0 : ms);

  /* ================= Big index ================= */
  const items = $$(".idx"), view = $("#indexView");
  function openIdx(i, scroll) {
    items.forEach((li, k) => {
      li.classList.toggle("is-active", k === i);
      $(".idx__row", li).setAttribute("aria-expanded", k === i);
    });
    const li = items[i];
    view.style.setProperty("--c", getComputedStyle(li).getPropertyValue("--c"));
    view.innerHTML = `<div style="--c:${li.style.getPropertyValue("--c")}">${$(".idx__detail", li).innerHTML}</div>`;
    if (scroll && !desktop.matches) li.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  items.forEach((li, i) => {
    const row = $(".idx__row", li);
    row.addEventListener("click", () => {
      if (!desktop.matches && li.classList.contains("is-active")) { li.classList.remove("is-active"); row.setAttribute("aria-expanded", false); return; }
      openIdx(i, true);
    });
    if (canHover) row.addEventListener("mouseenter", () => desktop.matches && openIdx(i));
  });

  /* ================= Rawasheen ================= */
  const panels = $$(".rw__p");
  function openRw(i) {
    panels.forEach((p, k) => {
      p.classList.toggle("is-open", k === i);
      $(".rw__tab", p).setAttribute("aria-expanded", k === i);
    });
  }
  panels.forEach((p, i) => {
    $(".rw__tab", p).addEventListener("click", () => openRw(i));
    if (canHover) p.addEventListener("mouseenter", () => matchMedia("(min-width: 768px)").matches && openRw(i));
  });

  /* ================= Ribbon (seamless loop) ================= */
  const rib = $("#ribbon");
  if (!reduce) rib.innerHTML += rib.innerHTML.replace(/data-i18n="[^"]*"/g, m => m); // duplicate keeps i18n keys

  /* ================= Voices ================= */
  let vi = 0, vTimer;
  const vq = $("#vq"), vwho = $("#vwho"), dots = $("#vDots");
  dots.innerHTML = D.ar.voices.map((_, i) => `<button type="button" aria-label="${i + 1}"></button>`).join("");
  function showVoice(i, anim = true) {
    vi = (i + 3) % 3;
    const [q, n, c] = L().voices[vi];
    vq.textContent = `«${q}»`;
    vwho.innerHTML = `<b>${esc(n)}</b> · ${esc(c)}`;
    if (anim && !reduce) [vq, vwho].forEach(el => { el.classList.remove("is-in"); void el.offsetWidth; el.classList.add("is-in"); });
    $$("button", dots).forEach((d, k) => d.classList.toggle("is-on", k === vi));
  }
  const vAuto = () => { clearInterval(vTimer); if (!reduce) vTimer = setInterval(() => showVoice(vi + 1), 7000); };
  $("#vPrev").addEventListener("click", () => { showVoice(vi - 1); vAuto(); });
  $("#vNext").addEventListener("click", () => { showVoice(vi + 1); vAuto(); });
  $$("button", dots).forEach((d, k) => d.addEventListener("click", () => { showVoice(k); vAuto(); }));

  /* ================= Request chat ================= */
  const chat = (() => {
    const log = $("#chatLog"), chips = $("#chatChips"), form = $("#chatForm"), input = $("#chatInput"), send = $("#chatSend"), box = $("#chat");
    let st = {}, onText = null, session = 0;

    const scrollDown = () => { log.scrollTop = log.scrollHeight; };
    function addMe(text) { log.insertAdjacentHTML("beforeend", `<div class="bubble bubble--me"><p>${esc(text)}</p></div>`); scrollDown(); }
    function bot(html, then) {
      const s = session;
      log.insertAdjacentHTML("beforeend", botTyping());
      scrollDown();
      later(() => {
        if (s !== session) return;
        $(".is-typing", log)?.remove();
        log.insertAdjacentHTML("beforeend", botBubble(html));
        scrollDown();
        then && then();
      }, 650);
    }
    function lockInput() {
      onText = null; input.disabled = true; send.disabled = true; input.value = "";
      input.placeholder = L().wait; input.type = "text"; box.classList.remove("is-attn");
    }
    function ask(options, cb) {
      lockInput();
      chips.innerHTML = options.map((o, i) => {
        const c = o.c ? ` style="--c:${o.c}"` : "";
        const ic = o.ic ? `<svg class="ic"><use href="#${o.ic}"/></svg>` : "";
        return `<button type="button" class="reply" data-i="${i}"${c}>${ic}<span>${esc(o.label)}</span></button>`;
      }).join("");
      $$("button", chips).forEach(b => b.addEventListener("click", () => {
        const o = options[+b.dataset.i];
        chips.innerHTML = "";
        addMe(o.label);
        cb(o);
      }));
      scrollDown();
    }
    function askText(ph, type, cb) {
      chips.innerHTML = "";
      input.disabled = false; send.disabled = false; input.placeholder = ph; input.type = type;
      input.inputMode = type === "tel" ? "tel" : "text";
      input.autocomplete = type === "tel" ? "tel" : "name";
      box.classList.add("is-attn");
      onText = cb;
      if (box.getBoundingClientRect().top < innerHeight && box.getBoundingClientRect().bottom > 0) input.focus({ preventScroll: true });
    }
    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v || !onText) return;
      const cb = onText;
      lockInput();
      addMe(v);
      cb(v);
    });

    const validPhone = v => /^(\+?966|0)?5\d{8}$/.test(v.replace(/[\s-]/g, ""));

    function chooseService(svc, pkg) {
      st.svc = svc; st.svcLabel = L().svc[svc];
      const [q, opts] = L().q[svc];
      if (svc === "tours" && pkg in L().pkg) { st.detail = opts[L().pkg[pkg]]; addMe(st.detail); return askCity(); }
      bot(esc(q), () => ask(opts.map(label => ({ label, c: COLOR[svc] })), o => { st.detail = o.label; askCity(); }));
    }
    function askCity() { bot(esc(L().city), () => ask(L().cities.map(label => ({ label })), o => { st.city = o.label; askName(); })); }
    function askName() { bot(esc(L().name), () => askText(L().namePh, "text", v => { st.name = v; askPhone(); })); }
    function askPhone(bad) {
      bot(esc(bad ? L().phoneBad : L().phone(st.name)), () => askText(L().phonePh, "tel", v => {
        if (!validPhone(v)) return askPhone(true);
        st.phone = v; askPref();
      }));
    }
    function askPref() { bot(esc(L().pref), () => ask(L().prefs.map(label => ({ label })), o => { st.pref = o.label; finish(); })); }
    function finish() {
      const k = L().sumKeys, vals = [st.svcLabel, st.detail, st.city, st.name, st.phone, st.pref];
      const sum = `${esc(L().sumTitle)}<dl class="sum">${k.map((key, i) => `<div><dt>${esc(key)}</dt><dd>${esc(vals[i])}</dd></div>`).join("")}</dl>`;
      bot(sum, () => bot(esc(L().done), () => {
        lockInput();
        const href = `https://wa.me/${WA}?text=${encodeURIComponent(L().waMsg(st))}`;
        chips.innerHTML = `<a class="reply reply--wa" href="${href}" target="_blank" rel="noopener"><svg class="ic ic--wa"><use href="#i-wa"/></svg><span>${esc(L().waCont)}</span></a>
          <button type="button" class="reply" id="chatAgain"><svg class="ic"><use href="#i-redo"/></svg><span>${esc(L().again)}</span></button>`;
        $("#chatAgain").addEventListener("click", () => start());
        scrollDown();
      }));
    }

    function start(pre, pkg) {
      session++; st = {};
      log.innerHTML = ""; chips.innerHTML = ""; lockInput();
      bot(esc(L().hello), () => {
        if (pre) { addMe(L().svc[pre]); chooseService(pre, pkg); return; }
        ask(SVCS.map(s => ({ label: L().svc[s], c: COLOR[s], ic: ICON[s], svc: s })), o => chooseService(o.svc));
      });
    }
    $("#chatReset").addEventListener("click", () => start());
    return { start };
  })();

  /* ================= Cross links ================= */
  document.addEventListener("click", e => {
    const ord = e.target.closest("[data-order]");
    if (ord) { chat.start(ord.dataset.order, ord.dataset.pkg); return; }
    const go = e.target.closest("[data-goto]");
    if (go) openIdx(SVCS.indexOf(go.dataset.goto));
  });

  /* ================= Init ================= */
  $("#year").textContent = new Date().getFullYear();
  if (lang !== "ar") applyLang(); else showVoice(0, false);
  openIdx(0);
  point("maint");
  startAuto();
  vAuto();
  chat.start();
})();
