(() => {
  "use strict";

  const SIGNS = {
    aries: "fire", taurus: "earth", gemini: "air", cancer: "water", leo: "fire", virgo: "earth",
    libra: "air", scorpio: "water", sagittarius: "fire", capricorn: "earth", aquarius: "air", pisces: "water",
  };
  const IDS = Object.keys(SIGNS);
  // Old zodiac lore also splits the signs into starters (c), holders (f) and changers (m), in this repeating order.
  const paceOf = sign => "cfm"[IDS.indexOf(sign) % 3];
  const ALLOWED_SURFACES = new Set(["direct", "zh_zodiac_guide_primary"]);
  const HOME = "https://dopabrain.com/zodiac-match/";
  const $ = id => document.getElementById(id);
  const cats = window.ZODIAC_CATS;
  const t = key => window.i18n.t(key);
  const language = () => window.i18n.getCurrentLanguage();
  const touch = () => matchMedia("(pointer: coarse)").matches;

  // Each event is sent once per load and never carries a sign.
  const sent = new Set();
  function track(name, params = {}) {
    if (sent.has(name)) return;
    sent.add(name);
    if (typeof window.gtag === "function") window.gtag("event", name, { event_category: "zodiac_pair", ...params });
  }
  const wanted = new URLSearchParams(location.search).get("surface") || "direct";
  const surface = ALLOWED_SURFACES.has(wanted) ? wanted : "direct";

  const picked = [null, null];
  let turn = 0;
  const pairKey = () => picked.map(sign => SIGNS[sign]).sort().join("-");

  function renderPicker() {
    [["slot-you", "you"], ["slot-them", "them"]].forEach(([id, who], index) => {
      const sign = picked[index];
      const slot = $(id);
      slot.innerHTML = `<small></small><span class="zm-cat">${sign ? cats.one(sign) : "?"}</span><b></b>`;
      slot.querySelector("small").textContent = t(`pick.${who}`);
      slot.querySelector("b").textContent = sign ? t(`zodiac.${sign}`) : "";
      slot.setAttribute("aria-pressed", String(turn === index));
    });
    $("pick-title").textContent = t(turn ? "pick.second" : "pick.first");
    $("signs").replaceChildren(...IDS.map(sign => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.sign = sign;
      button.innerHTML = `${cats.one(sign)}<span></span>`;
      button.lastChild.textContent = t(`zodiac.${sign}`);
      button.addEventListener("click", () => pick(sign));
      return button;
    }));
  }

  function pick(sign) {
    picked[turn] = sign;
    track("zodiac_pair_start", { content_language: language(), entry_surface: surface });
    if (picked[0] && picked[1]) return openResult(true);
    turn = picked[0] ? 1 : 0;
    renderPicker();
    $("signs").querySelector(`[data-sign="${sign}"]`).focus({ preventScroll: true });
  }

  function person(index) {
    const sign = picked[index];
    const other = index ? "you" : "them";
    const card = document.createElement("section");
    card.className = "zm-card zm-person";
    card.innerHTML = `${cats.one(sign)}<div><small></small><h2></h2><p></p><p class="zm-tip"><b></b> <span></span></p></div>`;
    card.querySelector("small").textContent = t(index ? "pick.them" : "pick.you");
    card.querySelector("h2").textContent = t(`zodiac.${sign}`);
    card.querySelector("p").textContent = t(`traits.${sign}`);
    card.querySelector("b").textContent = `${t(`pick.${other}`)}:`;
    card.querySelector(".zm-tip span").textContent = t(`tips.${sign}`);
    return card;
  }
  const names = () => `${t(`zodiac.${picked[0]}`)} × ${t(`zodiac.${picked[1]}`)}`;
  const scene = () => cats.pair(picked[0], picked[1], SIGNS[picked[0]], SIGNS[picked[1]]);
  function renderResult() {
    const key = pairKey();
    $("scene").innerHTML = scene();
    $("pair-title").textContent = names();
    $("pair-name").textContent = t(`pairs.${key}.name`);
    $("pair-elements").textContent = picked.map(sign => t(`elements.${SIGNS[sign]}`)).join(" + ");
    $("pair-text").textContent = t(`pairs.${key}.text`);
    $("people").replaceChildren(person(0), person(1));
    $("pair-question").textContent = t(`pairs.${key}.ask`);
    $("pair-pace").textContent = t(`pace.${picked.map(paceOf).sort().join("")}`);
    $("pair-snag").textContent = t(`pairs.${key}.snag`);
    $("pair-try").textContent = t(`pairs.${key}.try`);
  }
  function show(result) {
    $("selection-screen").hidden = result;
    $("result-screen").hidden = !result;
    $("share-status").textContent = "";
    window.scrollTo(0, 0);
  }
  function openResult(push) {
    if (push) history.pushState({ step: "result" }, "");
    renderResult();
    show(true);
    track("zodiac_pair_open", { content_language: language(), entry_surface: surface });
    $("pair-name").focus({ preventScroll: true });
  }
  // With the phone's back button the first sign stays, so another person is one tap away.
  function openPicker() {
    picked[1] = null;
    turn = picked[0] ? 1 : 0;
    renderPicker();
    show(false);
  }

  async function share() {
    const url = new URL(HOME);
    url.searchParams.set("lang", language());
    const data = { title: t("share.title"), text: t("share.text"), url: url.href };
    const copy = async () => { if (!await SaveShare.copy(`${data.text} ${data.url}`)) throw new DOMException("", "AbortError"); return t("share.copied"); };
    const native = async () => { await navigator.share(data); return ""; };
    for (const way of touch() ? [native, copy] : [copy, native]) {
      try {
        $("share-status").textContent = await way();
        track("zodiac_pair_share", { method: way === native ? "native" : "clipboard" });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    $("share-status").textContent = t("share.error");
  }

  function wrap(x, text, width) {
    const parts = /[\u3040-\u30ff\u4e00-\u9fff]/.test(text) ? [...text] : text.split(/(?<= )/);
    const lines = [""];
    for (const part of parts) {
      const next = lines.at(-1) + part;
      if (x.measureText(next.trimEnd()).width > width && lines.at(-1) && !/^[、。，！？!?.]$/.test(part)) lines.push(part);
      else lines[lines.length - 1] = next;
    }
    return lines.map(line => line.trim());
  }
  async function savePicture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const x = canvas.getContext("2d");
    x.fillStyle = "#12243A";
    x.fillRect(0, 0, 1080, 1350);
    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(scene().replace("<svg ", '<svg width="960" height="560" '))}`;
    await image.decode();
    x.drawImage(image, 60, 60, 960, 560);
    x.strokeStyle = "#D9A941";
    x.lineWidth = 3;
    x.strokeRect(36, 36, 1008, 1278);
    x.textAlign = "center";
    const key = pairKey();
    const put = (text, font, color, y, step, rows) => {
      x.font = font;
      x.fillStyle = color;
      wrap(x, text, 880).slice(0, rows).forEach(row => { x.fillText(row, 540, y, 900); y += step; });
      return y;
    };
    let y = put(names(), "700 44px system-ui, sans-serif", "#D9A941", 712, 56, 2);
    y = put(t(`pairs.${key}.name`), "800 80px Georgia, serif", "#F7EFDC", y + 46, 92, 2);
    y = put(t(`pairs.${key}.text`), "400 38px system-ui, sans-serif", "#E4DCC4", y, 54, 5);
    put(t(`pairs.${key}.ask`), "700 38px system-ui, sans-serif", "#D9A941", y + 22, 52, 3);
    x.font = "700 32px system-ui, sans-serif";
    x.fillStyle = "#BCC8D3";
    x.fillText("dopabrain.com/zodiac-match", 540, 1284);
    const url = canvas.toDataURL("image/png");
    track("save_image");
    if (!touch()) {
      const link = document.createElement("a");
      link.href = url;
      link.download = "zodiac-match.png";
      link.click();
      return;
    }
    $("card-image").src = url;
    $("card-image").alt = `${names()}: ${t(`pairs.${key}.name`)}`;
    $("card-dialog").showModal();
  }

  function syncLinks() {
    document.querySelectorAll('a[href^="/"]').forEach(link => {
      const url = new URL(link.getAttribute("href"), location.origin);
      url.searchParams.set("lang", language());
      link.setAttribute("href", url.pathname + url.search);
    });
  }

  function setUp() {
    const root = document.documentElement;
    const themeIcon = () => { $("theme-toggle").textContent = root.dataset.theme === "light" ? "🌙" : "☀️"; };
    try { root.dataset.theme = localStorage.getItem("theme") || root.dataset.theme; } catch (_) { /* storage is off */ }
    themeIcon();
    $("theme-toggle").addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (_) { /* storage is off */ }
      themeIcon();
    });

    const menu = $("lang-menu");
    const openMenu = open => { menu.hidden = !open; $("lang-toggle").setAttribute("aria-expanded", String(open)); };
    $("lang-toggle").addEventListener("click", () => openMenu(menu.hidden));
    document.addEventListener("click", event => { if (!event.target.closest(".zm-lang")) openMenu(false); });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && !menu.hidden) { openMenu(false); $("lang-toggle").focus(); } });
    menu.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", async () => {
      await window.i18n.setLanguage(button.dataset.lang);
      openMenu(false);
      $("lang-toggle").focus();
      syncLinks();
      renderPicker();
      if (!$("result-screen").hidden) renderResult();
    }));

    ["slot-you", "slot-them"].forEach((id, index) => $(id).addEventListener("click", () => { turn = index; renderPicker(); }));
    $("back-button").addEventListener("click", () => {
      track("zodiac_pair_restart");
      picked[0] = null;
      if (history.state?.step === "result") history.back();
      else openPicker();
    });
    $("share-button").addEventListener("click", share);
    $("save-button").addEventListener("click", () => savePicture().catch(error => console.warn("card", error)));
    $("card-close").addEventListener("click", () => $("card-dialog").close());
    document.querySelectorAll("#related-links a").forEach((link, index) => link.addEventListener("click", () => {
      track("zodiac_pair_related_click", { target_slug: link.dataset.targetSlug, target_rank: index + 1 });
      track("content_cta_click", { cta_surface: "zodiac_match_related", destination: link.pathname });
    }));
    window.addEventListener("popstate", event => {
      if (event.state?.step === "result" && picked[0] && picked[1]) openResult(false);
      else openPicker();
    });
    if (history.state?.step === "result") history.replaceState(null, "");

    syncLinks();
    renderPicker();
    track("zodiac_pair_view", { content_language: language(), entry_surface: surface });
  }

  window.i18n.ready.then(setUp).finally(() => $("app-loader").remove());
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
