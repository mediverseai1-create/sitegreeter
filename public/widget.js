(function () {
  var s = document.currentScript; if (!s) return;
  var key = s.getAttribute("data-key"); if (!key) return;
  var base = new URL(s.src).origin, api = base + "/api/widget";
  var sid; try { sid = localStorage.getItem("sg_sid"); if (!sid) { sid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40); localStorage.setItem("sg_sid", sid); } } catch (e) { sid = String(Date.now()) + "abcdef"; }
  var css = ".sg{position:fixed;right:20px;bottom:20px;z-index:2147483000;font:14px/1.45 system-ui,sans-serif;color:#122124}.sg *{box-sizing:border-box}.sg-fab{width:56px;height:56px;border-radius:50%;border:0;background:#6558ff;color:#fff;cursor:pointer;box-shadow:0 8px 30px rgba(60,40,140,.35);display:grid;place-items:center}.sg-panel{position:absolute;right:0;bottom:70px;width:360px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 100px);background:#fff;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden}.sg-open .sg-panel{display:flex}.sg-head{background:#6558ff;color:#fff;padding:14px 16px;font-weight:700}.sg-msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#f9f7f7}.sg-m{padding:9px 12px;border-radius:12px;max-width:85%;white-space:pre-wrap}.sg-b{background:#fff;border:1px solid #e9e6ee;align-self:flex-start}.sg-u{background:#6558ff;color:#fff;align-self:flex-end}.sg-offer{background:#a6fcf6;border-radius:12px;padding:10px 12px}.sg-offer a{color:#122124;font-weight:700}.sg-foot{padding:10px;border-top:1px solid #e9e6ee;display:flex;gap:8px}.sg-foot input,.sg-lead input{flex:1;border:1px solid #cfcbe0;border-radius:6px;padding:9px;font:inherit;width:100%}.sg-foot button,.sg-lead button{border:0;background:#122124;color:#fff;border-radius:6px;padding:9px 14px;cursor:pointer;font:inherit}.sg-lead{padding:10px;border-top:1px solid #e9e6ee;display:none;gap:6px;flex-direction:column}.sg-links{padding:6px 12px 10px;font-size:12px;display:flex;justify-content:space-between}.sg-links a,.sg-links span{color:#6558ff;cursor:pointer;text-decoration:underline}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var root = document.createElement("div"); root.className = "sg";
  root.innerHTML = '<div class="sg-panel"><div class="sg-head">Gia</div><div class="sg-msgs"></div><form class="sg-lead"><input name="name" placeholder="Name" required maxlength="120"><input name="email" type="email" placeholder="Work email" required maxlength="200"><button>Send details</button></form><div class="sg-links"><span class="sg-showlead">Share your details</span><a href="' + base + '/book/' + key + '" target="_blank" rel="noopener">Pick a meeting time</a></div><form class="sg-foot"><input name="m" placeholder="Type a message" maxlength="1000" autocomplete="off"><button>Send</button></form></div><button class="sg-fab" aria-label="Open chat"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></button>';
  document.body.appendChild(root);
  var msgs = root.querySelector(".sg-msgs"), foot = root.querySelector(".sg-foot"), lead = root.querySelector(".sg-lead");
  function add(t, c) { var d = document.createElement("div"); d.className = "sg-m " + c; d.textContent = t; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
  add("Hello, I am Gia. What would you like to know?", "sg-b");
  root.querySelector(".sg-fab").onclick = function () { root.classList.toggle("sg-open"); };
  root.querySelector(".sg-showlead").onclick = function () { lead.style.display = "flex"; };
  fetch(api + "/config?key=" + key + "&path=" + encodeURIComponent(location.pathname)).then(function (r) { return r.json(); }).then(function (c) {
    if (c.offer) { var o = document.createElement("div"); o.className = "sg-offer"; var a = document.createElement("a"); a.href = c.offer.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = c.offer.headline; a.onclick = function () { fetch(api + "/offer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: key, id: c.offer.id }) }); };
      o.appendChild(a); if (c.offer.body) { var p = document.createElement("div"); p.textContent = c.offer.body; o.appendChild(p); } msgs.appendChild(o); }
  }).catch(function () {});
  foot.onsubmit = function (e) {
    e.preventDefault(); var i = foot.m, v = i.value.trim(); if (!v) return; i.value = ""; add(v, "sg-u"); var w = add("Gia is responding", "sg-b");
    fetch(api + "/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: key, session: sid, message: v, path: location.pathname }) })
      .then(function (r) { return r.json(); }).then(function (j) { w.textContent = j.text || j.error || "Please try again."; if (j.limited) lead.style.display = "flex"; })
      .catch(function () { w.textContent = "Connection problem. Please try again."; });
  };
  lead.onsubmit = function (e) {
    e.preventDefault(); var f = lead;
    fetch(api + "/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: key, session: sid, name: f.name.value, email: f.email.value }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (j.ok) { lead.style.display = "none"; add("Thank you. The team has your details.", "sg-b"); } else add(j.error || "Please check your details.", "sg-b"); });
  };
})();
