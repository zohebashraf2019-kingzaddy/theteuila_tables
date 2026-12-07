/* The Teuila Tables — interactions (no dependencies) */
(function () {
  "use strict";
  const C = window.TEUILA || {};
  const B = C.business || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3200);
  }

  /* ---------- media helper ---------- */
  const isVideo = (p) => p.includes("/video/");
  function media(src, alt, opts = {}) {
    if (isVideo(src)) {
      return `<video data-src="${src}.mp4" poster="${src}.jpg" muted loop playsinline preload="none" aria-label="${esc(alt)}"></video>`;
    }
    return `<picture><source srcset="${src}.webp" type="image/webp" /><img src="${src}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async" ${opts.attrs || ""}/></picture>`;
  }
  // play videos only while visible
  const vidIO = "IntersectionObserver" in window ? new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}); }
      else v.pause();
    });
  }, { rootMargin: "120px" }) : null;
  const watchVideos = (root) => $$("video[data-src]", root).forEach((v) => vidIO ? vidIO.observe(v) : (v.src = v.dataset.src));

  /* ---------- basics ---------- */
  document.documentElement.classList.remove("no-js");
  if (C.demoMode) $("#demoRibbon").hidden = false;
  $("#year").textContent = new Date().getFullYear();
  requestAnimationFrame(() => document.body.classList.add("is-loaded"));

  /* ---------- nav ---------- */
  const nav = $("#nav"), toggle = $("#navToggle");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) setMenu(false); });
  // current-section highlight
  const sectIds = ["home", "about", "services", "menu", "gallery", "reviews", "policies", "book", "contact"];
  const navMap = {}; $$("#navLinks a").forEach((a) => (navMap[a.getAttribute("href").slice(1)] = a));
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { Object.values(navMap).forEach((a) => a.classList.remove("is-current")); navMap[e.target.id]?.classList.add("is-current"); }
    }), { rootMargin: "-45% 0px -50% 0px" });
    sectIds.forEach((id) => { const el = document.getElementById(id); el && so.observe(el); });
  }

  /* ---------- reveal ---------- */
  const revealIO = "IntersectionObserver" in window ? new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); revealIO.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  const watchReveal = (root = document) => $$(".reveal:not(.is-visible)", root).forEach((el, i) => {
    el.style.transitionDelay = (el.parentElement && el.parentElement.children.length > 3 ? (i % 4) * 80 : 0) + "ms";
    revealIO ? revealIO.observe(el) : el.classList.add("is-visible");
  });

  /* ---------- parallax ---------- */
  const px = $$(".parallax");
  if (!reduce && px.length) {
    let ticking = false;
    const run = () => { const y = window.scrollY; px.forEach((el) => (el.style.transform = `translate3d(0,${y * parseFloat(el.dataset.speed || 0)}px,0)`)); ticking = false; };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(run); ticking = true; } }, { passive: true });
  }

  /* ---------- floating petals ---------- */
  if (!reduce) {
    const host = $(".hero__petals");
    const shapes = [
      '<svg viewBox="0 0 20 20"><path d="M10 1c4 4 6 8 0 18C4 9 6 5 10 1z" fill="#e8b7bb"/></svg>',
      '<svg viewBox="0 0 20 20"><path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z" fill="#c9a96e"/></svg>',
      '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="5" fill="#f3d5d6"/></svg>',
    ];
    const n = window.innerWidth < 700 ? 9 : 16;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span"); p.className = "petal";
      const s = 8 + Math.random() * 14;
      p.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${14 + Math.random() * 16}s;animation-delay:${-Math.random() * 20}s;--drift:${(Math.random() * 160 - 80).toFixed(0)}px;opacity:${0.35 + Math.random() * 0.45}`;
      p.innerHTML = shapes[i % shapes.length]; host.appendChild(p);
    }
  }

  /* ---------- founder ---------- */
  const F = C.founder || {};
  if (F.name) $("#founderName").textContent = F.name;
  $("#founderTitle").textContent = F.title || "";
  $("#founderBio").innerHTML = (F.bio || []).map((p) => `<p>${esc(p)}</p>`).join("");
  if (F.photo) $("#founderPhoto").innerHTML = `<img src="${esc(F.photo)}" alt="${esc(F.name)}" loading="lazy" />`;

  /* ---------- wishlist ---------- */
  let wish = store.get("tt_wishlist", []);
  const tray = $("#tray");
  function renderTray() {
    store.set("tt_wishlist", wish);
    tray.hidden = wish.length === 0;
    $("#trayCount").textContent = wish.length;
    $("#trayList").innerHTML = wish.map((w, i) => `<li><span>${esc(w.name)}${w.qty ? ` <small>× ${w.qty} ${esc(w.unit || "")}</small>` : ""}</span><button type="button" data-rm="${i}" aria-label="Remove ${esc(w.name)}">×</button></li>`).join("");
    $$(".add").forEach((b) => { const on = wish.some((w) => w.name === b.dataset.name); b.classList.toggle("is-added", on); b.textContent = on ? "Added ✓" : "Add to inquiry"; });
  }
  $("#trayToggle").addEventListener("click", () => { const o = !tray.classList.contains("is-open"); tray.classList.toggle("is-open", o); $("#trayToggle").setAttribute("aria-expanded", String(o)); });
  $("#trayList").addEventListener("click", (e) => { const b = e.target.closest("[data-rm]"); if (b) { wish.splice(+b.dataset.rm, 1); renderTray(); } });
  $("#trayBook").addEventListener("click", () => { tray.classList.remove("is-open"); syncWishToServices(); });

  /* ---------- menu ---------- */
  const catToService = { candied: "Candied fruit", mini: "Mini desserts", "dessert-tables": "Dessert table", brunch: "Brunch table", bouquets: "Bouquet", custom: "Custom package" };
  const menuGrid = $("#menuGrid");
  function renderMenu(filter = "all") {
    const items = (C.menu || []).filter((m) => filter === "all" || m.cat === filter);
    menuGrid.innerHTML = items.map((m, i) => `
      <article class="item" style="animation-delay:${Math.min(i, 8) * 50}ms">
        <div class="item__img">${media(m.img, m.name)}${m.tag ? `<span class="item__tag">${esc(m.tag)}</span>` : ""}</div>
        <div class="item__body">
          <h3>${esc(m.name)}</h3>
          <p>${esc(m.desc)}</p>
          <span class="item__price">Request Pricing</span>
          <div class="item__row">
            ${m.qty ? `<div class="qty" data-for="${esc(m.name)}"><button type="button" data-d="-1" aria-label="Fewer">−</button><input type="number" min="1" max="99" value="1" aria-label="Quantity of ${esc(m.name)}" /><button type="button" data-d="1" aria-label="More">+</button></div><span class="qty__unit">${esc(m.unit || "")}</span>` : ""}
            <button type="button" class="add" data-name="${esc(m.name)}" data-cat="${m.cat}" data-unit="${esc(m.unit || "")}">Add to inquiry</button>
          </div>
        </div>
      </article>`).join("");
    watchVideos(menuGrid); renderTray();
  }
  menuGrid.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]");
    if (d) { const inp = d.parentElement.querySelector("input"); inp.value = Math.max(1, Math.min(99, (+inp.value || 1) + +d.dataset.d)); return; }
    const add = e.target.closest(".add");
    if (add) {
      const name = add.dataset.name, idx = wish.findIndex((w) => w.name === name);
      if (idx > -1) { wish.splice(idx, 1); toast(`Removed ${name}`); }
      else {
        const q = add.closest(".item").querySelector(".qty input");
        wish.push({ name, cat: add.dataset.cat, qty: q ? Math.max(1, Math.min(99, +q.value || 1)) : null, unit: add.dataset.unit });
        toast(`Added ${name} to your inquiry ✦`);
      }
      renderTray();
    }
  });
  function bindFilters(wrap, fn) {
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", wrap).forEach((c) => { c.classList.toggle("is-active", c === b); c.setAttribute("aria-selected", String(c === b)); });
      fn(b.dataset.filter);
    });
  }
  bindFilters($("#menuFilters"), renderMenu);
  renderMenu();

  /* ---------- packages ---------- */
  $("#packagesGrid").innerHTML = (C.packages || []).map((p) => `
    <article class="pkg ${p.featured ? "pkg--featured" : ""} reveal">
      ${p.featured ? '<span class="pkg__flag">Most Loved</span>' : ""}
      <span class="pkg__tagline">${esc(p.tagline)}</span>
      <h3>${esc(p.name)}</h3>
      <span class="pkg__guests">${esc(p.guests)}</span>
      <ul>${p.includes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="pkg__price">${p.price ? esc(p.price) : "Request a Custom Quote"}</div>
      <a href="#book" class="btn ${p.featured ? "btn--berry" : "btn--outline"} btn--block" data-package="${esc(p.name)}">Request a Custom Quote</a>
    </article>`).join("");

  /* ---------- gallery + lightbox ---------- */
  const G = C.gallery || [];
  let galleryView = G;
  const gGrid = $("#galleryGrid");
  function renderGallery(filter = "all") {
    galleryView = G.filter((g) => filter === "all" || g.tags.includes(filter));
    gGrid.innerHTML = galleryView.map((g, i) => `<button type="button" class="tile" data-i="${i}" aria-label="Open: ${esc(g.alt)}" style="animation-delay:${Math.min(i, 10) * 40}ms">${media(g.src, g.alt)}${g.type === "video" ? '<span class="tile__play">▶</span>' : ""}</button>`).join("");
    $("#galleryEmpty").hidden = galleryView.length > 0;
    watchVideos(gGrid);
  }
  bindFilters($("#galleryFilters"), renderGallery);
  renderGallery();

  const lb = $("#lightbox"); let lbI = 0, lastFocus = null;
  function lbShow(i) {
    lbI = (i + galleryView.length) % galleryView.length; const g = galleryView[lbI];
    $("#lbStage").innerHTML = g.type === "video"
      ? `<video src="${g.src}.mp4" poster="${g.src}.jpg" autoplay muted loop playsinline controls aria-label="${esc(g.alt)}"></video>`
      : `<picture><source srcset="${g.src}.webp" type="image/webp" /><img src="${g.src}.jpg" alt="${esc(g.alt)}" /></picture>`;
    $("#lbCaption").textContent = g.alt;
  }
  function lbOpen(i) { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; lbShow(i); $("#lbClose").focus(); }
  function lbClose() { lb.hidden = true; $("#lbStage").innerHTML = ""; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
  gGrid.addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) lbOpen(+t.dataset.i); });
  $("#lbClose").addEventListener("click", lbClose);
  $("#lbPrev").addEventListener("click", () => lbShow(lbI - 1));
  $("#lbNext").addEventListener("click", () => lbShow(lbI + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose(); else if (e.key === "ArrowLeft") lbShow(lbI - 1); else if (e.key === "ArrowRight") lbShow(lbI + 1);
    else if (e.key === "Tab") { const f = $$("button", lb); const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1)); tx = null; });
  $("#lbShare").addEventListener("click", async () => {
    const g = galleryView[lbI]; const url = new URL((g.type === "video" ? g.src + ".mp4" : g.src + ".jpg"), location.href).href;
    const data = { title: "The Teuila Tables", text: `${g.alt} — by @theteuila_tables`, url };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(url); toast("Link copied ✦"); } } catch (e) {}
  });

  /* ---------- reviews ---------- */
  const R = (C.reviews || []).filter((r) => r && r.name && r.text);
  const car = $("#reviewsCarousel");
  if (!R.length) {
    car.innerHTML = `<div class="reviews__empty reveal"><span class="script">Your story here</span><p>We're collecting kind words from our clients. Celebrated with us? We'd love to hear how your table turned out — your review may be featured here.</p></div>`;
  } else {
    let ri = 0, timer;
    const stars = (n) => "★".repeat(Math.max(0, Math.min(5, n))) + "☆".repeat(5 - Math.max(0, Math.min(5, n)));
    const show = () => {
      const r = R[ri];
      car.innerHTML = `<figure class="review" aria-live="polite">${r.photo ? `<img class="review__photo" src="${esc(r.photo)}" alt="" loading="lazy" />` : ""}<div class="review__stars" aria-label="${r.rating} out of 5 stars">${stars(r.rating || 5)}</div><blockquote>“${esc(r.text)}”</blockquote><figcaption><cite>${esc(r.name)}</cite><small>${esc(r.event || "")}</small></figcaption></figure>
      ${R.length > 1 ? `<div class="carousel__nav"><button type="button" data-r="-1" aria-label="Previous review">‹</button><div class="carousel__dots">${R.map((_, i) => `<i class="${i === ri ? "on" : ""}"></i>`).join("")}</div><button type="button" data-r="1" aria-label="Next review">›</button></div>` : ""}`;
    };
    const go = (d) => { ri = (ri + d + R.length) % R.length; show(); };
    car.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (b) { go(+b.dataset.r); clearInterval(timer); } });
    show(); if (R.length > 1 && !reduce) timer = setInterval(() => go(1), 7000);
  }
  if (B.googleReviewUrl) { const g = $("#googleReviewBtn"); g.href = B.googleReviewUrl; g.hidden = false; }

  /* ---------- policies ---------- */
  $("#policyList").innerHTML = (C.policies || []).map((p, i) => `
    <div class="acc"><button type="button" aria-expanded="false" aria-controls="pol${i}" id="polb${i}">${esc(p.q)}</button>
    <div class="acc__panel" id="pol${i}" role="region" aria-labelledby="polb${i}"><div><p>${esc(p.a)}</p></div></div></div>`).join("");
  $("#policyList").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const acc = b.parentElement, open = !acc.classList.contains("is-open");
    acc.classList.toggle("is-open", open); b.setAttribute("aria-expanded", String(open));
  });

  /* ---------- instagram grid ---------- */
  const igPics = ["pink-strawberries-bouquet", "pink-candied-fruit-bowl", "strawberry-mini-cheesecakes", "mini-dessert-table-gold", "valentine-candied-heart-tray", "assorted-mini-cheesecakes"];
  $("#instaGrid").innerHTML = igPics.map((p) => `<a href="${esc(B.instagram)}" target="_blank" rel="noopener" aria-label="View on Instagram">${media("assets/img/" + p, "Teuila Tables creation on Instagram")}</a>`).join("");

  /* ---------- contact list ---------- */
  const cl = [];
  cl.push(`<li><span class="ic">◎</span><div><b>Instagram</b><a href="${esc(B.instagramDM)}" target="_blank" rel="noopener">Message ${esc(B.instagramHandle)}</a></div></li>`);
  cl.push(`<li><span class="ic">✉</span><div><b>Email</b>${B.email ? `<a href="mailto:${esc(B.email)}">${esc(B.email)}</a>` : "<span>Email coming soon — use the form or Instagram</span>"}</div></li>`);
  cl.push(`<li><span class="ic">☏</span><div><b>Phone</b>${B.phone ? `<a href="tel:${esc(B.phone.replace(/[^\d+]/g, ""))}">${esc(B.phone)}</a>` : "<span>Phone coming soon</span>"}</div></li>`);
  cl.push(`<li><span class="ic">⌖</span><div><b>Service Area</b><span>${esc(B.serviceArea || "Serving Nevada")} · delivery &amp; setup available</span></div></li>`);
  (B.hours || []).forEach((h) => cl.push(`<li><span class="ic">◷</span><div><b>${esc(h[0])}</b><span>${esc(h[1])}</span></div></li>`));
  $("#contactList").innerHTML = cl.join("");
  $$('[data-topic]').forEach((a) => a.addEventListener("click", () => { $("#contactTopic").value = a.dataset.topic; }));

  /* ================= BOOKING WIZARD ================= */
  const form = $("#wizard"), steps = $$(".step", form), prog = $$(".wizard__progress li", form);
  const prevBtn = $("#prevBtn"), nextBtn = $("#nextBtn"), submitBtn = $("#submitBtn");
  let cur = 1; const total = steps.length;
  const dateInp = form.elements.eventDate;
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInp.min = today.toISOString().slice(0, 10);

  function goStep(n, focus = true) {
    cur = n;
    steps.forEach((s) => s.classList.toggle("is-active", +s.dataset.step === n));
    prog.forEach((p, i) => { p.classList.toggle("is-active", i + 1 === n); p.classList.toggle("is-done", i + 1 < n); });
    prevBtn.hidden = n === 1; nextBtn.hidden = n === total; submitBtn.hidden = n !== total;
    $("#stepLabel").textContent = `Step ${n} of ${total}`;
    if (n === total) buildSummary();
    if (focus) { form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); const l = steps[n - 1].querySelector("legend"); l && l.setAttribute("tabindex", "-1"); l && l.focus({ preventScroll: true }); }
  }
  function setErr(el, msg) {
    if (!el) return;
    el.classList.toggle("is-invalid", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function validate(n) {
    let ok = true; const f = form.elements;
    if (n === 1) {
      const any = $$('input[name="services"]:checked', form).length > 0;
      $('[data-err="services"]').textContent = any ? "" : "Please choose at least one service.";
      ok = any;
    }
    if (n === 2) {
      ["eventType", "eventDate", "guests"].forEach((k) => { const v = f[k].value.trim(); const bad = !v || (k === "guests" && (+v < 1 || +v > 2000)) || (k === "eventDate" && v < dateInp.min); setErr(f[k], bad); if (bad) ok = false; });
    }
    if (n === 4) {
      const name = f.name.value.trim(), email = f.email.value.trim(), phone = f.phone.value.replace(/\D/g, "");
      setErr(f.name, name.length < 2); setErr(f.email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)); setErr(f.phone, phone.length < 10);
      ok = name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && phone.length >= 10;
      $('[data-err="agree"]').textContent = f.agree.checked ? "" : "Please acknowledge the booking terms to continue.";
      if (!f.agree.checked) ok = false;
    }
    if (!ok) { const first = $(".is-invalid", steps[n - 1]); first && first.focus(); toast("Please complete the highlighted fields"); }
    return ok;
  }
  form.addEventListener("input", (e) => { if (e.target.classList.contains("is-invalid")) setErr(e.target, false); });
  form.addEventListener("change", (e) => {
    if (e.target.name === "services") $('[data-err="services"]').textContent = "";
    if (e.target.name === "agree") $('[data-err="agree"]').textContent = "";
    if (e.target.name === "setting") $("#outdoorHint").hidden = e.target.value !== "Outdoor";
  });
  nextBtn.addEventListener("click", () => { if (validate(cur)) goStep(cur + 1); });
  prevBtn.addEventListener("click", () => goStep(cur - 1));
  form.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.tagName === "INPUT" && cur < total) { e.preventDefault(); nextBtn.click(); } });

  // swatches
  $("#swatches").addEventListener("click", (e) => {
    const b = e.target.closest(".sw"); if (!b) return;
    const on = b.getAttribute("aria-pressed") === "true";
    if (!on && $$('.sw[aria-pressed="true"]').length >= 4) { toast("Pick up to 4 colors — add more below"); return; }
    b.setAttribute("aria-pressed", String(!on));
  });

  // photo uploads (resized client-side)
  let photos = [];
  const MAX_PHOTOS = 4;
  function resize(file) {
    return new Promise((res, rej) => {
      if (!file.type.startsWith("image/")) return rej(new Error("type"));
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const max = 1280, s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        res({ name: file.name.replace(/\.[^.]+$/, "").slice(0, 60) + ".jpg", data: c.toDataURL("image/jpeg", 0.78) });
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("read")); };
      img.src = url;
    });
  }
  async function addFiles(list) {
    for (const f of Array.from(list)) {
      if (photos.length >= MAX_PHOTOS) { toast(`Up to ${MAX_PHOTOS} photos — share more by DM`); break; }
      try { photos.push(await resize(f)); } catch (e) { toast("That file couldn't be read as an image"); }
    }
    renderThumbs();
  }
  function renderThumbs() {
    $("#thumbs").innerHTML = photos.map((p, i) => `<figure><img src="${p.data}" alt="Inspiration photo ${i + 1}" /><button type="button" data-ph="${i}" aria-label="Remove photo ${i + 1}">×</button></figure>`).join("");
  }
  $("#photos").addEventListener("change", (e) => { addFiles(e.target.files); e.target.value = ""; });
  $("#thumbs").addEventListener("click", (e) => { const b = e.target.closest("[data-ph]"); if (b) { photos.splice(+b.dataset.ph, 1); renderThumbs(); } });
  const drop = $("#drop");
  ["dragenter", "dragover"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add("is-over"); }));
  ["dragleave", "drop"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove("is-over"); }));
  drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));

  // collect
  function collect() {
    const f = form.elements, v = (k) => (f[k] && f[k].value ? String(f[k].value).trim() : "");
    const colors = $$('.sw[aria-pressed="true"]').map((b) => b.dataset.color);
    if (v("colorsOther")) colors.push(v("colorsOther"));
    return {
      services: $$('input[name="services"]:checked', form).map((i) => i.value),
      eventType: v("eventType"), eventDate: v("eventDate"), eventTime: v("eventTime"), guests: v("guests"), venue: v("venue"),
      setting: (form.querySelector('input[name="setting"]:checked') || {}).value || "",
      theme: v("theme"), colors, preferences: v("preferences"), allergies: v("allergies"), budget: v("budget") || "Prefer to discuss", requests: v("requests"),
      wishlist: wish.map((w) => `${w.name}${w.qty ? ` × ${w.qty} ${w.unit || ""}` : ""}`.trim()),
      name: v("name"), email: v("email"), phone: v("phone"), instagram: v("instagram"),
      contactMethod: (form.querySelector('input[name="contactMethod"]:checked') || {}).value || "",
    };
  }
  const fmtDate = (d) => { if (!d) return ""; const [y, m, dd] = d.split("-").map(Number); return new Date(y, m - 1, dd).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }); };
  const fmtTime = (t) => { if (!t) return ""; const [h, m] = t.split(":").map(Number); return new Date(2000, 0, 1, h, m).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); };
  function rows(pairs) { return `<dl>${pairs.filter((p) => p[1] && (!Array.isArray(p[1]) || p[1].length)).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(Array.isArray(v) ? v.join(", ") : v)}</dd>`).join("")}</dl>`; }
  function buildSummary() {
    const d = collect();
    $("#summary").innerHTML = `
      <section><h4>Services <button type="button" data-go="1">Edit</button></h4>${rows([["Selected", d.services], ["Wishlist", d.wishlist]])}</section>
      <section><h4>Event <button type="button" data-go="2">Edit</button></h4>${rows([["Event type", d.eventType], ["Date", fmtDate(d.eventDate)], ["Time", fmtTime(d.eventTime)], ["Guests", d.guests], ["Venue", d.venue], ["Setting", d.setting]])}</section>
      <section><h4>Customization <button type="button" data-go="3">Edit</button></h4>${rows([["Theme", d.theme], ["Colors", d.colors], ["Preferences", d.preferences], ["Allergies", d.allergies], ["Budget", d.budget], ["Requests", d.requests]])}${photos.length ? `<div class="thumbs">${photos.map((p) => `<figure><img src="${p.data}" alt="" /></figure>`).join("")}</div>` : ""}</section>
      <section><h4>Contact <button type="button" data-go="4">Edit</button></h4>${rows([["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Instagram", d.instagram], ["Preferred contact", d.contactMethod]])}</section>`;
  }
  $("#summary").addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) goStep(+b.dataset.go); });

  function inquiryText(d) {
    const L = [`New event inquiry — The Teuila Tables`, ``, `Services: ${d.services.join(", ")}`];
    if (d.wishlist.length) L.push(`Wishlist: ${d.wishlist.join("; ")}`);
    L.push(`Event: ${d.eventType} · ${fmtDate(d.eventDate)}${d.eventTime ? " at " + fmtTime(d.eventTime) : ""}`, `Guests: ${d.guests} · ${d.setting}`);
    if (d.venue) L.push(`Venue: ${d.venue}`);
    if (d.theme) L.push(`Theme: ${d.theme}`);
    if (d.colors.length) L.push(`Colors: ${d.colors.join(", ")}`);
    if (d.preferences) L.push(`Preferences: ${d.preferences}`);
    if (d.allergies) L.push(`Allergies: ${d.allergies}`);
    L.push(`Budget: ${d.budget}`);
    if (d.requests) L.push(`Requests: ${d.requests}`);
    L.push(``, `${d.name} · ${d.phone} · ${d.email}${d.instagram ? " · " + d.instagram : ""}`, `Preferred contact: ${d.contactMethod}`);
    return L.join("\n");
  }

  async function post(payload) {
    const r = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    let j = {}; try { j = await r.json(); } catch (e) {}
    return { ok: r.ok && j.ok, status: r.status, ...j };
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    for (let s = 1; s < total; s++) if (!validate(s)) { goStep(s); return; }
    const d = collect();
    submitBtn.disabled = true; submitBtn.textContent = "Sending…";
    let res = { ok: false };
    try { res = await post({ type: "booking", hp: form.elements.company_website.value, ...d, photos }); } catch (err) { res = { ok: false, network: true }; }
    submitBtn.disabled = false; submitBtn.textContent = "Send My Request ✦";
    if (res.error && res.status === 400) { toast(res.error); return; }
    const sent = !!res.ok;
    const text = inquiryText(d);
    $("#wizardDone").innerHTML = sent ? `
      <div class="seal">✦</div><h3>Thank you, ${esc(d.name.split(" ")[0])}!</h3>
      <p>Your request for <b>${esc(d.eventType)}</b> on <b>${esc(fmtDate(d.eventDate))}</b> has been sent. A confirmation is on its way to <b>${esc(d.email)}</b>.</p>
      <p>Your date isn't booked yet — the owner will review your request and reach out with a personalized proposal.</p>
      <div class="actions"><a class="btn btn--outline" href="${esc(B.instagram)}" target="_blank" rel="noopener">Follow ${esc(B.instagramHandle)}</a></div>`
      : `
      <div class="seal">✦</div><h3>Almost there, ${esc(d.name.split(" ")[0])}!</h3>
      <p>${C.demoMode ? "This preview site isn't connected to email yet, so your request wasn't sent automatically." : "We couldn't send your request automatically right now."} Copy your request summary and send it to us on Instagram — it only takes a second.</p>
      <div class="actions">
        <button type="button" class="btn btn--berry" id="copyInq">Copy my request</button>
        <a class="btn btn--outline" href="${esc(B.instagramDM)}" target="_blank" rel="noopener">Open Instagram DM</a>
        ${B.email ? `<a class="btn btn--ghost" href="mailto:${esc(B.email)}?subject=${encodeURIComponent("Event inquiry — " + d.eventType)}&body=${encodeURIComponent(text)}">Email instead →</a>` : ""}
      </div>`;
    steps.forEach((s) => s.classList.remove("is-active"));
    $(".wizard__progress", form).hidden = true; $("#wizardNav").hidden = true; $("#wizardDone").hidden = false;
    form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const cp = $("#copyInq");
    cp && cp.addEventListener("click", async () => { try { await navigator.clipboard.writeText(text); toast("Request copied — paste it in your DM ✦"); } catch (e) { window.prompt("Copy your request:", text); } });
    if (sent) { wish = []; renderTray(); }
  });

  /* ---------- entry points into the wizard ---------- */
  function startWith({ service, event, pkg } = {}) {
    if (service) { const cb = form.querySelector(`input[name="services"][value="${service}"]`); if (cb) cb.checked = true; $('[data-err="services"]').textContent = ""; }
    if (event) form.elements.eventType.value = event;
    if (pkg) { const r = form.elements.requests; if (!r.value.includes(pkg)) r.value = (`Interested in: ${pkg}\n` + r.value).trim(); const cb = form.querySelector('input[name="services"][value="Custom package"]'); cb.checked = true; }
    if (!$("#wizardDone").hidden) return;
    goStep(event && $$('input[name="services"]:checked', form).length ? 2 : 1, false);
  }
  function syncWishToServices() { wish.forEach((w) => { const s = catToService[w.cat]; if (s) startWith({ service: s }); }); }
  $$("[data-inquire]").forEach((b) => b.addEventListener("click", () => { startWith({ service: b.dataset.inquire }); document.getElementById("book").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); toast(`${b.dataset.inquire} selected ✦`); }));
  $$("#eventsGrid [data-event]").forEach((b) => b.addEventListener("click", () => { startWith({ event: b.dataset.event }); document.getElementById("book").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); toast(`${b.dataset.event} — let's plan it ✦`); }));
  $("#packagesGrid").addEventListener("click", (e) => { const a = e.target.closest("[data-package]"); if (a) startWith({ pkg: a.dataset.package }); });

  /* ---------- contact form ---------- */
  const cf = $("#contactForm"), cs = $("#contactStatus");
  cf.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = cf.elements, name = f.name.value.trim(), email = f.email.value.trim(), message = f.message.value.trim();
    setErr(f.name, name.length < 2); setErr(f.email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)); setErr(f.message, message.length < 5);
    if ($(".is-invalid", cf)) { cs.className = "form-status bad"; cs.textContent = "Please fill in your name, a valid email and a message."; return; }
    const btn = cf.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = "Sending…";
    let res = { ok: false };
    try { res = await post({ type: "contact", hp: f.company_website.value, name, email, phone: f.phone.value.trim(), topic: f.topic.value, message }); } catch (err) {}
    btn.disabled = false; btn.textContent = "Send Message";
    if (res.ok) { cs.className = "form-status ok"; cs.textContent = "Thank you! Your message has been sent — we'll be in touch soon."; cf.reset(); }
    else if (res.status === 400 && res.error) { cs.className = "form-status bad"; cs.textContent = res.error; }
    else { cs.className = "form-status bad"; cs.innerHTML = `${C.demoMode ? "Preview mode: email isn't connected yet." : "We couldn't send that right now."} Please <a href="${esc(B.instagramDM)}" target="_blank" rel="noopener">message us on Instagram</a>.`; }
  });

  /* ---------- go ---------- */
  watchReveal(); watchVideos(document);
  // how-it-works numbers light up as they appear
})();
