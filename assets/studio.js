/* Bidayat Anime — studio (talks to Supabase with the signed-in user's token) */
(function () {
  "use strict";
  var cfg = window.SUPABASE_CONFIG || {};
  var KEY = "ba-studio-session";
  var S = { session: null, eps: [], editing: null, filter: "" };
  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(msg, bad) {
    var t = $("#stToast"); t.textContent = msg; t.hidden = false;
    t.style.borderColor = bad ? "rgba(255,120,100,.5)" : "rgba(29,138,102,.5)";
    t.style.color = bad ? "#ffb4a8" : "#b3e0c9";
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 3200);
  }

  function headers(extra) {
    var h = { apikey: cfg.anonKey, "Content-Type": "application/json" };
    if (S.session && S.session.access_token) h.Authorization = "Bearer " + S.session.access_token;
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return h;
  }

  function saveSession(s) { S.session = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function clearSession() { S.session = null; try { localStorage.removeItem(KEY); } catch (e) {} }

  function signIn(email, pass) {
    return fetch(cfg.url + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: cfg.anonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: pass })
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.access_token) throw new Error((res.d && (res.d.error_description || res.d.msg)) || "بيانات الدخول غير صحيحة");
        saveSession({ access_token: res.d.access_token, refresh_token: res.d.refresh_token, expires_at: Date.now() + (res.d.expires_in || 3600) * 1000, email: (res.d.user && res.d.user.email) || email });
        return S.session;
      });
  }
  function refresh() {
    if (!S.session || !S.session.refresh_token) return Promise.reject(new Error("no session"));
    return fetch(cfg.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: cfg.anonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: S.session.refresh_token })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d.access_token) throw new Error("refresh failed");
      saveSession({ access_token: d.access_token, refresh_token: d.refresh_token || S.session.refresh_token, expires_at: Date.now() + (d.expires_in || 3600) * 1000, email: S.session.email });
      return S.session;
    });
  }
  function ensureFresh() {
    if (S.session && S.session.expires_at && S.session.expires_at - 60000 < Date.now()) return refresh();
    return Promise.resolve(S.session);
  }

  function api(path, opts) {
    opts = opts || {};
    return ensureFresh().then(function () {
      return fetch(cfg.url + "/rest/v1/" + path, {
        method: opts.method || "GET",
        headers: headers(opts.headers),
        body: opts.body ? JSON.stringify(opts.body) : undefined
      }).then(function (r) {
        if (r.status === 401) { clearSession(); showLogin(); throw new Error("انتهت الجلسة، سجّل الدخول من جديد"); }
        if (!r.ok) return r.text().then(function (t) { throw new Error(t.slice(0, 200)); });
        var ct = r.headers.get("content-type") || "";
        return ct.indexOf("json") > -1 ? r.json() : null;
      });
    });
  }

  function loadEpisodes() {
    return api("episodes?select=*&order=sort_order.asc,published_at.desc").then(function (rows) {
      S.eps = rows || [];
      renderTable();
    }).catch(function (e) { toast(e.message, true); });
  }

  function renderTable() {
    var body = $("#stTable tbody");
    body.innerHTML = "";
    var q = S.filter.toLowerCase();
    var rows = S.eps.filter(function (e) {
      if (!q) return true;
      return ((e.title_ar || "") + " " + (e.title_en || "") + " " + (e.slug || "") + " " + (e.series_ar || "")).toLowerCase().indexOf(q) > -1;
    });
    $("#stEmpty").hidden = rows.length > 0;
    rows.forEach(function (e, i) {
      var tr = el("tr");
      tr.innerHTML =
        '<td><img src="' + esc(e.thumb || e.poster || "assets/logo.svg") + '" alt=""></td>' +
        '<td><strong>' + esc(e.title_ar || e.title_en) + '</strong><div style="color:var(--muted);font-size:.75rem">' + esc(e.slug) + '</div></td>' +
        '<td>' + esc(e.series_ar || e.series_en || "—") + '</td>' +
        '<td>' + esc(e.published_at || "—") + '</td>' +
        '<td><span class="st-pill ' + (e.is_published ? "on" : "") + '">' + (e.is_published ? "منشورة" : "مخفية") + '</span></td>' +
        '<td>' + (i + 1) + '</td>';
      var td = el("td");
      var box = el("div", "st-row-actions");
      var up = el("button", "st-icon", "↑"); up.type = "button"; up.title = "أعلى";
      var dn = el("button", "st-icon", "↓"); dn.type = "button"; dn.title = "أسفل";
      var ed = el("button", "st-icon", "✎"); ed.type = "button"; ed.title = "تحرير";
      var del = el("button", "st-icon", "🗑"); del.type = "button"; del.title = "حذف";
      up.addEventListener("click", function () { move(e, -1); });
      dn.addEventListener("click", function () { move(e, 1); });
      ed.addEventListener("click", function () { openEditor(e); });
      del.addEventListener("click", function () { remove(e); });
      [up, dn, ed, del].forEach(function (b) { box.appendChild(b); });
      td.appendChild(box);
      tr.appendChild(td);
      tr.querySelector("td").addEventListener("click", function () { openEditor(e); });
      body.appendChild(tr);
    });
  }

  function move(ep, dir) {
    var idx = S.eps.findIndex(function (x) { return x.id === ep.id; });
    var other = S.eps[idx + dir];
    if (!other) return;
    var a = ep.sort_order, b = other.sort_order;
    if (a === b) { a = idx * 10; b = (idx + dir) * 10; }
    Promise.all([
      api("episodes?id=eq." + ep.id, { method: "PATCH", body: { sort_order: b }, headers: { Prefer: "return=minimal" } }),
      api("episodes?id=eq." + other.id, { method: "PATCH", body: { sort_order: a }, headers: { Prefer: "return=minimal" } })
    ]).then(loadEpisodes).catch(function (e) { toast(e.message, true); });
  }

  function remove(ep) {
    if (!confirm("تحذف الحلقة «" + (ep.title_ar || ep.slug) + "»؟ لا يمكن الرجوع.")) return;
    api("episodes?id=eq." + ep.id, { method: "DELETE", headers: { Prefer: "return=minimal" } })
      .then(function () { toast("تم الحذف"); loadEpisodes(); })
      .catch(function (e) { toast(e.message, true); });
  }

  var FIELDS = ["slug", "title_ar", "title_en", "desc_ar", "desc_en", "series_ar", "series_en", "duration", "youtube_ar", "youtube_en", "poster", "thumb", "poster_wide", "published_at", "sort_order"];
  function openEditor(ep) {
    S.editing = ep || null;
    var f = $("#stForm");
    $("#stEditorTitle").textContent = ep ? "تحرير حلقة" : "حلقة جديدة";
    $("#stFormErr").hidden = true;
    FIELDS.forEach(function (k) {
      var input = f.elements[k]; if (!input) return;
      input.value = ep ? (ep[k] == null ? "" : ep[k]) : (k === "sort_order" ? (S.eps.length + 1) * 10 : "");
    });
    f.elements.is_published.checked = ep ? !!ep.is_published : true;
    f.elements.is_new.checked = ep ? !!ep.is_new : false;
    f.elements.featured.checked = ep ? !!ep.featured : false;
    $("#stEditor").hidden = false;
  }
  function closeEditor() { $("#stEditor").hidden = true; S.editing = null; }

  function slugify(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  }

  function saveForm(ev) {
    ev.preventDefault();
    var f = $("#stForm");
    var payload = {};
    FIELDS.forEach(function (k) { payload[k] = f.elements[k].value.trim(); });
    payload.sort_order = parseInt(payload.sort_order || "100", 10) || 100;
    payload.published_at = payload.published_at || null;
    payload.is_published = f.elements.is_published.checked;
    payload.is_new = f.elements.is_new.checked;
    payload.featured = f.elements.featured.checked;
    if (!payload.slug) payload.slug = slugify(payload.title_en || payload.title_ar);
    payload.channels = payload.youtube_en ? ["ar", "en"] : ["ar"];
    var err = $("#stFormErr"); err.hidden = true;
    var req = S.editing
      ? api("episodes?id=eq." + S.editing.id, { method: "PATCH", body: payload, headers: { Prefer: "return=minimal" } })
      : api("episodes", { method: "POST", body: payload, headers: { Prefer: "return=minimal" } });
    req.then(function () { toast("تم الحفظ"); closeEditor(); loadEpisodes(); })
      .catch(function (e) { err.textContent = e.message; err.hidden = false; });
  }

  function upload(file, input) {
    if (!file) return;
    var path = (slugify($("#stForm").elements.slug.value || "artwork")) + "-" + Date.now() + "." + (file.name.split(".").pop() || "jpg");
    toast("جارٍ رفع الصورة…");
    fetch(cfg.url + "/storage/v1/object/artwork/" + path, {
      method: "POST",
      headers: headers({ "Content-Type": file.type || "application/octet-stream", "x-upsert": "true" }),
      body: file
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(t.slice(0, 160)); });
      input.value = cfg.url + "/storage/v1/object/public/artwork/" + path;
      toast("تم رفع الصورة");
    }).catch(function (e) { toast(e.message, true); });
  }

  function loadSettings() {
    return api("site_settings?select=data&id=eq.1").then(function (rows) {
      var d = (rows && rows[0] && rows[0].data) || {};
      var f = $("#stSettingsForm");
      f.elements.name_ar.value = (d.brand && d.brand.name_ar) || "";
      f.elements.name_en.value = (d.brand && d.brand.name_en) || "";
      f.elements.tagline_ar.value = d.tagline_ar || "";
      f.elements.tagline_en.value = d.tagline_en || "";
      f.elements.email.value = d.email || "";
      f.elements.ch_ar.value = (d.channels && d.channels.ar && d.channels.ar.handle) || "";
      f.elements.ch_en.value = (d.channels && d.channels.en && d.channels.en.handle) || "";
      f.elements.default_language.value = d.default_language || "ar";
      $("#stSettingsForm").dataset.raw = JSON.stringify(d);
    }).catch(function (e) { toast(e.message, true); });
  }
  function saveSettings(ev) {
    ev.preventDefault();
    var f = $("#stSettingsForm");
    var d = {};
    try { d = JSON.parse(f.dataset.raw || "{}"); } catch (e) { d = {}; }
    d.brand = { name_ar: f.elements.name_ar.value.trim(), name_en: f.elements.name_en.value.trim() };
    d.tagline_ar = f.elements.tagline_ar.value.trim();
    d.tagline_en = f.elements.tagline_en.value.trim();
    d.email = f.elements.email.value.trim();
    d.default_language = f.elements.default_language.value;
    d.channels = d.channels || {};
    function handle(v) { return v.trim().replace(/^@?/, "@"); }
    var har = handle(f.elements.ch_ar.value), hen = handle(f.elements.ch_en.value);
    d.channels.ar = { handle: har, url: "https://www.youtube.com/" + har };
    d.channels.en = { handle: hen, url: "https://www.youtube.com/" + hen };
    api("site_settings?id=eq.1", { method: "PATCH", body: { data: d, updated_at: new Date().toISOString() }, headers: { Prefer: "return=minimal" } })
      .then(function () { toast("تم حفظ الإعدادات"); })
      .catch(function (e) { toast(e.message, true); });
  }

  function showLogin() {
    $("#stMain").hidden = true; $("#stSetup").hidden = true; $("#stLogin").hidden = false;
    $("#stOut").hidden = true; $("#stMail").hidden = true;
  }
  function showMain() {
    $("#stLogin").hidden = true; $("#stSetup").hidden = true; $("#stMain").hidden = false;
    $("#stOut").hidden = false; $("#stMail").hidden = false;
    $("#stMail").textContent = (S.session && S.session.email) || "";
    loadEpisodes(); loadSettings();
  }
  function showSetup() { $("#stLogin").hidden = true; $("#stMain").hidden = true; $("#stSetup").hidden = false; }

  function wire() {
    $("#stLoginForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var btn = $("#stLoginBtn"); btn.disabled = true;
      signIn($("#stEmail").value.trim(), $("#stPass").value)
        .then(function () { showMain(); })
        .catch(function (e) { var p = $("#stLoginErr"); p.textContent = e.message; p.hidden = false; })
        .then(function () { btn.disabled = false; });
    });
    $("#stOut").addEventListener("click", function () { clearSession(); showLogin(); });
    $("#stNew").addEventListener("click", function () { openEditor(null); });
    $("#stClose").addEventListener("click", closeEditor);
    $("#stCancel").addEventListener("click", closeEditor);
    $("#stForm").addEventListener("submit", saveForm);
    $("#stSettingsForm").addEventListener("submit", saveSettings);
    $("#stSearch").addEventListener("input", function (e) { S.filter = e.target.value; renderTable(); });
    document.querySelectorAll(".st-tab").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".st-tab").forEach(function (x) { x.classList.toggle("on", x === b); });
        ["episodes", "settings", "analytics"].forEach(function (k) { $("#tab-" + k).hidden = k !== b.dataset.tab; });
      });
    });
    document.querySelectorAll("[data-upload]").forEach(function (input) {
      input.addEventListener("change", function () {
        var target = $("#stForm").elements[input.dataset.upload];
        upload(input.files[0], target);
      });
    });
  }

  function init() {
    if (!cfg.url || !cfg.anonKey) { showSetup(); return; }
    wire();
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    if (raw) { try { S.session = JSON.parse(raw); } catch (e) { S.session = null; } }
    if (S.session) {
      ensureFresh().then(showMain).catch(function () { clearSession(); showLogin(); });
    } else {
      showLogin();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
