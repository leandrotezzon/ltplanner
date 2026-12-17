// LT Planner — site de apresentação.
// Lê version.json (o mesmo arquivo que o programa consulta para avisar de atualizações)
// e screens.json (lista das capturas de tela). Para publicar uma versão nova basta atualizar
// version.json e enviar o instalador para os Releases do GitHub.
(function () {
  var I18N = window.LT_I18N || { pt: {} };
  var originals = {};
  var state = { lang: "pt", version: null, screens: [] };

  function pickLang() {
    var saved = null;
    try { saved = localStorage.getItem("lt-lang"); } catch (e) { /* modo privado */ }
    if (saved && I18N[saved]) return saved;
    var nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
    return I18N[nav] ? nav : "pt";
  }

  function t(key) {
    var table = I18N[state.lang] || {};
    if (table[key] !== undefined) return table[key];
    if (originals[key] !== undefined) return originals[key];
    return (I18N.pt || {})[key] || key;
  }

  function localized(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    return value[state.lang] || value.pt || value.en || "";
  }

  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso;
    var locale = { pt: "pt-BR", en: "en-US", es: "es-ES" }[state.lang];
    return d.toLocaleDateString(locale, { day: "2-digit", month: "long", year: "numeric" });
  }

  function applyLang(lang) {
    state.lang = I18N[lang] ? lang : "pt";
    try { localStorage.setItem("lt-lang", state.lang); } catch (e) { /* ignora */ }
    document.documentElement.lang = { pt: "pt-BR", en: "en", es: "es" }[state.lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (originals[key] === undefined) originals[key] = el.textContent;
      el.textContent = t(key);
    });
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang));
    });
    renderVersion();
    renderScreens();
    if (window.LTConta) { LTConta.setLang(state.lang); renderDonateWho(); }
  }

  function renderVersion() {
    var v = state.version;
    var button = document.getElementById("dl-button");
    if (!v || !v.version) {
      document.getElementById("dl-version").textContent = t("dl.soon");
      return;
    }
    document.getElementById("dl-version").textContent = v.version;
    document.getElementById("dl-date").textContent = v.date ? t("dl.released") + " " + formatDate(v.date) : "";
    if (v.download_url) button.href = v.download_url;
    var repo = document.getElementById("repo-link");
    if (v.repo_url) { repo.href = v.repo_url; repo.hidden = false; }
    renderDonate(v.donate || {});

    var box = document.getElementById("changelog");
    box.innerHTML = "";
    ((v.history && v.history.length) ? v.history : [{ version: v.version, date: v.date, notes: v.notes }]).forEach(function (item) {
      var art = document.createElement("article");
      var h = document.createElement("h3"); h.textContent = "LT Planner " + item.version; art.appendChild(h);
      var when = document.createElement("p"); when.className = "when"; when.textContent = formatDate(item.date); art.appendChild(when);
      var ul = document.createElement("ul");
      (localized(item.notes) || []).forEach(function (n) { var li = document.createElement("li"); li.textContent = n; ul.appendChild(li); });
      art.appendChild(ul);
      box.appendChild(art);
    });
  }

  // Doações: PIX (chave e QR Code opcional) e links de serviços de pagamento (cartão, PayPal...).
  // Tudo vem de version.json -> "donate". Só links https são aceitos.
  function renderDonate(d) {
    var box = document.getElementById("donate");
    var pix = document.getElementById("donate-pix");
    var links = document.getElementById("donate-links");
    var hasPix = !!(d.pix_key && String(d.pix_key).trim());
    pix.hidden = !hasPix;
    if (hasPix) {
      document.getElementById("pix-key").textContent = d.pix_key;
      document.getElementById("pix-name").textContent = d.pix_name || "";
      var qr = document.getElementById("pix-qr");
      var cc = document.getElementById("pix-code-copy");
      cc.hidden = !(d.pix_code && /^000201/.test(d.pix_code)); cc.setAttribute("data-code", d.pix_code || "");
      if (d.pix_qr && /^[\w.-]+\.(png|jpe?g|webp)$/i.test(d.pix_qr)) { qr.src = "assets/img/" + d.pix_qr; qr.hidden = false; }
    }
    var list = (d.links || []).filter(function (l) { return l && /^https:\/\//i.test(l.url || ""); });
    var wrap = document.getElementById("donate-buttons");
    wrap.innerHTML = "";
    list.forEach(function (l) {
      var a = document.createElement("a");
      a.className = "btn btn-outline"; a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      a.textContent = localized(l.label) || l.url;
      var metodo = /mpago|mercadopago/i.test(l.url) ? "mercadopago" : /paypal/i.test(l.url) ? "paypal" : "";
      if (metodo) a.addEventListener("click", function () { if (window.LTConta) LTConta.logDonation(metodo); });
      wrap.appendChild(a);
    });
    links.hidden = !list.length;
    box.hidden = !hasPix && !list.length;
  }

  // Download: pede login (ou criação da conta) antes de baixar.
  document.getElementById("dl-button").addEventListener("click", function (e) {
    var v = state.version;
    if (!window.LTConta || !v || !v.download_url) return;
    e.preventDefault();
    LTConta.requireLogin(function () {
      // Anota o download no cadastro (data e quantidade); não espera mais que 1,5 s para baixar.
      var go = function () { if (go) { go = null; window.location.href = v.download_url; } };
      LTConta.logDownload().then(function () { if (go) go(); }); setTimeout(function () { if (go) go(); }, 1500);
    }, LTConta.tx("login_need"));
  });

  // Doação: mostra se ela vai ficar ligada à conta; agradece quem já doou.
  function renderDonateWho() {
    var p = document.getElementById("donate-who"); if (!p || !window.LTConta) return;
    var s = LTConta.session(), prof = LTConta.profile();
    p.innerHTML = ""; p.hidden = false;
    if (prof && prof.doou) { p.textContent = "\u2764 " + LTConta.tx("thanks"); p.className = "donate-who ok"; }
    else if (s) { p.textContent = ""; p.hidden = true; }
    else {
      p.className = "donate-who";
      p.appendChild(document.createTextNode(LTConta.tx("donate_need") + " "));
      var b = document.createElement("button"); b.type = "button"; b.className = "acc-link"; b.textContent = LTConta.tx("enter");
      b.addEventListener("click", function () { LTConta.open("login"); }); p.appendChild(b);
    }
    var donated = !!(prof && prof.doou);
    document.querySelectorAll(".donate-cta,.donate-float,.dl-donate").forEach(function (el) { el.classList.toggle("donated", donated); });
  }
  if (window.LTConta) LTConta.onChange(renderDonateWho);

  document.getElementById("pix-copy").addEventListener("click", function () {
    if (window.LTConta) LTConta.logDonation("pix");
    var btn = this, key = document.getElementById("pix-key").textContent;
    var done = function () { btn.textContent = t("support.copied"); setTimeout(function () { btn.textContent = t("support.copy"); }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(key).then(done, function () { selectKey(); });
    else selectKey();
  });
  document.getElementById("pix-code-copy").addEventListener("click", function () {
    if (window.LTConta) LTConta.logDonation("pix");
    var btn = this, code = btn.getAttribute("data-code") || "";
    var done = function () { btn.textContent = t("support.copied"); setTimeout(function () { btn.textContent = t("support.copycode"); }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () { window.prompt("PIX", code); });
    else window.prompt("PIX", code);
  });
  function selectKey() {
    var r = document.createRange(); r.selectNodeContents(document.getElementById("pix-key"));
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }

  // Botão flutuante de doação: aparece depois que o cartão de download sai da tela
  // e some quando a própria seção de doação está visível.
  (function () {
    var f = document.getElementById("donate-float");
    var watch = [document.querySelector(".download-card"), document.getElementById("apoie")].filter(Boolean);
    if (!f || !watch.length || !("IntersectionObserver" in window)) return;
    var seen = new Map();
    f.classList.add("is-hidden");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
      var any = false; seen.forEach(function (v) { any = any || v; });
      f.classList.toggle("is-hidden", any);
    }, { threshold: 0.05 });
    watch.forEach(function (el) { io.observe(el); });
  })();

  function renderScreens() {
    var g = document.getElementById("gallery");
    var section = document.getElementById("telas");
    if (!state.screens.length) { section.hidden = true; return; }
    section.hidden = false;
    g.innerHTML = "";
    state.screens.forEach(function (s) {
      var fig = document.createElement("figure");
      var img = document.createElement("img");
      img.src = "assets/img/telas/" + s.file; img.loading = "lazy"; img.alt = localized(s.caption) || "";
      img.addEventListener("click", function () { openLightbox(img.src, img.alt); });
      var cap = document.createElement("figcaption"); cap.textContent = localized(s.caption) || "";
      fig.appendChild(img); fig.appendChild(cap); g.appendChild(fig);
    });
  }

  function openLightbox(src, alt) {
    var box = document.createElement("div"); box.className = "lightbox";
    var img = document.createElement("img"); img.src = src; img.alt = alt;
    box.appendChild(img);
    box.addEventListener("click", function () { box.remove(); });
    document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", esc); } });
    document.body.appendChild(box);
  }

  function getJSON(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  document.querySelectorAll(".langs button").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  // E-mail de contato montado aqui, para dificultar a coleta por robôs de spam.
  var mail = ["leandro.tezzon", "gmail.com"].join("@");
  document.querySelectorAll(".contact-link").forEach(function (a) { a.href = "mailto:" + mail; });
  document.querySelectorAll(".contact-addr").forEach(function (el) { el.textContent = mail; });
  applyLang(pickLang());
  getJSON("version.json").then(function (v) { state.version = v; renderVersion(); }).catch(function () { renderVersion(); });
  getJSON("screens.json").then(function (s) { state.screens = s || []; renderScreens(); }).catch(function () { renderScreens(); });
})();
