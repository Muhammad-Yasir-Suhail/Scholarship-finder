/* ScholarshipFinder: single-page app, no build step, works from file:// or any static host. */
(function () {
  "use strict";
  const W = window;
  const SCH = W.SCHOLARSHIPS || [];
  const UNIS = W.UNIVERSITIES || [];
  const WORLD = W.WORLD_UNIS || [];
  const UPD = W.UPDATES || { links: {}, uniLinks: {}, feed: [] };
  const PROFILES = W.PROFILES;
  const $app = document.getElementById("app");

  // ---------- reference data ----------
  const COUNTRIES = W.COUNTRIES_RAW.trim().split("\n").map(l => { const [code, name, region] = l.split("|"); return { code, name, region }; });
  const CMAP = Object.fromEntries(COUNTRIES.map(c => [c.code, c]));
  CMAP.EU = { code: "EU", name: "European Union (multi-country)", region: "Europe" };
  CMAP.MULTI = { code: "MULTI", name: "International (study in many countries)", region: "Global" };
  const REGIONS = ["Africa", "Asia", "Europe", "Middle East", "North America", "Latin America & Caribbean", "Oceania"];
  const LEVELS = ["Bachelor", "Master", "PhD", "Postdoc", "Short"];
  const UNI_BY_DOMAIN = {}; UNIS.forEach(u => { UNI_BY_DOMAIN[u.domain] = u; });
  const UNI_BY_ID = Object.fromEntries(UNIS.map(u => [u.id, u]));
  const SCH_BY_ID = Object.fromEntries(SCH.map(s => [s.id, s]));

  // ---------- helpers ----------
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cname = cc => (CMAP[cc] || { name: cc }).name;
  const flag = (cc, cls = "") => {
    if (cc === "MULTI") return `<span class="flag ${cls}" style="display:inline-grid;place-items:center;font-size:12px">🌐</span>`;
    const code = cc === "XK" ? "xk" : cc.toLowerCase();
    return `<img class="flag ${cls}" loading="lazy" alt="" src="https://flagcdn.com/w80/${code}.png" onerror="this.style.visibility='hidden'">`;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("sf_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("sf_" + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  const fmtDate = d => d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  const DAY = 86400000;
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function parseQuery(q) { const o = {}; (q || "").split("&").filter(Boolean).forEach(p => { const [k, v] = p.split("="); o[decodeURIComponent(k)] = decodeURIComponent(v || ""); }); return o; }
  function toQuery(o) { return Object.entries(o).filter(([, v]) => v).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&"); }

  // ---------- eligibility ----------
  function isEligible(s, cc) {
    if (!cc) return true;
    const e = s.elig;
    if (e === "all") return true;
    if (e === "dev") return !W.HIGH_INCOME.has(cc);
    if (e === "cw-dev") return W.COMMONWEALTH.has(cc) && !W.HIGH_INCOME.has(cc);
    if (e && e.only) return e.only.split(" ").includes(cc);
    if (e && e.except) return !e.except.split(" ").includes(cc);
    if (e && e.region) return (CMAP[cc] || {}).region === e.region;
    return true;
  }
  function eligText(s) {
    const e = s.elig;
    if (e === "all") return "All nationalities";
    if (e === "dev") return "Citizens of developing countries";
    if (e === "cw-dev") return "Developing Commonwealth countries";
    if (e && e.only) { const l = e.only.split(" "); return l.length <= 3 ? l.map(cname).join(", ") + " citizens" : `${l.length} eligible countries`; }
    if (e && e.except) return "Most nationalities (some excluded)";
    if (e && e.region) return `${e.region} citizens`;
    return "See official site";
  }
  function eligibleCountryList(s) {
    return COUNTRIES.filter(c => isEligible(s, c.code));
  }

  // ---------- status (auto-updates against today's date) ----------
  function windowsFor(s) {
    const t = today(), Y = t.getFullYear(), out = [];
    (s.cycles || []).forEach(c => {
      for (const y of [Y - 1, Y, Y + 1]) {
        const [om, od] = c.open.split("-").map(Number), [cm, cd] = c.close.split("-").map(Number);
        const open = new Date(y, om - 1, od);
        let close = new Date(y, cm - 1, cd);
        if (close < open) close = new Date(y + 1, cm - 1, cd);
        out.push({ open, close });
      }
    });
    return out.sort((a, b) => a.open - b.open);
  }
  function statusOf(s) {
    const t = today();
    const detected = UPD.links && UPD.links[s.id] && UPD.links[s.id].next ? new Date(UPD.links[s.id].next + "T00:00:00") : null;
    const wins = windowsFor(s);
    if (!wins.length) {
      if (detected) return { state: "open", label: `Date found: ${fmtDate(detected)}`, close: detected, days: Math.round((detected - t) / DAY), detected: true };
      return { state: "varies", label: "Rolling / varies", sortKey: 9e15 };
    }
    const cur = wins.find(w => w.open <= t && t <= w.close);
    if (cur) {
      const days = Math.round((cur.close - t) / DAY);
      return { state: "open", label: days === 0 ? "Closes today" : `Open · ${days} day${days === 1 ? "" : "s"} left`, close: cur.close, open: cur.open, days, sortKey: cur.close.getTime() };
    }
    const next = wins.find(w => w.open > t);
    const days = Math.round((next.open - t) / DAY);
    if (days <= 60) return { state: "soon", label: `Opens in ${days} day${days === 1 ? "" : "s"}`, open: next.open, close: next.close, days, sortKey: next.close.getTime() };
    return { state: "closed", label: `Next opens ${next.open.toLocaleDateString(undefined, { month: "short", year: "numeric" })}`, open: next.open, close: next.close, sortKey: next.close.getTime() };
  }
  const statusBadge = s => { const st = statusOf(s); return `<span class="status ${st.state}">${esc(st.label)}</span>`; };

  // ---------- saved list ----------
  let saved = new Set(store.get("saved", []));
  function toggleSave(id) { saved.has(id) ? saved.delete(id) : saved.add(id); store.set("saved", [...saved]); updateSavedCount(); }
  function updateSavedCount() { document.getElementById("savedCount").textContent = saved.size; }

  // ---------- my country ----------
  let myCountry = store.get("country", "");
  function initCountrySelect() {
    const sel = document.getElementById("myCountry");
    sel.innerHTML = `<option value="">Any country</option>` + COUNTRIES.map(c => `<option value="${c.code}">${esc(c.name)}</option>`).join("");
    sel.value = myCountry;
    sel.addEventListener("change", () => { myCountry = sel.value; store.set("country", myCountry); render(); });
  }

  // ---------- full scholarship (merge with profile) ----------
  function full(s) {
    const p = PROFILES[s.profile] || PROFILES.merit;
    return {
      ...s, profileLabel: p.label,
      docs: [...(s.docs || p.docs), ...(s.extraDocs || [])],
      process: s.process || p.process,
      prep: [...(s.prep || []), ...p.prep],
      tests: s.tests || p.tests,
      interview: { format: (s.interview && s.interview.format) || p.interview.format, questions: [...(s.iq || []), ...p.interview.questions], tips: p.interview.tips },
      crack: [...(s.crack || []), ...p.crack]
    };
  }

  // ---------- list rows (shared by every listing) ----------
  function schCard(s) {
    const elig = myCountry && !isEligible(s, myCountry) ? `<span class="status ineligible">Not for ${esc(cname(myCountry))}</span>` : "";
    return `<a class="row" href="#/scholarship/${s.id}">
      <div class="row-main"><div class="host">${flag(s.host)} ${esc(cname(s.host))}</div><strong>${esc(s.name)}</strong><p>${esc(s.summary)}</p></div>
      <div class="row-meta"><span class="tag ${s.funding === "Full" ? "full" : "partial"}">${s.funding} funding</span>${s.levels.map(l => `<span class="tag">${l}</span>`).join("")}</div>
      <div class="row-end">${statusBadge(s)}${elig}</div>
    </a>`;
  }
  function uniCardWorld(row, i) {
    const [name, cc, domain] = row; const cur = UNI_BY_DOMAIN[domain];
    return `<a class="row" href="#/u/${i}"><div class="row-main"><div class="host">${flag(cc)} ${esc(cname(cc))}</div><strong>${esc(name)}</strong><p>${esc(domain)}</p></div>
      <div class="row-meta">${cur ? `<span class="tag full">Funding profile</span><span class="tag">${cur.awards.length} own scholarships</span>` : `<span class="tag">Departments &amp; professors</span>`}</div><div class="row-end"></div></a>`;
  }

  // ---------- pages ----------
  // Original illustrated landscape: sky, drifting clouds, rolling meadow and one tree.
  function heroScene() {
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0846B8"/><stop offset=".55" stop-color="#1668DA"/><stop offset=".82" stop-color="#4E95EA"/></linearGradient>
        <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FA9C9"/><stop offset="1" stop-color="#5E8C78"/></linearGradient>
        <linearGradient id="h2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5C9A3A"/><stop offset=".6" stop-color="#3D7726"/><stop offset="1" stop-color="#2C5F1C"/></linearGradient>
        <linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DBE4A"/><stop offset=".45" stop-color="#5E9330"/><stop offset="1" stop-color="#355F1A"/></linearGradient>
        <radialGradient id="glow" cx=".5" cy=".42" r=".55"><stop offset="0" stop-color="#04205E" stop-opacity=".28"/><stop offset="1" stop-color="#04205E" stop-opacity="0"/></radialGradient>
        <filter id="soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
        <pattern id="rows" width="22" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M0 4.5h22" stroke="#FFF6C8" stroke-opacity=".09" stroke-width="2"/></pattern>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)"/>
      <g class="cloud" fill="#fff" filter="url(#soft)" opacity=".55">
        <ellipse cx="230" cy="250" rx="150" ry="34"/><ellipse cx="320" cy="225" rx="80" ry="30"/>
        <ellipse cx="1260" cy="310" rx="170" ry="30"/><ellipse cx="1370" cy="292" rx="70" ry="26"/>
        <ellipse cx="820" cy="170" rx="110" ry="20" opacity=".6"/>
      </g>
      <path d="M0 720 C 260 660 520 650 780 690 S 1300 660 1600 700 V1000 H0Z" fill="url(#h1)" opacity=".75"/>
      <path d="M0 790 C 300 690 640 700 900 760 S 1380 720 1600 770 V1000 H0Z" fill="url(#h2)"/>
      <g class="tree" transform="translate(1105 726)"><rect x="-3" y="-6" width="6" height="22" fill="#2B3A17"/><circle cx="0" cy="-22" r="22" fill="#2E5A1A"/><circle cx="-13" cy="-14" r="14" fill="#376A1F"/><circle cx="14" cy="-12" r="13" fill="#2A5217"/></g>
      <path d="M0 860 C 360 760 760 800 1060 870 S 1460 860 1600 830 V1000 H0Z" fill="url(#h3)"/>
      <path d="M0 860 C 360 760 760 800 1060 870 S 1460 860 1600 830 V1000 H0Z" fill="url(#rows)"/>
      <rect width="1600" height="1000" fill="url(#glow)"/>
    </svg>`;
  }

  let howObserver = null;
  function pageHome() {
    const cc = myCountry;
    const eligible = SCH.filter(s => isEligible(s, cc));
    const byClose = (a, b) => (statusOf(a).sortKey || 9e15) - (statusOf(b).sortKey || 9e15);
    const open = eligible.filter(s => statusOf(s).state === "open").sort(byClose);
    const soon = eligible.filter(s => statusOf(s).state === "soon").sort((a, b) => statusOf(a).days - statusOf(b).days);
    const live = open.length ? open : soon;
    const hostCount = {}; SCH.filter(s => !s.outbound && s.host !== "MULTI" && s.host !== "EU").forEach(s => { hostCount[s.host] = (hostCount[s.host] || 0) + 1; });
    UNIS.forEach(u => { hostCount[u.cc] = (hostCount[u.cc] || 0) + u.awards.length; });
    const hosts = Object.entries(hostCount).sort((a, b) => b[1] - a[1]);
    const demoCc = cc || "PK";
    const forDemo = SCH.filter(s => isEligible(s, demoCc) && !(s.outbound && s.host !== demoCc));
    const demoHosts = {}; forDemo.forEach(s => { demoHosts[s.host] = (demoHosts[s.host] || 0) + 1; });
    const ox = UNI_BY_ID.oxford, chev = full(SCH_BY_ID.chevening);
    const q0 = chev.interview.questions[1];
    const providers = ["Chevening", "Fulbright", "DAAD", "MEXT", "Erasmus Mundus", "Türkiye Bursları", "Stipendium Hungaricum", "Global Korea"];
    const win = (title, body) => `<div class="win-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="win-body">${body}</div>`;
    const panels = [
      win(open.length ? "Open now" : "Opening soon", live.slice(0, 5).map(s => `<div class="win-row"><span>${flag(s.host)} ${esc(s.name)}</span>${statusBadge(s)}</div>`).join("") || `<p class="muted">Nothing open for this selection right now.</p>`),
      win(`For citizens of ${esc(cname(demoCc))}`, `<div class="win-big">${forDemo.length}</div><p class="muted small" style="margin:0 0 10px">scholarships accept citizens of ${esc(cname(demoCc))}</p>${Object.entries(demoHosts).filter(([h]) => h !== "MULTI").sort((a, b) => b[1] - a[1]).slice(0, 3).map(([h, n]) => `<div class="win-row"><span>${flag(h)} Study in ${esc(cname(h))}</span><span class="muted">${n}</span></div>`).join("")}`),
      win(esc(ox.name), `${ox.awards.slice(0, 3).map(a => `<div class="win-row"><span>${esc(a[0])}</span><span class="tag full">${esc(a[1].length > 22 ? a[1].slice(0, 20) + "…" : a[1])}</span></div>`).join("")}<p class="muted small" style="margin-top:12px">Plus every department and its professors, loaded live for ${WORLD.length.toLocaleString()} universities.</p>`),
      win("Chevening interview", `<p style="font-size:19px;margin:4px 0 12px;letter-spacing:-0.01em">“${esc(q0)}”</p><div class="snip">${esc(answerHint(q0))}</div><p class="muted small">${chev.interview.questions.length} questions with answers, plus the full process and preparation plan.</p>`)
    ];
    const items = [
      { t: "Scholarships", d: `${SCH.length} major scholarships with live status, worked out against today's date and the dates on each official site.`, href: "#/scholarships", cta: "Browse scholarships" },
      { t: "Countries", d: `For each of ${COUNTRIES.length} countries: what you can study there, and everything its citizens can apply for.`, href: cc ? `#/country/${cc}?tab=citizens` : "#/countries", cta: cc ? `Open ${esc(cname(cc))}` : "Choose a country" },
      { t: "Universities and professors", d: `Each university's own scholarships and fee waivers, its departments, and the professors in each one.`, href: "#/universities", cta: "Search universities" },
      { t: "Preparation", d: "The documents, the steps in order, the tests, and the interview questions with how to answer them.", href: "#/scholarship/chevening", cta: "See an example" }
    ];
    const dest = hosts.slice(0, 16).map(([h, n]) => `<a href="#/country/${h}">${esc(cname(h))}<sup>${n}</sup></a>`).join(` <span class="sep">/</span> `);
    $app.innerHTML = `
      <section class="hero-land">${heroScene()}
        <div class="hero-copy">
          <h1>Every scholarship you can apply for, in one place</h1>
          <p>${SCH.length} major scholarships, ${Object.keys(hostCount).length} study destinations and ${WORLD.length.toLocaleString()} universities, each with the full process, a preparation plan and the interview questions.</p>
          <div class="hero-searchwrap"><form class="hero-search" id="homeSearch" role="search"><input type="search" id="q" aria-label="Search scholarships, countries or universities" placeholder="Search a scholarship, country or university" autocomplete="off"><button type="submit">Search</button></form><div id="quick"></div></div>
          <div class="hero-links"><a href="#/scholarships${cc ? `?nat=${cc}` : ""}">${cc ? `See all ${eligible.length} for ${esc(cname(cc))}` : "Browse all scholarships"}</a><a href="#how" data-jump>How it works</a></div>
        </div>
        <div class="hero-strip"><p>Fully explained here, among others</p><ul>${providers.map(p => `<li>${p}</li>`).join("")}</ul></div>
      </section>

      <section class="band white" id="how"><div class="wrap">
        <h2 class="band-lead">Find the right scholarship, then learn exactly how to win it.</h2>
        <p class="band-sub">Four parts that work together, starting from your nationality.</p>
        <div class="how">
          <div class="how-steps">${items.map((it, i) => `<div class="how-item${i ? "" : " on"}" data-i="${i}"><h3>${it.t}</h3><p>${it.d}</p><a class="more" href="${it.href}">${it.cta}</a><div class="inline-panel" aria-hidden="true"><div class="how-panel">${panels[i]}</div></div></div>`).join("")}</div>
          <div class="how-stage" aria-hidden="true">${panels.map((p, i) => `<div class="how-panel${i ? "" : " on"}">${p}</div>`).join("")}</div>
        </div>
      </div></section>

      <section class="band"><div class="wrap">
        <h2 class="band-lead">From first search to award</h2>
        <p class="band-sub">The same four steps for every scholarship on this site.</p>
        <div class="steps4">
          <div><b>01</b><h3>Find</h3><p>Set your nationality and see only what you're eligible for, sorted by deadline.</p></div>
          <div><b>02</b><h3>Prepare</h3><p>Follow the preparation plan: tests, documents and essays, months ahead.</p></div>
          <div><b>03</b><h3>Apply</h3><p>Work through the process step by step and add the deadline to your calendar.</p></div>
          <div><b>04</b><h3>Interview</h3><p>Practise the questions each panel asks, with guidance on how to answer.</p></div>
        </div>
      </div></section>

      <section class="band white"><div class="wrap">
        <h2 class="band-lead">${open.length ? "Open now" : "Opening soon"}${cc ? ` for citizens of ${esc(cname(cc))}` : ""}</h2>
        <p class="band-sub">${open.length ? `${open.length} scholarships are taking applications today.` : "Nothing is open right now for this selection. These open next."}${cc ? "" : " Set your nationality at the top to narrow this down."}</p>
        <div class="open-list">${live.slice(0, 8).map(s => `<a class="open-row" href="#/scholarship/${s.id}"><div><strong>${esc(s.name)}</strong><div class="host">${flag(s.host)} ${esc(cname(s.host))}, ${s.levels.join(", ")}, ${s.funding.toLowerCase()} funding</div></div>${statusBadge(s)}</a>`).join("")}</div>
        <p style="margin-top:22px"><a class="btn" href="#/scholarships?status=${open.length ? "open" : "soon"}${cc ? `&nat=${cc}` : ""}">See all ${open.length ? open.length : soon.length}</a></p>
      </div></section>

      <section class="band"><div class="wrap">
        <h2 class="band-lead" style="font-size:clamp(22px,2.4vw,28px);color:var(--slate)">Where you could study</h2>
        <p class="dest">${dest}</p>
        <p style="margin-top:28px"><a class="btn" href="#/countries">All ${COUNTRIES.length} countries</a></p>
      </div></section>

      <section class="band white"><div class="wrap">
        <div class="cols2" style="gap:48px;align-items:start">
          <div><h2 class="band-lead" style="font-size:clamp(26px,3vw,36px)">Latest announcements</h2><p class="band-sub" style="margin-bottom:20px">New calls from scholarship news feeds, refreshed by the updater.</p><a class="btn" href="#/updates">All updates</a></div>
          <div class="feed-col">${feedList(7)}</div>
        </div>
        <div class="closing" style="margin-top:80px">
          <div><p class="num">${WORLD.length.toLocaleString()}</p><p>universities in every country, each with its own scholarships, departments and professors.</p></div>
          <div style="justify-self:end"><a class="btn" href="#/universities">Search universities</a></div>
        </div>
      </div></section>`;
    const q = document.getElementById("q");
    q.addEventListener("input", () => quickSearch(q.value));
    document.getElementById("homeSearch").addEventListener("submit", e => { e.preventDefault(); location.hash = "#/scholarships?" + toQuery({ q: q.value }); });
    bindJumps();
    const stage = document.querySelectorAll(".how-stage .how-panel"), steps = document.querySelectorAll(".how-item");
    if (howObserver) howObserver.disconnect();
    howObserver = new IntersectionObserver(entries => entries.forEach(en => { if (!en.isIntersecting) return; const i = +en.target.dataset.i; steps.forEach((s, k) => s.classList.toggle("on", k === i)); stage.forEach((p, k) => p.classList.toggle("on", k === i)); }), { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(s => howObserver.observe(s));
  }

  function quickSearch(v) {
    const box = document.getElementById("quick"); v = v.trim().toLowerCase();
    if (v.length < 2) { box.innerHTML = ""; return; }
    const sc = SCH.filter(s => (s.name + " " + s.provider + " " + cname(s.host)).toLowerCase().includes(v)).slice(0, 6);
    const co = COUNTRIES.filter(c => c.name.toLowerCase().includes(v)).slice(0, 6);
    const un = []; for (let i = 0; i < WORLD.length && un.length < 6; i++) if (WORLD[i][0].toLowerCase().includes(v)) un.push(i);
    box.innerHTML = `<div class="card" style="max-width:760px">
      ${sc.length ? `<b class="small muted">SCHOLARSHIPS</b>${sc.map(s => `<div class="listrow"><a href="#/scholarship/${s.id}">${flag(s.host)} ${esc(s.name)}</a>${statusBadge(s)}</div>`).join("")}` : ""}
      ${co.length ? `<b class="small muted">COUNTRIES</b>${co.map(c => `<div class="listrow"><a href="#/country/${c.code}">${flag(c.code)} ${esc(c.name)}</a><span class="small muted">${countFor(c.code)} hosted scholarships</span></div>`).join("")}` : ""}
      ${un.length ? `<b class="small muted">UNIVERSITIES</b>${un.map(i => `<div class="listrow"><a href="#/u/${i}">${flag(WORLD[i][1])} ${esc(WORLD[i][0])}</a>${UNI_BY_DOMAIN[WORLD[i][2]] ? `<span class="tag full">Funding profile</span>` : ""}</div>`).join("")}` : ""}
      ${!sc.length && !co.length && !un.length ? `<p class="muted">No matches.</p>` : ""}</div>`;
  }

  const countFor = cc => SCH.filter(s => s.host === cc && !s.outbound).length + UNIS.filter(u => u.cc === cc).reduce((n, u) => n + u.awards.length, 0);
  const countryLink = cc => `<a class="country-link" href="#/country/${cc}">${flag(cc)} ${esc(cname(cc))}<span class="n">${countFor(cc)}</span></a>`;

  function feedList(n) {
    const f = (UPD.feed || []).slice(0, n);
    if (!f.length) return `<p class="muted">Run the updater to fetch the latest announcements.</p>`;
    return `<div class="rows">${f.map(i => `<a class="row compact" href="${esc(i.link)}" target="_blank" rel="noopener noreferrer"><div class="row-main"><strong>${esc(i.title)}</strong><div class="host">${esc(i.source || "")}</div></div><div class="row-end small muted">${i.date ? new Date(i.date).toLocaleDateString(undefined, { day: "numeric", month: "short" }) : ""}</div></a>`).join("")}</div>`;
  }

  function pageScholarships(q) {
    const f = { q: q.q || "", level: q.level || "", funding: q.funding || "", host: q.host || "", nat: q.nat != null ? q.nat : myCountry, type: q.type || "", status: q.status || "", sort: q.sort || "deadline" };
    const hosts = [...new Set(SCH.map(s => s.host))].sort((a, b) => cname(a).localeCompare(cname(b)));
    const types = [...new Set(SCH.map(s => s.type))].sort();
    let list = SCH.filter(s => {
      if (f.q) { const t = (s.name + " " + s.provider + " " + s.summary + " " + cname(s.host) + " " + s.levels.join(" ")).toLowerCase(); if (!f.q.toLowerCase().split(/\s+/).every(w => t.includes(w))) return false; }
      if (f.level && !s.levels.includes(f.level)) return false;
      if (f.funding && s.funding !== f.funding) return false;
      if (f.host && s.host !== f.host) return false;
      if (f.type && s.type !== f.type) return false;
      if (f.nat && !isEligible(s, f.nat)) return false;
      if (f.status && statusOf(s).state !== f.status) return false;
      return true;
    });
    const rank = { open: 0, soon: 1, closed: 2, varies: 3 };
    list.sort(f.sort === "name" ? (a, b) => a.name.localeCompare(b.name) : (a, b) => (rank[statusOf(a).state] - rank[statusOf(b).state]) || ((statusOf(a).sortKey || 9e15) - (statusOf(b).sortKey || 9e15)));
    const opt = (v, cur, label) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
    $app.innerHTML = `
      <div class="page-head"><h1>All scholarships</h1><p>Government, university, foundation and international scholarships. Filter by your nationality to see only those you can apply for.</p></div>
      <form class="filters" id="filters">
        <input type="search" name="q" value="${esc(f.q)}" placeholder="Search name, provider, country…">
        <select name="nat">${opt("", f.nat, "Eligible for: any nationality")}${COUNTRIES.map(c => opt(c.code, f.nat, "Eligible for: " + c.name)).join("")}</select>
        <select name="host">${opt("", f.host, "Study in: anywhere")}${hosts.map(h => opt(h, f.host, "Study in: " + cname(h))).join("")}</select>
        <select name="level">${opt("", f.level, "Any level")}${LEVELS.map(l => opt(l, f.level, l === "Short" ? "Short / non-degree" : l)).join("")}</select>
        <select name="funding">${opt("", f.funding, "Any funding")}${opt("Full", f.funding, "Fully funded")}${opt("Partial", f.funding, "Partial")}</select>
        <select name="type">${opt("", f.type, "Any provider type")}${types.map(t => opt(t, f.type, t)).join("")}</select>
        <select name="status">${opt("", f.status, "Any status")}${opt("open", f.status, "Open now")}${opt("soon", f.status, "Opening soon")}${opt("closed", f.status, "Closed (next cycle)")}${opt("varies", f.status, "Rolling / varies")}</select>
        <select name="sort">${opt("deadline", f.sort, "Sort: deadline")}${opt("name", f.sort, "Sort: name")}</select>
      </form>
      <div class="resultbar"><span><b>${list.length}</b> scholarships</span><a href="#/scholarships?nat=">Clear filters</a></div>
      ${list.length ? `<div class="rows">${list.map(schCard).join("")}</div>` : `<div class="empty">No scholarships match these filters. Try removing one, or browse <a href="#/universities">universities</a> for their own scholarships.</div>`}`;
    const form = document.getElementById("filters");
    const go = () => { const d = Object.fromEntries(new FormData(form)); location.hash = "#/scholarships?" + toQuery({ ...d, nat: d.nat || "" }) + (d.nat ? "" : "&nat="); };
    form.addEventListener("change", go);
    form.addEventListener("submit", e => { e.preventDefault(); go(); });
    let tmr; form.q.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(go, 450); });
  }

  function pageScholarship(id) {
    const s0 = SCH_BY_ID[id]; if (!s0) return notFound();
    const s = full(s0); const st = statusOf(s0); const link = (UPD.links || {})[id];
    const uni = s.uni && UNI_BY_ID[s.uni];
    const eligC = eligibleCountryList(s0);
    const mine = myCountry ? (isEligible(s0, myCountry) ? `<div class="callout ok">✓ Citizens of <b>${esc(cname(myCountry))}</b> appear eligible. Confirm on the official site.</div>` : `<div class="callout bad">✗ Citizens of <b>${esc(cname(myCountry))}</b> do not appear to be eligible for this scholarship.</div>`) : "";
    const winText = (s.cycles || []).length ? s.cycles.map(c => { const [om, od] = c.open.split("-"), [cm, cd] = c.close.split("-"); const m = (mm, dd) => new Date(2000, mm - 1, dd).toLocaleDateString(undefined, { day: "numeric", month: "long" }); return `${m(om, od)} → ${m(cm, cd)}`; }).join(" and ") : "Varies / rolling: check the official site";
    $app.innerHTML = `
      <div class="crumbs"><a href="#/scholarships">Scholarships</a> › <a href="#/country/${s.host}">${esc(cname(s.host))}</a></div>
      <div class="detail-head">
        <div><div class="host">${flag(s.host)} ${esc(cname(s.host))}, ${esc(s.provider)}</div><h1>${esc(s.name)}</h1><div class="hero-status">${statusBadge(s0)}<span class="tag ${s.funding === "Full" ? "full" : "partial"}">${s.funding} funding</span>${s.levels.map(l => `<span class="tag">${l}</span>`).join("")}</div></div>
        <div class="actions">
          <button class="btn ${saved.has(id) ? "saved" : ""}" id="saveBtn">${saved.has(id) ? "★ Saved" : "☆ Save"}</button>
          ${st.close ? `<button class="btn" id="icsBtn">📅 Add deadline</button>` : ""}
          <a class="btn primary" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Official website ↗</a>
        </div>
      </div>
      <div class="layout">
        <nav class="toc">
          <a href="#ov" data-jump>Overview</a><a href="#el" data-jump>Eligibility</a><a href="#dc" data-jump>Documents</a><a href="#pr" data-jump>Application process</a>
          <a href="#pp" data-jump>Preparation plan</a><a href="#ts" data-jump>Tests</a><a href="#iv" data-jump>Interview</a><a href="#cr" data-jump>How to crack it</a>
        </nav>
        <div>
          <section class="section" id="ov">
            <h2>Overview</h2>
            <p>${esc(s.summary)}</p>
            <div class="facts">
              <div class="fact"><span>Status</span>${statusBadge(s0)}</div>
              <div class="fact"><span>Funding</span><b>${s.funding}</b></div>
              <div class="fact"><span>Levels</span><b>${s.levels.join(", ")}</b></div>
              <div class="fact"><span>Provider type</span><b>${esc(s.type)}</b></div>
              <div class="fact"><span>Usual window</span><b>${winText}</b></div>
              <div class="fact"><span>Who can apply</span><b>${esc(eligText(s))}</b></div>
            </div>
            <h3 style="margin-top:16px">What it covers</h3><p>${esc(s.value)}</p>
            ${uni ? `<p>University: <a href="#/university/${uni.id}">${esc(uni.name)}</a></p>` : ""}
            ${link && link.deadlines && link.deadlines.length ? `<h3>Latest from the official page <span class="muted small">(checked ${fmtDate(new Date(link.checked))})</span></h3>${link.deadlines.slice(0, 3).map(d => `<div class="snip">…${esc(d)}…</div>`).join("")}` : ""}
            ${link && !link.ok ? `<div class="callout warn">The updater couldn't load the official page on ${fmtDate(new Date(link.checked))} (${esc(link.status || link.error || "error")}). The site may block automated checks. Open it manually.</div>` : ""}
          </section>
          <section class="section" id="el">
            <h2>Eligibility</h2>${mine}
            <ul>${s.eligibility.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            ${s.eligNote ? `<div class="callout info">${esc(s.eligNote)}</div>` : ""}
            <details><summary>Eligible nationalities (${eligC.length} countries by our matching)</summary><p class="small muted">${eligC.map(c => esc(c.name)).join(" · ")}</p></details>
          </section>
          <section class="section" id="dc"><h2>Documents you'll need</h2><ul>${s.docs.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>
          <section class="section" id="pr"><h2>Complete application process</h2><ol class="steps">${s.process.map(x => `<li>${esc(x)}</li>`).join("")}</ol></section>
          <section class="section" id="pp"><h2>Key steps to prepare</h2><ol class="steps">${s.prep.map(x => `<li>${esc(x)}</li>`).join("")}</ol></section>
          <section class="section" id="ts"><h2>Tests &amp; exams</h2><p>${esc(s.tests)}</p><p class="small"><a href="#/guides">Test preparation guide (IELTS, TOEFL, GRE, SAT, JLPT…)</a></p></section>
          <section class="section qa" id="iv">
            <h2>Interview: what they ask &amp; how to answer</h2>
            <div class="callout info"><b>Format:</b> ${esc(s.interview.format)}</div>
            <h3>Questions commonly asked</h3>
            ${s.interview.questions.map(qq => `<details><summary>${esc(qq)}</summary><p>${esc(answerHint(qq))}</p></details>`).join("")}
            <h3 style="margin-top:16px">How to clear the interview</h3>
            <ul>${s.interview.tips.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          </section>
          <section class="section" id="cr"><h2>How to crack this scholarship</h2><ul>${s.crack.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            <p class="small muted">Preparation profile: ${esc(s.profileLabel)}</p></section>
        </div>
      </div>`;
    document.getElementById("saveBtn").onclick = () => { toggleSave(id); pageScholarship(id); frame(); };
    const ics = document.getElementById("icsBtn"); if (ics) ics.onclick = () => downloadICS([s0]);
    bindJumps();
  }

  // Answer guidance per question type, so every interview question has a "how to answer".
  function answerHint(q) {
    const t = q.toLowerCase();
    if (/tell us about yourself|introduce/.test(t)) return "60–90 seconds: who you are professionally, 2 key achievements, why this scholarship fits your next step. Don't recite your CV.";
    if (/lead|influenc|team/.test(t)) return "Use STAR: describe the situation, your specific actions, and a measurable result. Show how you persuaded or motivated people, not just that you were 'in charge'.";
    if (/fail|mistake|challenge|difficult/.test(t)) return "Pick a real failure, take ownership, explain what you changed afterwards, and show the improved result.";
    if (/why (this|these|the)|why did you choose|why .*universit|why .*course|why .*program/.test(t)) return "Name specific modules, professors, labs or partnerships and connect each to a skill you need for your career plan.";
    if (/why (do you want to study in|japan|hungary|t[uü]rkiye|the united states|the uk|germany)|why .*country|rather than|why not study at home/.test(t)) return "Give 2–3 reasons tied to the host country's strengths in your field, plus personal/cultural interest. Never say 'because it's free'.";
    if (/after|return|10 years|20 years|future|plan|first 2 years/.test(t)) return "Give a concrete plan: role, organisation, the problem you'll tackle and how you'll measure success. Show you will return and create impact.";
    if (/network/.test(t)) return "Name types of people/organisations you will connect with and how you'll keep and use those relationships after the scholarship.";
    if (/research|proposal|method|thesis|paper|technical/.test(t)) return "Explain simply first, then go deeper if asked. Know limitations and alternatives. Admit uncertainty honestly.";
    if (/know about|relationship|culture|history|society/.test(t)) return "Mention 2–3 specific facts (trade, education ties, cultural links, current events) and how you'll strengthen them.";
    if (/country|sector|problem|issue|policy|development/.test(t)) return "Pick one specific problem, cite a data point, propose a realistic contribution you can make after your studies.";
    if (/why should|deserve|over other/.test(t)) return "Summarise your unique combination: track record, clear plan and the multiplier effect your study will have on others.";
    if (/believe|book|disagree|moral|claim/.test(t)) return "Take a clear position, give reasons, acknowledge the strongest counter-argument, and stay open to challenge.";
    if (/language|japanese|korean|turkish/.test(t)) return "Be honest about your level and show a concrete learning plan (courses, apps, hours per week). Use a phrase or two politely.";
    if (/funding|afford|financial/.test(t)) return "Be transparent about your situation and show you have looked for other options.";
    return "Answer in 1–2 minutes with a specific example from your experience, and link it back to the scholarship's goals.";
  }

  function bindJumps() {
    document.querySelectorAll("[data-jump]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); const el = document.querySelector(a.getAttribute("href")); if (el) el.scrollIntoView({ behavior: "smooth" }); }));
  }

  function pageCountries(q) {
    const term = (q.q || "").toLowerCase();
    const list = COUNTRIES.filter(c => !term || c.name.toLowerCase().includes(term));
    $app.innerHTML = `
      <div class="page-head"><h1>Scholarships by country</h1><p>Pick a country to see scholarships to <b>study there</b>, scholarships its <b>citizens can apply for</b>, and <b>all of its universities</b>. Numbers show hosted scholarships plus university awards.</p></div>
      <div class="filters"><input type="search" id="cq" placeholder="Search ${COUNTRIES.length} countries…" value="${esc(q.q || "")}"></div>
      ${REGIONS.map(r => { const cs = list.filter(c => c.region === r); return cs.length ? `<section class="section"><h2>${r}<span class="sec-count">${cs.length} countries</span></h2><p class="dest list">${cs.map(c => inlineCountry(c.code, countFor(c.code))).join(` <span class="sep">/</span> `)}</p></section>` : ""; }).join("") || `<div class="empty">No country matches “${esc(q.q)}”.</div>`}
      ${!term ? `<section class="section"><h2>Multi-country</h2><p class="dest list">${["EU", "MULTI"].map(c => inlineCountry(c, SCH.filter(s => s.host === c).length)).join(` <span class="sep">/</span> `)}</p></section>` : ""}`;
    const cq = document.getElementById("cq"); let tmr;
    cq.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(() => { location.hash = "#/countries?" + toQuery({ q: cq.value }); }, 300); });
    if (q.q) setTimeout(() => { cq.focus(); cq.setSelectionRange(cq.value.length, cq.value.length); });
  }
  const inlineCountry = (cc, n) => `<a href="#/country/${cc}" class="${n ? "" : "zero"}">${esc(cname(cc))}${n ? `<sup>${n}</sup>` : ""}</a>`;
  const countryLinkPseudo = cc => `<a class="country-link" href="#/country/${cc}">${flag(cc)} ${esc(cname(cc))}<span class="n">${SCH.filter(s => s.host === cc).length}</span></a>`;

  function pageCountry(cc, q) {
    const c = CMAP[cc]; if (!c) return notFound();
    const tab = q.tab || "study";
    const notes = (W.COUNTRY_NOTES || {})[cc];
    const hosted = SCH.filter(s => s.host === cc && !s.outbound);
    const national = SCH.filter(s => s.host === cc && s.outbound);
    const citizens = SCH.filter(s => isEligible(s, cc) && !(s.outbound && s.host !== cc));
    const unis = UNIS.filter(u => u.cc === cc);
    const worldIdx = []; WORLD.forEach((r, i) => { if (r[1] === cc) worldIdx.push(i); });
    const T = (k, l) => `<a href="#/country/${cc}?tab=${k}" class="${tab === k ? "active" : ""}">${l}</a>`;
    let body = "";
    if (tab === "study") {
      body = `${notes ? `<section class="section"><h2>Studying in ${esc(c.name)}</h2><p class="lede">${esc(notes.intro)}</p><h3>Universities' own aid and tuition reductions</h3><p>${esc(notes.uniAid)}</p><p><a class="btn" href="${esc(notes.portal)}" target="_blank" rel="noopener noreferrer">Official study portal ↗</a></p></section>` : ""}
        <h2>Scholarships to study in ${esc(c.name)} <span class="count">${hosted.length}</span></h2>
        ${hosted.length ? `<div class="rows">${hosted.map(schCard).join("")}</div>` : `<div class="callout info">We don't list a national government scholarship for studying in ${esc(c.name)} yet. Its universities may still offer their own merit scholarships, tuition waivers and assistantships. Open the <a href="#/country/${cc}?tab=unis">Universities</a> tab and check each one.</div>`}
        ${unis.length ? `<h2>University scholarships in ${esc(c.name)}</h2><div class="rows">${unis.map(uniCurCard).join("")}</div>` : ""}`;
    } else if (tab === "citizens") {
      const byHost = {}; citizens.forEach(s => { (byHost[s.host] = byHost[s.host] || []).push(s); });
      body = `<p class="muted">${citizens.length} scholarships accept citizens of ${esc(c.name)}, plus thousands of university-level awards. Grouped by where you would study.</p>
        ${national.length ? `<h2>National programs for ${esc(c.name)} citizens</h2><div class="rows">${national.map(schCard).join("")}</div>` : ""}
        ${Object.keys(byHost).sort((a, b) => cname(a).localeCompare(cname(b))).filter(h => h !== cc || !national.length).map(h => `<h2>${flag(h)} Study in ${esc(cname(h))}</h2><div class="rows">${byHost[h].filter(s => !s.outbound).map(schCard).join("")}</div>`).join("")}`;
    } else {
      body = `<div class="filters"><input type="search" id="uq" placeholder="Search ${worldIdx.length} universities in ${esc(c.name)}…"></div><div id="ulist"></div>`;
    }
    $app.innerHTML = `
      <div class="crumbs"><a href="#/countries">Countries</a> › ${esc(c.region)}</div>
      <div class="detail-head"><div style="display:flex;gap:14px;align-items:center">${flag(cc, "lg")}<div><h1 style="margin:0">${esc(c.name)}</h1><span class="hero-sub">${esc(c.region)}${W.HIGH_INCOME.has(cc) ? ", high-income" : ", eligible for developing-country awards"}${W.COMMONWEALTH.has(cc) ? ", Commonwealth member" : ""}</span></div></div>
        ${cc !== "EU" && cc !== "MULTI" ? `<button class="btn" id="setMine">${myCountry === cc ? "✓ This is my country" : "Set as my country"}</button>` : ""}</div>
      <div class="tabs">${T("study", `Study in ${esc(c.name)} <span class="count">${hosted.length + unis.reduce((n, u) => n + u.awards.length, 0)}</span>`)}${cc !== "EU" && cc !== "MULTI" ? T("citizens", `For citizens of ${esc(c.name)} <span class="count">${citizens.length}</span>`) + T("unis", `Universities <span class="count">${worldIdx.length}</span>`) : ""}</div>
      ${body}`;
    const sm = document.getElementById("setMine"); if (sm) sm.onclick = () => { myCountry = cc; store.set("country", cc); document.getElementById("myCountry").value = cc; render(); };
    if (tab === "unis") {
      const uq = document.getElementById("uq");
      const draw = () => { const v = uq.value.toLowerCase(); const idx = worldIdx.filter(i => !v || WORLD[i][0].toLowerCase().includes(v)); idx.sort((a, b) => (UNI_BY_DOMAIN[WORLD[b][2]] ? 1 : 0) - (UNI_BY_DOMAIN[WORLD[a][2]] ? 1 : 0)); document.getElementById("ulist").innerHTML = idx.length ? `<div class="rows">${idx.slice(0, 120).map(i => uniCardWorld(WORLD[i], i)).join("")}</div>${idx.length > 120 ? `<p class="muted">Showing 120 of ${idx.length}. Search to narrow down.</p>` : ""}` : `<div class="empty">No universities found${WORLD.length ? "" : " (run the updater to download the world university list)"}.</div>`; };
      uq.addEventListener("input", draw); draw();
    }
  }
  const uniCurCard = u => `<a class="row" href="#/university/${u.id}"><div class="row-main"><div class="host">${flag(u.cc)} ${esc(u.city)}, ${esc(cname(u.cc))}</div><strong>${esc(u.name)}</strong><p>${esc(u.waiver)}</p></div><div class="row-meta"><span class="tag full">${u.awards.length} own scholarships</span></div><div class="row-end"></div></a>`;

  function pageUniversities(q) {
    const v = (q.q || "").toLowerCase(), cc = q.cc || "";
    $app.innerHTML = `
      <div class="page-head"><h1>Universities worldwide</h1><p>Search any of <b>${WORLD.length.toLocaleString()}</b> universities. Each page lists the university's own scholarships and tuition reductions (where profiled), the government and international scholarships you can use there, and direct links to its funding pages.</p></div>
      <form class="filters" id="uf"><input type="search" name="q" value="${esc(q.q || "")}" placeholder="University name, e.g. “Tokyo”, “Toronto”, “Politecnico”…">
        <select name="cc"><option value="">All countries</option>${COUNTRIES.map(c => `<option value="${c.code}"${c.code === cc ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></form>
      <div id="ures"></div>`;
    const form = document.getElementById("uf");
    const draw = () => {
      const val = form.q.value.toLowerCase().trim(), c = form.cc.value; const res = [];
      if (!val && !c) {
        document.getElementById("ures").innerHTML = `<h2>Universities with detailed funding profiles</h2><div class="rows">${UNIS.map(uniCurCard).join("")}</div>`; return;
      }
      for (let i = 0; i < WORLD.length; i++) { const r = WORLD[i]; if ((!c || r[1] === c) && (!val || r[0].toLowerCase().includes(val) || r[2].includes(val))) res.push(i); }
      res.sort((a, b) => (UNI_BY_DOMAIN[WORLD[b][2]] ? 1 : 0) - (UNI_BY_DOMAIN[WORLD[a][2]] ? 1 : 0));
      document.getElementById("ures").innerHTML = `<div class="resultbar"><span><b>${res.length}</b> universities</span></div>${res.length ? `<div class="rows">${res.slice(0, 150).map(i => uniCardWorld(WORLD[i], i)).join("")}</div>` : `<div class="empty">No universities found.</div>`}${res.length > 150 ? `<p class="muted">Showing first 150. Refine your search.</p>` : ""}`;
    };
    let tmr; form.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(() => { history.replaceState(null, "", "#/universities?" + toQuery({ q: form.q.value, cc: form.cc.value })); draw(); }, 200); });
    form.addEventListener("submit", e => e.preventDefault());
    draw();
  }

  function applicableAt(cc, uniId) {
    const local = SCH.filter(s => !s.outbound && ((s.host === cc && (!s.uni || s.uni === uniId)) || (uniId && s.uni === uniId)));
    const eu = W.EU_EEA.has(cc) ? SCH.filter(s => s.host === "EU") : [];
    const portable = SCH.filter(s => s.host === "MULTI" && !["mastercard-scholars", "adb-jsp", "rotary-peace"].includes(s.id));
    const outbound = myCountry ? SCH.filter(s => s.outbound && s.host === myCountry && myCountry !== cc) : [];
    return { local, eu, portable, outbound };
  }

  function pageUniversity(u, worldRow) {
    const cc = u ? u.cc : worldRow[1];
    const name = u ? u.name : worldRow[0];
    const domain = u ? u.domain : worldRow[2];
    const site = worldRow && worldRow[3] ? worldRow[3] : `https://${domain}`;
    const notes = (W.COUNTRY_NOTES || {})[cc];
    const a = applicableAt(cc, u && u.id);
    const g = s => `https://www.google.com/search?q=${encodeURIComponent(`site:${domain} ${s}`)}`;
    const ul = u && (UPD.uniLinks || {})[u.id];
    $app.innerHTML = `
      <div class="crumbs"><a href="#/universities">Universities</a> › <a href="#/country/${cc}?tab=unis">${esc(cname(cc))}</a></div>
      <div class="detail-head"><div><div class="host">${flag(cc)} ${esc(u ? u.city + ", " : "")}${esc(cname(cc))}</div><h1>${esc(name)}</h1></div>
        <div class="actions"><a class="btn" href="${esc(site)}" target="_blank" rel="noopener noreferrer">Website ↗</a>${u ? `<a class="btn primary" href="${esc(u.aid)}" target="_blank" rel="noopener noreferrer">Scholarships page ↗</a>` : ""}</div></div>
      ${u ? `<section class="section"><h2>${esc(name)}'s own scholarships</h2>
          <div class="callout info"><b>Tuition reduction / waiver:</b> ${esc(u.waiver)}</div>
          <div class="tablewrap"><table><thead><tr><th>Scholarship</th><th>Value</th><th>Level</th><th>How to get it</th></tr></thead><tbody>
          ${u.awards.map(w => `<tr><td><b>${esc(w[0])}</b></td><td>${esc(w[1])}</td><td>${esc(w[2])}</td><td>${esc(w[3])}</td></tr>`).join("")}</tbody></table></div>
          ${ul && ul.deadlines && ul.deadlines.length ? `<h3 style="margin-top:14px">Dates found on the funding page</h3>${ul.deadlines.slice(0, 3).map(d => `<div class="snip">…${esc(d)}…</div>`).join("")}` : ""}
        </section>`
        : `<section class="section"><h2>This university's own scholarships</h2>
          <p>We don't have a detailed profile for this university yet. Use these direct searches of its official website to find its scholarships, fee waivers and assistantships:</p>
          <div class="facts">
            <a class="fact" href="${g("scholarship international students")}" target="_blank" rel="noopener noreferrer"><span>Search site</span><b>International scholarships ↗</b></a>
            <a class="fact" href="${g("tuition fee waiver OR reduction")}" target="_blank" rel="noopener noreferrer"><span>Search site</span><b>Tuition waiver / reduction ↗</b></a>
            <a class="fact" href="${g("financial aid")}" target="_blank" rel="noopener noreferrer"><span>Search site</span><b>Financial aid ↗</b></a>
            <a class="fact" href="${g("PhD funding OR assistantship OR studentship")}" target="_blank" rel="noopener noreferrer"><span>Search site</span><b>PhD funding / assistantships ↗</b></a>
          </div>
          ${notes ? `<div class="callout info"><b>What universities in ${esc(cname(cc))} usually offer:</b> ${esc(notes.uniAid)}</div>` : ""}
        </section>`}
      <section class="section"><h2>Government &amp; external scholarships you can use here</h2>
        ${a.local.length ? `<div class="rows">${a.local.map(schCard).join("")}</div>` : `<p class="muted">No national scholarship for studying in ${esc(cname(cc))} is listed yet.</p>`}
        ${a.eu.length ? `<h3 style="margin-top:18px">EU programs</h3><div class="rows">${a.eu.map(schCard).join("")}</div>` : ""}
        ${a.outbound.length ? `<h3 style="margin-top:18px">Your country's programs for studying abroad</h3><div class="rows">${a.outbound.map(schCard).join("")}</div>` : ""}
        <h3 style="margin-top:18px">Portable international scholarships (any eligible university)</h3><div class="rows">${a.portable.map(schCard).join("")}</div>
      </section>
      <section class="section" id="faculty"></section>`;
    renderFaculty(document.getElementById("faculty"), name, cc, domain);
  }

  // ---------- departments & professors (live from OpenAlex, open research database) ----------
  const OA = "https://api.openalex.org";
  const oaCache = new Map();
  async function oa(path) {
    if (oaCache.has(path)) return oaCache.get(path);
    const r = await fetch(OA + path);
    if (!r.ok) throw new Error("OpenAlex " + r.status);
    const j = await r.json(); oaCache.set(path, j); return j;
  }
  let SUBFIELDS = null; // subfield id -> {name, field}
  async function subfields() {
    if (SUBFIELDS) return SUBFIELDS;
    const cached = store.get("subfields", null);
    if (cached) return (SUBFIELDS = cached);
    const out = {};
    for (const p of [1, 2]) {
      const j = await oa(`/subfields?per-page=200&page=${p}&select=id,display_name,field`);
      j.results.forEach(s => { out[s.id.split("/").pop()] = { name: s.display_name, field: s.field.display_name }; });
    }
    store.set("subfields", out); return (SUBFIELDS = out);
  }
  async function resolveInstitution(name, cc, domain) {
    const j = await oa(`/institutions?search=${encodeURIComponent(name)}${cc ? `&filter=country_code:${cc}` : ""}&per-page=8&select=id,display_name,homepage_url,works_count`);
    const c = j.results || [];
    const byDomain = c.find(i => i.homepage_url && domain && i.homepage_url.includes(domain.replace(/^www\./, "")));
    return { chosen: byDomain || c[0] || null, candidates: c };
  }
  const gsearch = q => `https://www.google.com/search?q=${encodeURIComponent(q)}`;

  function researcherRow(a, domain) {
    const id = a.id.split("/").pop();
    const h = a.summary_stats ? a.summary_stats.h_index : "–";
    const topics = (a.topics || []).slice(0, 3).map(t => `<span class="tag">${esc(t.display_name)}</span>`).join("");
    const inst = (a.last_known_institutions || [])[0];
    return `<div class="row researcher">
      <div class="row-main">${inst && !domain ? `<div class="host">${flag(inst.country_code || "")} ${esc(inst.display_name)}</div>` : ""}<strong>${esc(a.display_name)}</strong>
      <div class="meta">${topics}</div>
      <div class="links">
        <a href="${gsearch(`${domain ? `site:${domain} ` : ""}"${a.display_name}" email OR contact`)}" target="_blank" rel="noopener noreferrer">✉ Contact (official page)</a>
        ${a.orcid ? `<a href="${esc(a.orcid)}" target="_blank" rel="noopener noreferrer">ORCID</a>` : ""}
        <a href="https://scholar.google.com/scholar?q=${encodeURIComponent(`author:"${a.display_name}"`)}" target="_blank" rel="noopener noreferrer">Google Scholar</a>
        <a href="https://openalex.org/${id}" target="_blank" rel="noopener noreferrer">Profile &amp; papers</a>
      </div></div>
      <div class="metrics"><div><b>${h}</b><span>h-index</span></div><div><b>${a.works_count.toLocaleString()}</b><span>papers</span></div><div><b>${a.cited_by_count.toLocaleString()}</b><span>citations</span></div></div></div>`;
  }

  // Renders the Departments & Professors section for one institution into `el`.
  async function renderFaculty(el, name, cc, domain) {
    el.innerHTML = `<h2>Departments &amp; professors</h2><p class="muted">Loading research departments from OpenAlex…</p>`;
    let inst;
    try { inst = await resolveInstitution(name, cc, domain); } catch (e) { el.innerHTML = `<h2>Departments &amp; professors</h2><div class="callout warn">Couldn't reach the research database (${esc(e.message)}). Check your internet connection.</div>`; return; }
    if (!inst.chosen) { el.innerHTML = `<h2>Departments &amp; professors</h2><div class="callout info">This institution has no research records in OpenAlex. Use the official directory links below.</div>${dirLinks(domain)}`; return; }
    const draw = async instObj => {
      const iid = instObj.id.split("/").pop();
      let dom = domain; try { if (instObj.homepage_url) dom = new URL(instObj.homepage_url).hostname.replace(/^www./, ""); } catch (e) { /* keep list domain */ }
      const [grp, sf] = await Promise.all([oa(`/authors?filter=last_known_institutions.id:${iid}&group_by=topics.subfield.id`), subfields()]);
      const byField = {};
      (grp.group_by || []).forEach(g => { const k = g.key.split("/").pop(); const s = sf[k]; if (!s) return; (byField[s.field] = byField[s.field] || []).push({ id: k, name: s.name, n: g.count }); });
      const fields = Object.entries(byField).map(([f, subs]) => ({ f, subs: subs.sort((a, b) => b.n - a.n), n: subs.reduce((x, s) => x + s.n, 0) })).sort((a, b) => b.n - a.n);
      el.innerHTML = `<h2>Departments &amp; professors</h2>
        <p class="muted small">Research departments and the researchers active in each, built from publication records for <b>${esc(instObj.display_name)}</b> (${instObj.works_count.toLocaleString()} publications). ${inst.candidates.length > 1 ? `<select id="instPick" class="small">${inst.candidates.map(c => `<option value="${c.id}"${c.id === instObj.id ? " selected" : ""}>${esc(c.display_name)}</option>`).join("")}</select>` : ""}</p>
        <div class="filters" style="margin:10px 0"><input type="search" id="profSearch" placeholder="Search a professor by name at this university…"></div>
        <div class="depts">${fields.map(F => `<details class="dept"><summary><b>${esc(F.f)}</b> <span class="muted small">${F.subs.length} departments / research groups</span></summary><div class="chips">${F.subs.map(s => `<button class="chip" data-sf="${s.id}" data-name="${esc(s.name)}">${esc(s.name)} <span>${s.n}</span></button>`).join("")}</div></details>`).join("")}</div>
        <div id="profList"></div>${dirLinks(dom)}
        <p class="small muted">Researchers include professors, lecturers, postdocs and PhD students: a high h-index and many papers usually means senior faculty. Affiliations come from recent papers and can be out of date. Emails aren't stored here; "Contact" finds the person's official university page, which is where professors list their current email.</p>`;
      const list = el.querySelector("#profList");
      const loadList = async (filter, title, page = 1) => {
        list.innerHTML = `<p class="muted">Loading…</p>`;
        try {
          const j = await oa(`/authors?filter=last_known_institutions.id:${iid}${filter}&sort=cited_by_count:desc&per-page=24&page=${page}&select=id,display_name,orcid,works_count,cited_by_count,summary_stats,topics,last_known_institutions`);
          const total = j.meta.count, pages = Math.min(Math.ceil(total / 24), 400);
          list.innerHTML = `<h3 style="margin-top:18px">${esc(title)} <span class="muted small">(${total.toLocaleString()} researchers)</span></h3>
            <div class="rows">${j.results.map(a => researcherRow(a, dom)).join("") || `<p class="muted">No researchers found.</p>`}</div>
            ${pages > 1 ? `<div class="resultbar"><button class="btn" data-pg="${page - 1}" ${page <= 1 ? "disabled" : ""}>← Previous</button><span>Page ${page} of ${pages}</span><button class="btn" data-pg="${page + 1}" ${page >= pages ? "disabled" : ""}>Next →</button></div>` : ""}`;
          list.querySelectorAll("[data-pg]").forEach(b => b.onclick = () => { loadList(filter, title, +b.dataset.pg); list.scrollIntoView({ behavior: "smooth" }); });
        } catch (e) { list.innerHTML = `<div class="callout warn">Couldn't load researchers (${esc(e.message)}).</div>`; }
      };
      el.querySelectorAll(".chip").forEach(c => c.onclick = () => { el.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); c.classList.add("on"); loadList(`,topics.subfield.id:${c.dataset.sf}`, c.dataset.name); });
      let tmr; const ps = el.querySelector("#profSearch");
      ps.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => { const v = ps.value.trim(); if (v.length >= 3) { loadList(`,display_name.search:${encodeURIComponent(v.replace(/[,:]/g, " "))}`, `Search: ${v}`); } }, 450); };
      const pick = el.querySelector("#instPick"); if (pick) pick.onchange = () => draw(inst.candidates.find(c => c.id === pick.value));
      loadList("", "Most-cited researchers");
    };
    try { await draw(inst.chosen); } catch (e) { el.innerHTML = `<h2>Departments &amp; professors</h2><div class="callout warn">Couldn't load departments (${esc(e.message)}).</div>${dirLinks(domain)}`; }
  }
  const dirLinks = domain => `<div class="links" style="margin-top:12px"><b class="small">Official directories:</b>
    <a href="${gsearch(`site:${domain} faculty directory OR "academic staff" OR "our people"`)}" target="_blank" rel="noopener noreferrer">Staff directory ↗</a>
    <a href="${gsearch(`site:${domain} departments OR faculties OR schools`)}" target="_blank" rel="noopener noreferrer">Departments list ↗</a>
    <a href="${gsearch(`site:${domain} professor email`)}" target="_blank" rel="noopener noreferrer">Professor contact pages ↗</a></div>`;

  // Find a supervisor: any research topic, any country, all universities.
  function pageSupervisors(q) {
    $app.innerHTML = `<div class="page-head"><h1>Find a professor / supervisor</h1><p>Type your research topic to find professors working on it at universities worldwide or in one country. This is useful for PhD and research scholarships (MEXT, CSC, DAAD, SINGA…) that need a supervisor's acceptance.</p></div>
      <form class="filters" id="sv"><input type="search" id="topicQ" placeholder="Research topic, e.g. “machine learning”, “plant pathology”, “Islamic finance”" autocomplete="off">
        <select id="svCc"><option value="">All countries</option>${COUNTRIES.map(c => `<option value="${c.code}"${c.code === (q.cc || "") ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></form>
      <div id="topicSug"></div><div id="svList"></div>`;
    const tq = document.getElementById("topicQ"), cc = document.getElementById("svCc"), sug = document.getElementById("topicSug"), list = document.getElementById("svList");
    let topic = q.topic ? { id: q.topic, name: q.tname || "Selected topic" } : null;
    const load = async (page = 1) => {
      if (!topic) return;
      history.replaceState(null, "", "#/supervisors?" + toQuery({ topic: topic.id, tname: topic.name, cc: cc.value }));
      list.innerHTML = `<p class="muted">Loading…</p>`;
      try {
        const j = await oa(`/authors?filter=topics.id:${topic.id}${cc.value ? `,last_known_institutions.country_code:${cc.value}` : ""}&sort=cited_by_count:desc&per-page=24&page=${page}&select=id,display_name,orcid,works_count,cited_by_count,summary_stats,topics,last_known_institutions`);
        const pages = Math.min(Math.ceil(j.meta.count / 24), 400);
        list.innerHTML = `<h2>${esc(topic.name)}${cc.value ? ` · ${esc(cname(cc.value))}` : ""} <span class="muted small">(${j.meta.count.toLocaleString()} researchers)</span></h2>
          <div class="rows">${j.results.map(a => researcherRow(a, "")).join("")}</div>
          ${pages > 1 ? `<div class="resultbar"><button class="btn" data-pg="${page - 1}" ${page <= 1 ? "disabled" : ""}>← Previous</button><span>Page ${page} of ${pages}</span><button class="btn" data-pg="${page + 1}" ${page >= pages ? "disabled" : ""}>Next →</button></div>` : ""}
          <div class="section" style="margin-top:40px"><h2>How to email a potential supervisor</h2><ol><li>Read 2–3 of their recent papers first.</li><li>Subject: “Prospective PhD student – [your topic] – [scholarship name]”.</li><li>150–200 words: who you are, the specific paper of theirs you're building on, your proposed idea in 2 sentences, and the scholarship you're applying for.</li><li>Attach your CV and a 1-page proposal. Follow up once after 10–14 days.</li></ol></div>`;
        list.querySelectorAll("[data-pg]").forEach(b => b.onclick = () => { load(+b.dataset.pg); window.scrollTo({ top: list.offsetTop - 70, behavior: "smooth" }); });
      } catch (e) { list.innerHTML = `<div class="callout warn">Couldn't load researchers (${esc(e.message)}).</div>`; }
    };
    let tmr;
    tq.oninput = () => { clearTimeout(tmr); tmr = setTimeout(async () => {
      const v = tq.value.trim(); if (v.length < 3) { sug.innerHTML = ""; return; }
      try { const j = await oa(`/topics?search=${encodeURIComponent(v)}&per-page=8&select=id,display_name,subfield,works_count`);
        sug.innerHTML = `<div class="chips">${j.results.map(t => `<button class="chip" data-t="${t.id.split("/").pop()}" data-n="${esc(t.display_name)}">${esc(t.display_name)} <span>${esc(t.subfield.display_name)}</span></button>`).join("")}</div>`;
        sug.querySelectorAll(".chip").forEach(c => c.onclick = () => { sug.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); c.classList.add("on"); topic = { id: c.dataset.t, name: c.dataset.n }; load(); });
      } catch (e) { sug.innerHTML = `<div class="callout warn">${esc(e.message)}</div>`; } }, 400); };
    cc.onchange = () => load();
    document.getElementById("sv").onsubmit = e => e.preventDefault();
    load();
  }

  function pageGuides() {
    $app.innerHTML = `<div class="page-head"><h1>Preparation guides</h1><p>Applies to every scholarship. Each scholarship page also has its own process, interview questions and tips.</p></div>
      <div class="layout"><nav class="toc">${W.GUIDES.map(g => `<a href="#g-${g.id}" data-jump>${esc(g.title)}</a>`).join("")}<a href="#g-profiles" data-jump>By scholarship type</a></nav><div>
      ${W.GUIDES.map(g => `<section class="section" id="g-${g.id}"><h2>${esc(g.title)}</h2>${g.body.map(([h, t]) => `<p><b>${esc(h)}.</b> ${esc(t)}</p>`).join("")}</section>`).join("")}
      <section class="section qa" id="g-profiles"><h2>By scholarship type</h2>${Object.values(PROFILES).map(p => `<details><summary>${esc(p.label)}</summary><p><b>Interview:</b> ${esc(p.interview.format)}</p><p><b>Tests:</b> ${esc(p.tests)}</p><p><b>Winning moves:</b> ${p.crack.map(esc).join(" · ")}</p></details>`).join("")}</section>
      </div></div>`;
    bindJumps();
  }

  function pageSaved() {
    const list = SCH.filter(s => saved.has(s.id)).sort((a, b) => (statusOf(a).sortKey || 9e15) - (statusOf(b).sortKey || 9e15));
    $app.innerHTML = `<div class="page-head"><h1>My list</h1><p>Scholarships you saved, sorted by their next deadline. Export them all to your calendar in one go.</p></div>
      ${list.length ? `<div class="resultbar"><span>${list.length} saved, sorted by next deadline</span><button class="btn" id="icsAll">📅 Export all deadlines (.ics)</button></div><div class="rows">${list.map(schCard).join("")}</div>`
        : `<div class="empty">You haven't saved any scholarships yet. Open a scholarship and press ☆ Save to track its deadline here.</div>`}`;
    const b = document.getElementById("icsAll"); if (b) b.onclick = () => downloadICS(list);
  }

  function pageUpdates() {
    const gen = UPD.generatedAt ? new Date(UPD.generatedAt) : null;
    const age = gen ? Math.round((Date.now() - gen) / DAY) : null;
    const L = Object.entries(UPD.links || {});
    const found = L.filter(([, v]) => v.deadlines && v.deadlines.length);
    $app.innerHTML = `<div class="page-head"><h1>Latest updates</h1><p>New scholarship announcements and the dates the updater found on official websites.</p></div>
      ${gen ? `<div class="callout ${age > 14 ? "warn" : "ok"}">Data last refreshed <b>${fmtDate(gen)}</b> (${age} day${age === 1 ? "" : "s"} ago). ${age > 14 ? "Run the updater to get the newest announcements." : ""}</div>` : `<div class="callout warn">No update has run yet. Run <code>update.bat</code> or <code>node scripts/update.mjs</code>.</div>`}
      <section class="section"><h2>New scholarship announcements</h2><p class="muted small">From scholarship news feeds. Verify each on the official site.</p>${feedList(60)}</section>
        <section class="section"><h2>Dates detected on official pages</h2><p class="muted small">The updater visited ${L.length} official pages: ${L.filter(([, v]) => v.ok).length} loaded and ${found.length} showed dates.</p>
          <div>${found.map(([id, v]) => SCH_BY_ID[id] ? `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><a href="#/scholarship/${id}"><b>${esc(SCH_BY_ID[id].name)}</b></a>${v.next ? ` <span class="status open">${fmtDate(new Date(v.next + "T00:00:00"))}</span>` : ""}<div class="snip">…${esc(v.deadlines[0])}…</div></div>` : "").join("") || `<p class="muted">None yet.</p>`}</div></section>
      <section class="section"><h2>How updating works</h2><ol class="steps">
        <li><b>Every page load:</b> each scholarship's status (Open / Opening soon / Closed) is recalculated against today's date from its yearly window, so the site never shows last year's status.</li>
        <li><b>The updater</b> (<code>scripts/update.mjs</code>) visits every official scholarship page, finds deadline text and dates, and checks for broken links.</li>
        <li>It also downloads the latest scholarship announcements from news feeds and refreshes the list of ${WORLD.length.toLocaleString()} world universities.</li>
        <li>Schedule it daily (Windows Task Scheduler or the included GitHub Action) to keep everything fresh automatically.</li></ol></div>`;
  }

  // Wraps every inner page: its title block moves into a landscape hero, the rest into a white page body.
  function frame() {
    if (!$app.classList.contains("inner")) return;
    const heads = [];
    for (const el of [...$app.children]) { if (el.matches(".crumbs, .page-head, .detail-head")) heads.push(el); else break; }
    const hero = document.createElement("section"); hero.className = "page-land";
    hero.innerHTML = heroScene() + '<div class="wrap page-land-inner"></div>';
    hero.querySelector("svg").setAttribute("preserveAspectRatio", "xMidYMax slice");
    heads.forEach(h => hero.lastElementChild.appendChild(h));
    const shell = document.createElement("div"); shell.className = "page-shell";
    const inner = document.createElement("div"); inner.className = "wrap page-body";
    while ($app.firstChild) inner.appendChild($app.firstChild);
    shell.appendChild(inner); $app.append(hero, shell);
  }

  function notFound() { $app.innerHTML = `<div class="empty"><h1>Not found</h1><p><a href="#/">Go home</a></p></div>`; }

  // ---------- calendar export ----------
  function downloadICS(list) {
    const pad = n => String(n).padStart(2, "0");
    const d = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}`;
    const ev = list.map(s => { const st = statusOf(s); if (!st.close) return ""; const rem = new Date(st.close - 14 * DAY);
      return `BEGIN:VEVENT\r\nUID:${s.id}-${d(st.close)}@scholarshipfinder\r\nDTSTAMP:${d(new Date())}T000000Z\r\nDTSTART;VALUE=DATE:${d(st.close)}\r\nSUMMARY:Deadline (typical): ${s.name}\r\nDESCRIPTION:Confirm the exact date at ${s.url}\r\nURL:${s.url}\r\nBEGIN:VALARM\r\nTRIGGER;VALUE=DATE-TIME:${d(rem)}T090000\r\nACTION:DISPLAY\r\nDESCRIPTION:2 weeks to ${s.name} deadline\r\nEND:VALARM\r\nEND:VEVENT\r\n`; }).join("");
    const blob = new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//ScholarshipFinder//EN\r\n${ev}END:VCALENDAR\r\n`], { type: "text/calendar" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "scholarship-deadlines.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- router ----------
  function render() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, qs] = h.split("?"); const parts = path.split("/"); const q = parseQuery(qs);
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === parts[0] || (a.dataset.nav === "countries" && parts[0] === "country") || (a.dataset.nav === "universities" && (parts[0] === "university" || parts[0] === "u")) || (a.dataset.nav === "scholarships" && parts[0] === "scholarship")));
    document.getElementById("mainnav").classList.remove("open");
    const isHome = parts[0] === ""; document.body.classList.add("on-hero"); $app.className = isHome ? "home" : "inner"; onScroll();
    if (!isHome && howObserver) { howObserver.disconnect(); howObserver = null; }
    switch (parts[0]) {
      case "": pageHome(); break;
      case "scholarships": pageScholarships(q); break;
      case "scholarship": pageScholarship(parts[1]); break;
      case "countries": pageCountries(q); break;
      case "country": pageCountry((parts[1] || "").toUpperCase(), q); break;
      case "universities": pageUniversities(q); break;
      case "university": { const u = UNI_BY_ID[parts[1]]; if (!u) return notFound(); const i = WORLD.findIndex(r => r[2] === u.domain); pageUniversity(u, i >= 0 ? WORLD[i] : null); break; }
      case "u": { const row = WORLD[+parts[1]]; if (!row) return notFound(); pageUniversity(UNI_BY_DOMAIN[row[2]], row); break; }
      case "guides": pageGuides(); break;
      case "supervisors": pageSupervisors(q); break;
      case "saved": pageSaved(); break;
      case "updates": pageUpdates(); break;
      default: notFound();
    }
    frame();
    if (!/^(scholarships|countries|universities)/.test(parts[0]) || !qs) window.scrollTo({ top: 0, behavior: "instant" });
    onScroll();
  }

  initCountrySelect(); updateSavedCount();
  const menuBtn = document.getElementById("menuBtn");
  menuBtn.onclick = () => { const o = document.getElementById("mainnav").classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); };
  function onScroll() { document.body.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  if (UPD.generatedAt) document.getElementById("footUpdated").textContent = `Data refreshed ${fmtDate(new Date(UPD.generatedAt))} · ${WORLD.length.toLocaleString()} universities · ${SCH.length} scholarships`;
  window.addEventListener("hashchange", render);
  render();
})();
