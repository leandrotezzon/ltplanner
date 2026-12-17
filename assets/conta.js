// LT Planner — cadastro simples no site (sem senha).
// Cadastro: nome completo, e-mail e como conheceu. Entrar: só o e-mail.
// A chave abaixo é a chave PÚBLICA do projeto: ela não lê as tabelas; só chama as funções
// lt_cadastrar / lt_entrar / lt_doacao, que respondem apenas "cadastrado?" e "doou?".
(function () {
  var SUPABASE_URL = "https://fzoahwuywxwrwekesjpq.supabase.co";
  var SUPABASE_KEY = "sb_publishable_P77ELaeGpiP-2Rk6j_erag_5hKJ7t77";
  var STORE = "lt-usuario";
  var SOURCES = ["youtube", "instagram", "facebook", "grupo", "forum", "amigo", "google", "outro"];
  var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

  var TX = {
    pt: {
      enter: "Entrar", create: "Cadastrar", logout: "Sair", hello: "Olá,",
      email: "E-mail", name: "Nome completo",
      source: "Como você conheceu o LT Planner?", select: "Selecione…", other_ph: "Conte onde foi",
      src_youtube: "YouTube", src_instagram: "Instagram", src_facebook: "Facebook", src_grupo: "Grupo de WhatsApp ou Telegram",
      src_forum: "Discord ou fórum de simulação", src_amigo: "Indicação de um amigo", src_google: "Pesquisa no Google", src_outro: "Outro",
      consent: "Concordo que meus dados sejam guardados para contato sobre o LT Planner (novidades e suporte). Eles não são vendidos nem compartilhados.",
      privacy: "Política de privacidade",
      login_title: "Entrar", login_text: "Digite o e-mail do seu cadastro.",
      login_need: "Entre ou faça seu cadastro para baixar o LT Planner. É grátis e rápido.",
      donate_need: "Entre com seu e-mail para a doação ficar ligada ao seu cadastro.",
      signup_title: "Fazer cadastro", have: "Já tenho cadastro", no_account: "Ainda não tem cadastro?",
      not_found: "Este e-mail ainda não tem cadastro. Faça agora, é rápido:",
      already: "Este e-mail já tinha cadastro. Você já está dentro.",
      welcome: "Cadastro feito. Bem-vindo ao LT Planner!", wait: "Aguarde…",
      e_name: "Digite seu nome completo (nome e sobrenome).", e_email: "Informe um e-mail válido.",
      e_source: "Escolha como conheceu o LT Planner.", e_other: "Conte onde conheceu o LT Planner.",
      e_consent: "Marque a caixa de concordância para continuar.",
      e_net: "Sem conexão com o servidor. Tente de novo em instantes.", e_generic: "Não foi possível concluir. Tente de novo.",
      thanks: "Obrigado por apoiar o LT Planner!",
      country: "País", state: "Estado / província", city: "Cidade", country_def: "Brasil",
      e_country: "Informe o seu país.", e_city: "Informe a sua cidade.",
      password: "Senha", admin_note: "Conta de administrador: digite também a senha.", e_pw: "Senha incorreta.",
      admin: "Gerenciar usuários", adm_title: "Usuários cadastrados", adm_search: "Buscar por nome, e-mail, cidade…",
      adm_total: "{0} cadastros · {1} com doação valendo · {2} downloads", adm_csv: "Baixar planilha (CSV)",
      adm_reload: "Atualizar", adm_loading: "Carregando…", adm_denied: "Sessão de administrador expirada. Entre de novo com a senha.", adm_pw: "Digite a senha de administrador para abrir o painel.", e_pw_empty: "Digite a senha.",
      c_nome: "Nome", c_email: "E-mail", c_cad: "Cadastro", c_down: "Último download", c_ndown: "Downloads",
      c_acesso: "Último uso do programa", c_versao: "Versão", c_origem: "Como conheceu", c_local: "Cidade / estado / país",
      c_doou: "Doação", yes_until: "Sim, até {0}", expired: "Venceu em {0}", never: "Não"
    },
    en: {
      enter: "Sign in", create: "Sign up", logout: "Sign out", hello: "Hi,",
      email: "E-mail", name: "Full name",
      source: "How did you hear about LT Planner?", select: "Select…", other_ph: "Tell us where",
      src_youtube: "YouTube", src_instagram: "Instagram", src_facebook: "Facebook", src_grupo: "WhatsApp or Telegram group",
      src_forum: "Discord or flight sim forum", src_amigo: "A friend told me", src_google: "Google search", src_outro: "Other",
      consent: "I agree that my data is stored to contact me about LT Planner (news and support). It is never sold or shared.",
      privacy: "Privacy policy",
      login_title: "Sign in", login_text: "Enter the e-mail you signed up with.",
      login_need: "Sign in or sign up to download LT Planner. It is free and quick.",
      donate_need: "Sign in with your e-mail so your donation is linked to you.",
      signup_title: "Sign up", have: "I already signed up", no_account: "Not signed up yet?",
      not_found: "This e-mail is not signed up yet. Do it now, it is quick:",
      already: "This e-mail was already signed up. You are in.",
      welcome: "Signed up. Welcome to LT Planner!", wait: "Please wait…",
      e_name: "Enter your full name (first and last name).", e_email: "Please enter a valid e-mail.",
      e_source: "Choose how you heard about LT Planner.", e_other: "Tell us where you heard about LT Planner.",
      e_consent: "Tick the consent box to continue.",
      e_net: "Cannot reach the server. Try again in a moment.", e_generic: "Could not finish. Please try again.",
      thanks: "Thank you for supporting LT Planner!",
      country: "Country", state: "State / province", city: "City", country_def: "",
      e_country: "Please enter your country.", e_city: "Please enter your city.",
      e_pw_empty: "Enter the password.", password: "Password", admin_note: "Administrator account: please also enter the password.", e_pw: "Wrong password."
    },
    es: {
      enter: "Entrar", create: "Registrarse", logout: "Salir", hello: "Hola,",
      email: "Correo electrónico", name: "Nombre completo",
      source: "¿Cómo conoció LT Planner?", select: "Seleccione…", other_ph: "Cuéntenos dónde",
      src_youtube: "YouTube", src_instagram: "Instagram", src_facebook: "Facebook", src_grupo: "Grupo de WhatsApp o Telegram",
      src_forum: "Discord o foro de simulación", src_amigo: "Recomendación de un amigo", src_google: "Búsqueda en Google", src_outro: "Otro",
      consent: "Acepto que mis datos se guarden para contactarme sobre LT Planner (novedades y soporte). No se venden ni se comparten.",
      privacy: "Política de privacidad",
      login_title: "Entrar", login_text: "Escriba el correo de su registro.",
      login_need: "Entre o regístrese para descargar LT Planner. Es gratis y rápido.",
      donate_need: "Entre con su correo para que la donación quede vinculada a su registro.",
      signup_title: "Registrarse", have: "Ya me registré", no_account: "¿Todavía no se registró?",
      not_found: "Este correo todavía no está registrado. Hágalo ahora, es rápido:",
      already: "Este correo ya estaba registrado. Ya está dentro.",
      welcome: "Registro hecho. ¡Bienvenido a LT Planner!", wait: "Espere…",
      e_name: "Escriba su nombre completo (nombre y apellido).", e_email: "Ingrese un correo válido.",
      e_source: "Elija cómo conoció LT Planner.", e_other: "Cuéntenos dónde conoció LT Planner.",
      e_consent: "Marque la casilla de aceptación para continuar.",
      e_net: "Sin conexión con el servidor. Intente de nuevo en un momento.", e_generic: "No fue posible completar. Intente de nuevo.",
      thanks: "¡Gracias por apoyar LT Planner!",
      country: "País", state: "Estado / provincia", city: "Ciudad", country_def: "",
      e_country: "Ingrese su país.", e_city: "Ingrese su ciudad.",
      e_pw_empty: "Escriba la contraseña.", password: "Contraseña", admin_note: "Cuenta de administrador: escriba también la contraseña.", e_pw: "Contraseña incorrecta."
    }
  };

  // Administrador: entra com e-mail + senha pelo login do Supabase. A senha fica só no Supabase;
  // o banco só entrega a lista de usuários para esse login (função lt_admin_usuarios).
  var ADMIN = ["leandro.tezzon", "gmail.com"].join("@"), ADMIN_STORE = "lt-admin";
  function adminToken() { try { var a = JSON.parse(sessionStorage.getItem(ADMIN_STORE) || "null"); return a && a.exp > Date.now() / 1000 + 30 ? a.token : null; } catch (e) { return null; } }
  function setAdmin(t) { try { t ? sessionStorage.setItem(ADMIN_STORE, JSON.stringify(t)) : sessionStorage.removeItem(ADMIN_STORE); } catch (e) { /* ignora */ } }
  function adminLogin(email, pw) {
    return fetch(SUPABASE_URL + "/auth/v1/token?grant_type=password", { method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ email: email, password: pw }) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.access_token) { var e = new Error("pw"); e.code = "pw"; throw e; }
        setAdmin({ token: d.access_token, exp: Math.floor(Date.now() / 1000) + (d.expires_in || 3600) }); return true; }); },
        function (e) { if (e && e.code === "pw") throw e; var n = new Error("net"); n.code = "net"; throw n; });
  }

  var lang = "pt", user = null, listeners = [], pending = null, view = "login", ctx = {};
  function tx(k) { return (TX[lang] || TX.pt)[k] || TX.pt[k] || k; }

  function load() { try { user = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { user = null; } }
  function save(u) { user = u; try { u ? localStorage.setItem(STORE, JSON.stringify(u)) : localStorage.removeItem(STORE); } catch (e) { /* modo privado */ } }

  function rpc(fn, args, token) {
    var h = { apikey: SUPABASE_KEY, "Content-Type": "application/json" }; if (token) h.Authorization = "Bearer " + token;
    return fetch(SUPABASE_URL + "/rest/v1/rpc/" + fn, { method: "POST", headers: h, body: JSON.stringify(args) })
      .then(function (r) {
        return r.json().catch(function () { return null; }).then(function (d) {
          if (!r.ok) { var e = new Error((d && d.message) || ("HTTP " + r.status)); e.code = d && d.code; throw e; }
          return d;
        });
      }, function () { var e = new Error("net"); e.code = "net"; throw e; });
  }
  function errMsg(e) {
    if (e && e.code === "net") return tx("e_net");
    if (e && e.code === "pw") return tx("e_pw");
    if (e && /email/i.test(e.message || "")) return tx("e_email");
    return tx("e_generic");
  }
  function emit() { listeners.forEach(function (f) { try { f(user); } catch (e) { /* ignora */ } }); renderBar(); }

  // Confere no banco se o e-mail guardado ainda existe e se já doou.
  function refresh() {
    if (!user) return Promise.resolve(null);
    return rpc("lt_entrar", { p_email: user.email, p_idioma: lang }).then(function (r) {
      if (r && r.existe) { save(Object.assign({}, user, { doou: !!r.doou })); } else if (r) { save(null); }
      emit(); return user;
    }, function () { emit(); return user; });
  }

  // ------------------------------------------------------------ janela
  var modal, body, msgEl;
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "on") Object.keys(attrs.on).forEach(function (ev) { n.addEventListener(ev, attrs.on[ev]); });
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function field(label, input) { return el("label", { "class": "acc-field" }, [el("span", { text: label }), input]); }
  function input(type, name, extra) { return el("input", Object.assign({ type: type, name: name }, extra || {})); }
  function link(text, fn) { return el("button", { type: "button", "class": "acc-link", text: text, on: { click: fn } }); }
  function say(text, ok) { msgEl.textContent = text || ""; msgEl.className = "acc-msg" + (ok ? " ok" : ""); msgEl.hidden = !text; }
  function busy(btn, on) { btn.disabled = on; if (on) { btn.dataset.label = btn.textContent; btn.textContent = tx("wait"); } else if (btn.dataset.label) btn.textContent = btn.dataset.label; }

  function ensureModal() {
    if (modal) return;
    modal = el("div", { "class": "acc-backdrop", role: "dialog", "aria-modal": "true" });
    var box = el("div", { "class": "acc-box" });
    box.appendChild(el("button", { type: "button", "class": "acc-x", "aria-label": "×", text: "×", on: { click: close } }));
    body = el("div", { "class": "acc-body" }); msgEl = el("p", { "class": "acc-msg", hidden: "" });
    box.appendChild(body); modal.appendChild(box);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal && !modal.hidden) close(); });
    document.body.appendChild(modal);
  }
  function close() { if (modal) modal.hidden = true; pending = null; ctx.askPw = false; }
  function open(v, why) { ensureModal(); ctx.why = why || ""; show(v); modal.hidden = false; }
  function show(v, note) {
    view = v; body.innerHTML = ""; say("");
    ({ login: vLogin, signup: vSignup })[v](note);
    body.appendChild(msgEl);
    var first = body.querySelector("input:not([type=checkbox]),select"); if (first) setTimeout(function () { first.focus(); }, 30);
  }

  function vLogin() {
    var em = input("email", "email", { autocomplete: "email", maxlength: "120", value: ctx.email || "" });
    var pw = input("password", "password", { autocomplete: "current-password", maxlength: "72" });
    var pwBox = el("div", {}, [el("p", { "class": "acc-why", text: tx("admin_note") }), field(tx("password"), pw)]);
    // A senha aparece quando a pessoa confirma (Enter) o e-mail do administrador.
    pwBox.hidden = !(ctx.askPw && (ctx.email || "").toLowerCase() === ADMIN);
    em.addEventListener("input", function () { if (em.value.trim().toLowerCase() !== ADMIN) pwBox.hidden = true; });
    var btn = el("button", { type: "submit", "class": "btn btn-primary", text: tx("enter") });
    body.appendChild(el("form", { on: { submit: function (e) {
      e.preventDefault(); var email = em.value.trim().toLowerCase(); ctx.email = email;
      if (!EMAIL_RE.test(email)) return say(tx("e_email"));
      if (email === ADMIN && pwBox.hidden) { pwBox.hidden = false; say(""); setTimeout(function () { pw.focus(); }, 30); return; }
      if (email === ADMIN && !pw.value) { pw.focus(); return say(tx("e_pw_empty")); }
      busy(btn, true);
      // E-mail do administrador: sem a senha certa não entra (nem como usuário comum).
      (email === ADMIN ? adminLogin(email, pw.value) : Promise.resolve(true)).then(function () {
        return rpc("lt_entrar", { p_email: email, p_idioma: lang }); }).then(function (r) {
        busy(btn, false);
        if (r && r.existe) { save({ email: email, doou: !!r.doou }); emit(); done(); }
        else show("signup", tx("not_found"));
      }, function (err) { busy(btn, false); say(errMsg(err)); });
    } } }, [
      el("h2", { text: tx("login_title") }),
      ctx.why ? el("p", { "class": "acc-why", text: ctx.why }) : null,
      el("p", { text: tx("login_text") }),
      field(tx("email"), em), pwBox, btn,
      el("p", { "class": "acc-alt" }, [document.createTextNode(tx("no_account") + " "), link(tx("create"), function () { ctx.email = em.value.trim(); show("signup"); })])
    ]));
  }

  function vSignup(note) {
    var nm = input("text", "name", { maxlength: "120", autocomplete: "name" });
    var em = input("email", "email", { maxlength: "120", autocomplete: "email", value: ctx.email || "" });
    var sel = el("select", { name: "source" }, [el("option", { value: "", text: tx("select") })]
      .concat(SOURCES.map(function (s) { return el("option", { value: s, text: tx("src_" + s) }); })));
    var other = input("text", "other", { maxlength: "120", placeholder: tx("other_ph") }); other.hidden = true;
    sel.addEventListener("change", function () { other.hidden = sel.value !== "outro"; });
    var pa = input("text", "country", { maxlength: "80", autocomplete: "country-name", value: tx("country_def") });
    var es = input("text", "state", { maxlength: "80", autocomplete: "address-level1" });
    var ci = input("text", "city", { maxlength: "80", autocomplete: "address-level2" });
    var ok = input("checkbox", "consent");
    var btn = el("button", { type: "submit", "class": "btn btn-primary", text: tx("create") });
    body.appendChild(el("form", { on: { submit: function (e) {
      e.preventDefault();
      var name = nm.value.trim().replace(/\s+/g, " "), email = em.value.trim().toLowerCase();
      if (name.length < 3 || name.indexOf(" ") < 0) return say(tx("e_name"));
      if (email.length > 120 || !EMAIL_RE.test(email)) return say(tx("e_email"));
      if (!sel.value) return say(tx("e_source"));
      var origem = TX.pt["src_" + sel.value];
      if (sel.value === "outro") { var o = other.value.trim().replace(/\s+/g, " "); if (!o) return say(tx("e_other")); origem = "Outro: " + o; }
      var pais = pa.value.trim().replace(/\s+/g, " "), estado = es.value.trim().replace(/\s+/g, " "), cidade = ci.value.trim().replace(/\s+/g, " ");
      if (!pais) return say(tx("e_country"));
      if (!cidade) return say(tx("e_city"));
      if (!ok.checked) return say(tx("e_consent"));
      busy(btn, true); ctx.email = email;
      rpc("lt_cadastrar", { p_nome: name, p_email: email, p_origem: origem.slice(0, 160), p_idioma: lang,
                            p_pais: pais.slice(0, 80), p_estado: estado.slice(0, 80), p_cidade: cidade.slice(0, 80) }).then(function (r) {
        busy(btn, false);
        save({ email: email, nome: name, doou: !!(r && r.doou) }); emit();
        say(r && r.novo === false ? tx("already") : tx("welcome"), true);
        setTimeout(done, 1100);
      }, function (err) { busy(btn, false); say(errMsg(err)); });
    } } }, [
      el("h2", { text: tx("signup_title") }),
      note ? el("p", { "class": "acc-why", text: note }) : (ctx.why ? el("p", { "class": "acc-why", text: ctx.why }) : null),
      field(tx("name"), nm), field(tx("email"), em), field(tx("source"), sel), other,
      field(tx("country"), pa), el("div", { "class": "acc-row" }, [field(tx("state"), es), field(tx("city"), ci)]),
      el("label", { "class": "acc-check" }, [ok, el("span", { text: tx("consent") })]),
      el("a", { href: "#privacidade", "class": "acc-small", text: tx("privacy"), on: { click: close } }),
      btn,
      el("p", { "class": "acc-alt" }, [link(tx("have"), function () { ctx.email = em.value.trim(); show("login"); })])
    ]));
  }

  function done() { ctx.askPw = false; var next = pending; pending = null; if (modal) modal.hidden = true; if (typeof next === "function") next(); }

  // ------------------------------------------------------------ barra do topo
  function renderBar() {
    var link = document.getElementById("admin-link");
    if (link) link.hidden = !(user && user.email === ADMIN);
    var slot = document.getElementById("account-slot"); if (!slot) return;
    slot.innerHTML = "";
    if (user) {
      var name = (user.nome || "").split(" ")[0] || user.email.split("@")[0];
      slot.appendChild(el("span", { "class": "acc-hello", text: tx("hello") + " " + name }));
      slot.appendChild(el("button", { type: "button", "class": "acc-btn", text: tx("logout"), on: { click: function () { save(null); setAdmin(null); emit(); } } }));
    } else {
      slot.appendChild(el("button", { type: "button", "class": "acc-btn", text: tx("enter"), on: { click: function () { open("login"); } } }));
    }
  }

  // ------------------------------------------------------------ painel do administrador
  var adm, admBody, admRows = [];
  function fmtDate(v, time) {
    if (!v) return "—"; var d = new Date(v);
    return d.toLocaleDateString("pt-BR") + (time ? " " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "");
  }
  function doouText(r) {
    if (!r.doou_ate) return tx("never");
    return new Date(r.doou_ate) > new Date() ? tx("yes_until").replace("{0}", fmtDate(r.doou_ate)) : tx("expired").replace("{0}", fmtDate(r.doou_ate));
  }
  function local(r) { return [r.cidade, r.estado, r.pais].filter(Boolean).join(" / ") || "—"; }
  var COLS = [["c_nome", function (r) { return r.nome; }], ["c_email", function (r) { return r.email; }],
    ["c_cad", function (r) { return fmtDate(r.criado_em, true); }], ["c_down", function (r) { return fmtDate(r.ultimo_download, true); }],
    ["c_ndown", function (r) { return String(r.downloads || 0); }], ["c_acesso", function (r) { return fmtDate(r.ultimo_acesso, true); }],
    ["c_versao", function (r) { return r.versao || "—"; }], ["c_origem", function (r) { return r.origem || "—"; }],
    ["c_local", local], ["c_doou", doouText]];
  function openAdmin() {
    var token = adminToken();
    if (!token) { setAdmin(null); ctx.email = ADMIN; ctx.askPw = true; pending = openAdmin; open("login", tx("adm_pw")); return; }
    if (!adm) {
      adm = el("div", { "class": "acc-backdrop adm-backdrop", role: "dialog", "aria-modal": "true" });
      var box = el("div", { "class": "acc-box adm-box" });
      box.appendChild(el("button", { type: "button", "class": "acc-x", "aria-label": "×", text: "×", on: { click: function () { adm.hidden = true; } } }));
      admBody = el("div", {}); box.appendChild(admBody); adm.appendChild(box);
      adm.addEventListener("click", function (e) { if (e.target === adm) adm.hidden = true; });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && adm && !adm.hidden) adm.hidden = true; });
      document.body.appendChild(adm);
    }
    adm.hidden = false; admBody.innerHTML = ""; admBody.appendChild(el("p", { text: tx("adm_loading") }));
    rpc("lt_admin_usuarios", {}, token).then(function (rows) { admRows = rows || []; drawAdmin(); }, function (err) {
      if (err && (err.code === "42501" || /JWT|denied|negado/i.test(err.message || ""))) { setAdmin(null); adm.hidden = true; ctx.email = ADMIN; ctx.askPw = true; pending = openAdmin; open("login", tx("adm_denied")); }
      else { admBody.innerHTML = ""; admBody.appendChild(el("p", { "class": "acc-msg", text: errMsg(err) })); }
    });
  }
  function drawAdmin() {
    admBody.innerHTML = "";
    var q = el("input", { type: "text", "class": "adm-search", placeholder: tx("adm_search") });
    var total = el("p", { "class": "adm-total" });
    var table = el("table", { "class": "adm-table" });
    var head = el("tr", {}, COLS.map(function (c) { return el("th", { text: tx(c[0]) }); }));
    var tbody = el("tbody");
    table.appendChild(el("thead", {}, [head])); table.appendChild(tbody);
    function fill() {
      var t = q.value.trim().toLowerCase(), shown = admRows.filter(function (r) {
        return !t || [r.nome, r.email, r.origem, r.pais, r.estado, r.cidade].join(" ").toLowerCase().indexOf(t) >= 0; });
      tbody.innerHTML = "";
      shown.forEach(function (r) { tbody.appendChild(el("tr", {}, COLS.map(function (c) { return el("td", { text: c[1](r) }); }))); });
      var valendo = admRows.filter(function (r) { return r.doou_ate && new Date(r.doou_ate) > new Date(); }).length;
      var downs = admRows.reduce(function (n, r) { return n + (r.downloads || 0); }, 0);
      total.textContent = tx("adm_total").replace("{0}", admRows.length).replace("{1}", valendo).replace("{2}", downs);
    }
    function csv() {
      var lines = [COLS.map(function (c) { return tx(c[0]); })].concat(admRows.map(function (r) { return COLS.map(function (c) { return c[1](r); }); }));
      var text = "\ufeff" + lines.map(function (l) { return l.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(";"); }).join("\r\n");
      var a = el("a", { href: URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" })), download: "usuarios-lt-planner.csv" });
      document.body.appendChild(a); a.click(); a.remove();
    }
    q.addEventListener("input", fill);
    admBody.appendChild(el("h2", { text: tx("adm_title") }));
    admBody.appendChild(el("div", { "class": "adm-tools" }, [q,
      el("button", { type: "button", "class": "acc-btn", text: tx("adm_reload"), on: { click: openAdmin } }),
      el("button", { type: "button", "class": "acc-btn", text: tx("adm_csv"), on: { click: csv } })]));
    admBody.appendChild(total);
    admBody.appendChild(el("div", { "class": "adm-wrap" }, [table]));
    fill(); setTimeout(function () { q.focus(); }, 30);
  }

  // ------------------------------------------------------------ interface pública
  window.LTConta = {
    setLang: function (l) { lang = TX[l] ? l : "pt"; renderBar(); if (modal && !modal.hidden) show(view); },
    session: function () { return user; },
    profile: function () { return user; },
    onChange: function (f) { listeners.push(f); },
    open: open,
    requireLogin: function (next, why) { if (user) { next(); return; } pending = next; open("login", why); },
    logDownload: function () {
      if (!user) return Promise.resolve(false);
      return rpc("lt_baixou", { p_email: user.email }).then(function () { return true; }, function () { return false; });
    },
    openAdmin: openAdmin,
    logDonation: function (metodo) {
      if (!user) return Promise.resolve(false);
      return rpc("lt_doacao", { p_email: user.email, p_metodo: metodo }).then(function (r) { return !!r; }, function () { return false; });
    },
    tx: tx
  };

  load();
  document.addEventListener("DOMContentLoaded", function () {
    renderBar(); refresh();
    var al = document.getElementById("admin-link");
    if (al) al.addEventListener("click", function (e) { e.preventDefault(); openAdmin(); });
    var q = (location.search.match(/[?&]conta=(\w+)/) || [])[1];
    if (q === "criar") open("signup"); else if (q === "entrar") open("login");
  });
})();
