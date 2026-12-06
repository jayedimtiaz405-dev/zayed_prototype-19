/* =========================================================
   Wellness Central – script.js
   All JavaScript for the site in one file. Each section only
   runs on the page that has its elements, so the same file is
   loaded on every page.

   1. DATA            sample services and events + helpers
   2. SHARED          menu, display settings, form validation,
                      news filter, contact form, homepage events
   3. SERVICES PAGE   filter chips, search, details dialog
   4. EVENTS PAGE     month calendar, filters, grouped list
   5. BOOKING PAGE    events or 1-to-1 appointments, live summary
   6. CONFIRMATION    shows the saved booking, add to calendar
   7. EXTRAS          breathing timer (homepage)
   ========================================================= */

/* =========================================================
   1. DATA
   ========================================================= */
const CATEGORIES = {
  mental:   "Mental health",
  active:   "Physical activity",
  family:   "Family support",
  health:   "Healthy living",
  support:  "Support networks",
  money:    "Money and housing",
  learning: "Learning and skills"
};

const SERVICES = [
  { id: "talk-space", cat: "mental", name: "Talk Space drop-in",
    summary: "Speak to a trained wellbeing worker in confidence.",
    details: "A private room where you can talk through anything on your mind with a trained wellbeing worker. They can also help you find other support.",
    when: "Monday to Friday, 10am to 4pm", cost: "Free", access: "Drop in, or book a time online", who: "Adults 18+", tags: "stress anxiety worried overwhelmed low mood", appt: "wellbeing-chat" },
  { id: "therapy", cat: "mental", name: "Talking therapies (NHS)",
    summary: "Short courses of therapy for low mood, stress and anxiety.",
    details: "NHS talking therapies such as CBT, delivered at the hub. You can refer yourself without seeing a GP.",
    when: "By appointment", cost: "Free", access: "Book your first appointment online", who: "Adults 18+", tags: "stress anxiety depression low mood sleep", appt: "therapy" },
  { id: "peer-circle", cat: "mental", name: "Peer support circle",
    summary: "A weekly group run by people with lived experience.",
    details: "A relaxed group where people share what helps them. Run by trained volunteers who have their own experience of mental ill health.",
    when: "Thursdays, 6pm to 7:30pm", cost: "Free", access: "Drop in", who: "Adults 18+", tags: "stress lonely" },
  { id: "walk-talk", cat: "active", name: "Walk and Talk Group",
    summary: "Gentle 3km walks with a cuppa afterwards.",
    details: "A friendly walk around the park at a relaxed pace. Walk leaders are first-aid trained.",
    when: "Tuesdays and Saturdays, 11am", cost: "Free", access: "Drop in", who: "Everyone", tags: "stress exercise relax" },
  { id: "chair-yoga", cat: "active", name: "Chair yoga",
    summary: "Seated movement for all mobility levels.",
    details: "Stretching and strengthening done sitting down or holding a chair. Ideal if you're new to exercise or have limited mobility.",
    when: "Wednesdays, 1pm", cost: "£2", access: "Book a place", who: "Everyone", tags: "relax stress exercise" },
  { id: "exercise-referral", cat: "active", name: "Exercise on referral",
    summary: "A 12-week supported gym programme.",
    details: "A personal plan with a qualified instructor, for people with health conditions referred by their GP or nurse.",
    when: "By appointment", cost: "Reduced cost", access: "GP or nurse referral", who: "Adults 16+" },
  { id: "coffee-morning", cat: "family", name: "Parents' coffee morning",
    summary: "Meet other parents while children play.",
    details: "A play area for under-5s with toys, and a family worker available for a chat.",
    when: "Fridays, 9:30am", cost: "Free", access: "Drop in", who: "Parents and carers" },
  { id: "family-advice", cat: "family", name: "Family Hub advice",
    summary: "Help with parenting, school and childcare costs.",
    details: "Family workers can help with children's behaviour, school worries, childcare funding and more.",
    when: "Monday to Friday, 9am to 5pm", cost: "Free", access: "Book online or drop in", who: "Families", tags: "stress parenting children", appt: "family" },
  { id: "stop-smoking", cat: "health", name: "Stop smoking service",
    summary: "12 weeks of support and free nicotine replacement.",
    details: "Weekly check-ins with an adviser and free patches, gum or vape starter kits.",
    when: "By appointment", cost: "Free", access: "Book online", who: "Adults 16+", appt: "smoking" },
  { id: "health-check", cat: "health", name: "NHS Health Check",
    summary: "Free check for adults aged 40 to 74.",
    details: "A 20-minute check of blood pressure, cholesterol and lifestyle, with advice to lower your risk of heart disease and diabetes.",
    when: "Mondays, 9am to 12pm", cost: "Free", access: "Book online", who: "Adults 40 to 74", appt: "health-check" },
  { id: "carers-cafe", cat: "support", name: "Carers' Café",
    summary: "Advice and company for unpaid carers.",
    details: "Meet other carers, get advice on carers' rights and benefits, and take a break.",
    when: "Monthly, Thursday afternoons", cost: "Free", access: "Drop in", who: "Unpaid carers of any age", tags: "stress overwhelmed" },
  { id: "bereavement", cat: "support", name: "Bereavement support",
    summary: "Support after the death of someone close.",
    details: "One-to-one and group support from trained bereavement volunteers.",
    when: "By appointment", cost: "Free", access: "Book online", who: "Everyone", appt: "bereavement" },
  { id: "lgbtq", cat: "support", name: "LGBTQ+ Community Social",
    summary: "A welcoming monthly social evening.",
    details: "A friendly, alcohol-free social space for LGBTQ+ residents and friends.",
    when: "Monthly, Friday evenings", cost: "Free", access: "Drop in", who: "Adults 18+" },
  { id: "debt-advice", cat: "money", name: "Benefits and debt advice",
    summary: "Confidential help from Citizens Advice.",
    details: "Advisers can check you're getting the right benefits and help you deal with debts.",
    when: "Tuesdays and Thursdays, 10am to 3pm", cost: "Free", access: "Book online", who: "Everyone", tags: "stress money worries bills", appt: "money" },
  { id: "warm-homes", cat: "money", name: "Warm Homes advice",
    summary: "Help with energy bills and a warmer home.",
    details: "Advice on energy grants, switching tariffs and simple ways to keep warm for less.",
    when: "Wednesdays, 10am to 1pm", cost: "Free", access: "Drop in", who: "Everyone" },
  { id: "getting-online", cat: "learning", name: "Getting Online",
    summary: "One-to-one help with phones, tablets and email.",
    details: "Patient, jargon-free help from digital volunteers. Bring your own device or borrow one of ours.",
    when: "Weekly drop-in", cost: "Free", access: "Book a place", who: "Everyone" },
  { id: "english-club", cat: "learning", name: "English conversation club",
    summary: "Practise speaking English in a relaxed group.",
    details: "Informal conversation practice for people learning English. All levels welcome.",
    when: "Mondays, 6pm", cost: "Free", access: "Drop in", who: "Adults 16+" }
];

function inDays(days, h, m) {
  const d = new Date();
  d.setHours(h, m, 0, 0);
  d.setDate(d.getDate() + days);
  // The hub is closed on Sundays and bank holidays (Christmas, Boxing Day, New Year's Day),
  // so move an event to the next open day
  function closed(x) {
    const md = (x.getMonth() + 1) + "-" + x.getDate();
    return x.getDay() === 0 || md === "12-25" || md === "12-26" || md === "1-1";
  }
  while (closed(d)) { d.setDate(d.getDate() + 1); }
  return d;
}

const EVENTS = [
  { id: "mindful", cat: "mental", title: "Mindful Mornings", date: inDays(2, 10, 0), mins: 60, place: "Main Hall", spaces: 12, cost: "Free", stepFree: true,
    desc: "A gentle introduction to mindfulness and breathing. No experience needed." },
  { id: "walk", cat: "active", title: "Walk and Talk", date: inDays(2, 11, 0), mins: 90, place: "Hub entrance", spaces: 20, cost: "Free", stepFree: false,
    desc: "A relaxed 3km walk around the park, then tea and a chat." },
  { id: "digital", cat: "learning", title: "Getting Online drop-in", date: inDays(3, 14, 0), mins: 120, place: "IT Suite", spaces: 6, cost: "Free", stepFree: true,
    desc: "Help with phones, tablets, email and booking appointments online." },
  { id: "parents", cat: "family", title: "Parents' Coffee Morning", date: inDays(9, 9, 30), mins: 120, place: "Family Room", spaces: 3, cost: "Free", stepFree: true,
    desc: "Meet other parents and carers. Play area for under-5s." },
  { id: "chair-yoga", cat: "active", title: "Chair Yoga for Beginners", date: inDays(10, 13, 0), mins: 45, place: "Studio 1", spaces: 2, cost: "£2", stepFree: true,
    desc: "Seated stretches suitable for all ages and mobility levels." },
  { id: "anxiety", cat: "mental", title: "Understanding Anxiety", date: inDays(14, 18, 0), mins: 90, place: "Room 2", spaces: 15, cost: "Free", stepFree: true,
    desc: "A counsellor-led workshop with practical ways to manage anxiety." },
  { id: "cook", cat: "health", title: "Cook Together on a Budget", date: inDays(16, 17, 30), mins: 120, place: "Community Kitchen", spaces: 10, cost: "£3", stepFree: true,
    desc: "Cook and share healthy meals for under £2 a portion." },
  { id: "carers", cat: "support", title: "Carers' Café", date: inDays(16, 14, 0), mins: 120, place: "Hub Café", spaces: 18, cost: "Free", stepFree: true,
    desc: "A relaxed space for unpaid carers to share and get advice." },
  { id: "dads", cat: "family", title: "Dads' and Kids' Club", date: inDays(20, 10, 0), mins: 120, place: "Main Hall", spaces: 14, cost: "Free", stepFree: true,
    desc: "Games and crafts for dads, male carers and children aged 2 to 11." },
  { id: "money-clinic", cat: "money", title: "Energy Bills Clinic", date: inDays(24, 10, 0), mins: 180, place: "Room 1", spaces: 9, cost: "Free", stepFree: true,
    desc: "Bring a recent bill and get one-to-one advice on cutting costs." },
  { id: "lgbtq", cat: "support", title: "LGBTQ+ Community Social", date: inDays(27, 19, 0), mins: 120, place: "Hub Café", spaces: 30, cost: "Free", stepFree: true,
    desc: "A welcoming social evening for LGBTQ+ residents and friends." },
  { id: "swim", cat: "active", title: "Over-50s Swim", date: inDays(30, 10, 0), mins: 60, place: "Leisure Centre Pool", spaces: 0, cost: "£2.50", stepFree: true,
    desc: "Quiet lane swimming with changing support available." },
  { id: "lunch-relax", cat: "mental", title: "Lunchtime Relax (online)", date: inDays(6, 12, 30), mins: 20, place: "Online – link sent by email", spaces: 40, cost: "Free", stepFree: true, online: true,
    desc: "A guided 20-minute relaxation you can join from your phone on a lunch break." },
  { id: "stress-less", cat: "mental", title: "Stress Less for Busy Parents", date: inDays(9, 19, 30), mins: 60, place: "Room 2", spaces: 12, cost: "Free", stepFree: true, creche: true,
    desc: "Practical ways to manage stress when work and family pull you in every direction. Free crèche available." },
  { id: "sleep", cat: "health", title: "Sleep Better Session", date: inDays(17, 20, 0), mins: 45, place: "Online – link sent by email", spaces: 50, cost: "Free", stepFree: true, online: true,
    desc: "Simple, evidence-based tips from an NHS wellbeing practitioner to help you sleep better." },
  { id: "family-yoga", cat: "family", title: "Family Yoga", date: inDays(23, 10, 30), mins: 45, place: "Studio 1", spaces: 8, cost: "£2", stepFree: true,
    desc: "Fun, gentle yoga for parents and children aged 5 to 12 together." }
];

/* One-to-one appointments people can book online (no phone call needed) */
const APPOINTMENTS = {
  "wellbeing-chat": { name: "Wellbeing chat with a support worker", mins: 30 },
  "therapy":        { name: "Talking therapies – first appointment", mins: 45 },
  "family":         { name: "Family Hub advice", mins: 30 },
  "smoking":        { name: "Stop smoking – first appointment", mins: 30 },
  "health-check":   { name: "NHS Health Check", mins: 20 },
  "bereavement":    { name: "Bereavement support", mins: 45 },
  "money":          { name: "Benefits and debt advice", mins: 45 }
};

/* Appointment times for a given day. Some are marked as taken so the
   prototype looks realistic; the same day + service always gives the same result. */
function appointmentSlots(day, apptId) {
  const dow = day.getDay();                  // 0 = Sunday, 3 = Wednesday, 6 = Saturday
  if (dow === 0) { return []; }              // closed on Sundays
  let times = dow === 6 ? ["10:00", "10:45", "11:30", "12:15"]
                        : ["09:30", "10:30", "11:30", "13:00", "14:00", "15:00", "16:00"];
  if (dow === 3) { times = times.concat(["17:30", "18:30", "19:15"]); }   // late opening on Wednesdays
  const seed = day.getDate() + apptId.length * 7;
  return times.map(function (t, i) { return { time: t, taken: (seed + i * 3) % 5 === 0 }; });
}
/* Where an appointment happens, in plain words */
function apptPlace(mode) {
  if (mode === "Phone call") { return "We'll phone you on the number you gave"; }
  if (mode === "Video call") { return "Online – video link sent by email"; }
  return "Wellness Central, 12 Park Lane, Coventry";
}
function fmtSlot(t) {
  const parts = t.split(":");
  const d = new Date(); d.setHours(+parts[0], +parts[1], 0, 0);
  return fmtTime(d);
}

/* ---------- Small shared helpers ---------- */
function findEvent(id) { return EVENTS.find(function (e) { return e.id === id; }); }
function fmtDate(d) { return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); }
function fmtTime(d) { return d.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", ""); }
function fmtMins(m) { return m < 60 ? m + " min" : (m / 60) + (m === 60 ? " hour" : " hours"); }
function sameDay(a, b) { return a.toDateString() === b.toDateString(); }

/* Escapes text before it is inserted as HTML (prevents injection) */
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* =========================================================
   2. SHARED (every page)
   ========================================================= */
/* ---------- 2. Form validation helper ----------
   Shows each error beside its field AND in a summary box
   at the top of the form (GOV.UK Design System pattern). */
const Validate = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[0-9+\s()-]{10,}$/,

  /* rules: [{ id, msg, type }]  type: "email" | "phone" (optional) | "check" */
  run: function (rules) {
    const errors = [];
    rules.forEach(function (r) {
      const el = document.getElementById(r.id);
      const errEl = document.getElementById(r.id + "-err");
      let ok;
      if (r.type === "check") { ok = el.checked; }
      else {
        const v = el.value.trim();
        if (r.type === "phone") { ok = v === "" || Validate.phone.test(v); }
        else if (r.type === "email") { ok = Validate.email.test(v); }
        else { ok = v !== ""; }
      }
      el.setAttribute("aria-invalid", String(!ok));
      if (errEl) { errEl.textContent = ok ? "" : "Error: " + r.msg; }
      if (!ok) { errors.push(r); }
    });
    return errors;
  },

  summary: function (box, errors) {
    if (!errors.length) { box.hidden = true; box.innerHTML = ""; return; }
    box.innerHTML = "<h2>There is a problem</h2><p style=\"margin:0 0 0.5rem;\">Fix the " + (errors.length === 1 ? "item" : errors.length + " items") + " below, then try again. Select one to go straight to it.</p><ul>" + errors.map(function (e) {
      return '<li><a href="#' + e.id + '">' + esc(e.msg) + "</a></li>";
    }).join("") + "</ul>";
    box.hidden = false;
    box.focus();
    box.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        document.getElementById(a.hash.slice(1)).focus();
      });
    });
  }
};

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 0. Mobile "Menu" button ---------- */
  const navBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (navBtn && nav) {
    navBtn.addEventListener("click", function () {
      const open = navBtn.getAttribute("aria-expanded") === "true";
      navBtn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        navBtn.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
        navBtn.focus();
      }
    });
  }

  /* ---------- 1. Display settings ---------- */
  const menuBtn = document.getElementById("display-btn");
  const panel = document.getElementById("display-panel");
  const switches = document.querySelectorAll(".switch[data-setting]");

  function setSetting(name, on) {
    document.documentElement.classList.toggle(name, on);
    const sw = document.querySelector('.switch[data-setting="' + name + '"]');
    if (sw) { sw.setAttribute("aria-checked", String(on)); }
    try { localStorage.setItem("wc-" + name, on ? "1" : "0"); } catch (e) { /* storage blocked */ }
  }

  switches.forEach(function (sw) {
    const name = sw.dataset.setting;
    let saved = "0";
    try { saved = localStorage.getItem("wc-" + name) || "0"; } catch (e) { /* ignore */ }
    setSetting(name, saved === "1");
    sw.addEventListener("click", function () {
      setSetting(name, sw.getAttribute("aria-checked") !== "true");
    });
  });

  function closePanel(returnFocus) {
    panel.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    if (returnFocus) { menuBtn.focus(); }
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      if (open) { closePanel(false); return; }
      panel.hidden = false;
      menuBtn.setAttribute("aria-expanded", "true");
      panel.querySelector(".switch").focus();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { closePanel(true); }
    });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !menuBtn.contains(e.target)) { closePanel(false); }
    });
  }

  /* ---------- 3. News read more ---------- */
  document.querySelectorAll("[data-more]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const more = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      more.hidden = open;
      btn.setAttribute("aria-expanded", String(!open));
      btn.textContent = open ? "Read the full story" : "Show less";
    });
  });

  /* News topic chips */
  const newsChips = document.querySelectorAll("[data-topic]");
  newsChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      newsChips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      let shown = 0;
      document.querySelectorAll("[data-kind]").forEach(function (item) {
        const show = chip.dataset.topic === "all" || item.dataset.kind === chip.dataset.topic;
        item.hidden = !show;
        if (show) { shown++; }
      });
      document.getElementById("news-status").textContent = "Showing " + shown + (shown === 1 ? " item" : " items");
    });
  });

  /* ---------- 4. Contact form ---------- */
  const contact = document.getElementById("contact-form");
  if (contact) {
    contact.addEventListener("submit", function (e) {
      e.preventDefault();
      const errors = Validate.run([
        { id: "c-name", msg: "Enter your name, for example, Sarah Ahmed" },
        { id: "c-email", msg: "Enter your email address in the correct format, for example, sarah@example.com", type: "email" },
        { id: "c-reply", msg: "Choose how you'd like us to reply: email, text message or phone call" },
        { id: "c-msg", msg: "Write your message, for example, which service you're interested in or your question" }
      ]);
      Validate.summary(document.getElementById("contact-errors"), errors);
      if (!errors.length) {
        contact.hidden = true;
        const thanks = document.getElementById("contact-thanks");
        thanks.hidden = false;
        thanks.focus();
      }
    });
  }

  /* ---------- 5. Homepage: this week's events ---------- */
  const home = document.getElementById("home-events");
  if (home && typeof EVENTS !== "undefined") {
    const soon = EVENTS.filter(function (e) { return e.spaces > 0; })
      .sort(function (a, b) { return a.date - b.date; }).slice(0, 3);
    home.innerHTML = soon.map(function (ev) {
      return '<article class="card cat-' + ev.cat + '">' +
        '<span class="pill">' + CATEGORIES[ev.cat] + "</span>" +
        "<h3>" + esc(ev.title) + "</h3>" +
        "<p><strong>" + fmtDate(ev.date) + "</strong>, " + fmtTime(ev.date) + "<br>" + esc(ev.place) + "</p>" +
        '<div class="card-foot"><span class="pill ' + (ev.cost === "Free" ? "free" : "cost") + '">' + ev.cost + "</span>" +
        '<a class="btn btn-sm" href="booking.html?event=' + ev.id + '">Book<span class="sr-only"> ' + esc(ev.title) + "</span></a></div>" +
        "</article>";
    }).join("");
  }
});

/* =========================================================
   3. SERVICES PAGE (services.html)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const list = document.getElementById("service-list");
  const chipBox = document.getElementById("service-chips");
  const search = document.getElementById("service-search");
  const status = document.getElementById("service-status");
  const dialog = document.getElementById("service-dialog");
  if (!list) { return; }          // only run on services.html
  let activeCat = "all";

  // Allow links like services.html?cat=mental from the homepage
  const fromUrl = new URLSearchParams(location.search).get("cat");
  if (fromUrl && CATEGORIES[fromUrl]) { activeCat = fromUrl; }
  // ...and links like services.html?q=stress fill in the search box
  const qFromUrl = new URLSearchParams(location.search).get("q");
  if (qFromUrl) { search.value = qFromUrl; }

  /* Build one chip per category (plus "All") */
  const chipData = [["all", "All services"]].concat(Object.entries(CATEGORIES));
  chipData.forEach(function (c) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.dataset.cat = c[0];
    b.textContent = c[1];
    b.setAttribute("aria-pressed", String(c[0] === activeCat));
    b.addEventListener("click", function () {
      activeCat = c[0];
      chipBox.querySelectorAll(".chip").forEach(function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
      render();
    });
    chipBox.appendChild(b);
  });

  function render() {
    const term = search.value.trim().toLowerCase();
    const results = SERVICES.filter(function (s) {
      if (activeCat !== "all" && s.cat !== activeCat) { return false; }
      if (!term) { return true; }
      return (s.name + " " + s.summary + " " + s.details + " " + CATEGORIES[s.cat] + " " + (s.tags || "")).toLowerCase().includes(term);
    });

    if (!results.length) {
      list.innerHTML = '<div class="empty" style="grid-column:1/-1;"><strong>No services found.</strong>' +
        '<p style="margin:0 0 0.75rem;">Try another search term or choose a different category. ' +
        'Not sure what you need? <a href="contact.html">Ask us</a> and we\'ll point you in the right direction.</p>' +
        '<button type="button" class="btn btn-sm" data-reset>Show all services</button></div>';
    } else {
      list.innerHTML = results.map(function (s) {
        return '<article class="card cat-' + s.cat + '">' +
          '<span class="pill">' + CATEGORIES[s.cat] + "</span>" +
          "<h3>" + esc(s.name) + "</h3>" +
          "<p>" + esc(s.summary) + "</p>" +
          '<p><strong>When:</strong> ' + esc(s.when) + "</p>" +
          '<div class="card-foot">' +
          '<span class="pill ' + (s.cost === "Free" ? "free" : "cost") + '">' + esc(s.cost) + "</span>" +
          '<button type="button" class="btn btn-sm btn-ghost" data-open="' + s.id + '">Details<span class="sr-only"> about ' + esc(s.name) + "</span></button>" +
          "</div></article>";
      }).join("");
    }

    // Tell the user what the filters did (visibility of system status)
    let msg;
    if (!results.length) { msg = "0 services found"; }
    else if (activeCat === "all" && !term) { msg = "Showing all " + results.length + " services"; }
    else { msg = results.length + (results.length === 1 ? " service" : " services") + " found"; }
    if (activeCat !== "all") { msg += " in " + CATEGORIES[activeCat]; }
    if (term) { msg += ' for "' + search.value.trim() + '"'; }
    status.textContent = msg;
  }

  /* "Show all services" button in the empty message clears the search and filters */
  list.addEventListener("click", function (e) {
    if (!e.target.closest("[data-reset]")) { return; }
    search.value = "";
    activeCat = "all";
    chipBox.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.cat === "all")); });
    render();
    search.focus();
  });

  /* Open the details dialog (event delegation – one listener for all cards) */
  let lastTrigger = null;
  list.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-open]");
    if (!btn) { return; }
    const s = SERVICES.find(function (x) { return x.id === btn.dataset.open; });
    lastTrigger = btn;

    document.getElementById("dlg-title").textContent = s.name;
    document.getElementById("dlg-cat").textContent = CATEGORIES[s.cat];
    document.getElementById("dlg-details").textContent = s.details;
    document.getElementById("dlg-facts").innerHTML =
      "<dt>When</dt><dd>" + esc(s.when) + "</dd>" +
      "<dt>Cost</dt><dd>" + esc(s.cost) + "</dd>" +
      "<dt>How to access</dt><dd>" + esc(s.access) + "</dd>" +
      "<dt>Who it's for</dt><dd>" + esc(s.who) + "</dd>";

    // Link to a related event if one exists in the same category
    // Services with online appointments get a "Book online" button – no phone call needed
    const related = EVENTS.find(function (ev) { return ev.cat === s.cat && ev.spaces > 0; });
    const relBox = document.getElementById("dlg-related");
    let buttons = "";
    if (s.appt) {
      buttons += '<a class="btn btn-sm btn-coral" href="booking.html?type=appointment&amp;service=' + s.appt + '">Book an appointment online</a> ';
    }
    if (related) {
      buttons += '<a class="btn btn-sm" href="booking.html?event=' + related.id + '">Book: ' + esc(related.title) + "</a>";
    }
    relBox.innerHTML = buttons;

    dialog.showModal();   // native modal: traps focus and closes with Escape
  });

  dialog.querySelector(".close-btn").addEventListener("click", function () { dialog.close(); });
  // Click on the dark backdrop closes the dialog
  dialog.addEventListener("click", function (e) { if (e.target === dialog) { dialog.close(); } });
  // Return focus to the button that opened it
  dialog.addEventListener("close", function () { if (lastTrigger) { lastTrigger.focus(); } });

  search.addEventListener("input", render);
  render();
});

/* =========================================================
   4. EVENTS PAGE (events.html)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const calBody = document.getElementById("cal-body");
  const list = document.getElementById("event-list");
  const typeSel = document.getElementById("event-type");
  const status = document.getElementById("event-status");
  if (!calBody) { return; }        // only run on events.html

  const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  let selected = null;                 // a Date, or null for "all dates"
  const events = EVENTS.slice().sort(function (a, b) { return a.date - b.date; });

  // The calendar opens on the month of the next event and can move between
  // this month and the month of the last event
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const firstMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastEv = events[events.length - 1].date;
  const lastMonth = new Date(lastEv.getFullYear(), lastEv.getMonth() + 1, 1);   // one month past the last event
  let view = new Date(events[0].date.getFullYear(), events[0].date.getMonth(), 1);

  /* Fill the type dropdown */
  Object.entries(CATEGORIES).forEach(function (c) {
    const o = document.createElement("option");
    o.value = c[0]; o.textContent = c[1];
    typeSel.appendChild(o);
  });
  const typeFromUrl = new URLSearchParams(location.search).get("type");
  if (typeFromUrl && CATEGORIES[typeFromUrl]) { typeSel.value = typeFromUrl; }

  const fEvening = document.getElementById("f-evening");
  const fShort = document.getElementById("f-short");
  const fOnline = document.getElementById("f-online");
  function fitsDay(ev) {
    const day = ev.date.getDay();
    if (fEvening.checked && !(ev.date.getHours() >= 17 || day === 0 || day === 6)) { return false; }
    if (fShort.checked && ev.mins >= 60) { return false; }
    if (fOnline.checked && !ev.online) { return false; }
    return true;
  }
  // Type + "fits around my day" filters together (used by the list and the calendar)
  function fitsFilters(ev) {
    if (typeSel.value !== "all" && ev.cat !== typeSel.value) { return false; }
    return fitsDay(ev);
  }
  function update() { buildCalendar(); render(); }
  [fEvening, fShort, fOnline].forEach(function (c) { c.addEventListener("change", update); });

  /* ---------- Month calendar ---------- */
  function buildCalendar() {
    document.getElementById("cal-title").textContent = MONTHS[view.getMonth()] + " " + view.getFullYear();
    document.getElementById("cal-prev").disabled = view <= firstMonth;
    document.getElementById("cal-next").disabled = view >= lastMonth;
    calBody.innerHTML = "";

    const year = view.getFullYear(), month = view.getMonth();
    const offset = (new Date(year, month, 1).getDay() + 6) % 7;   // Monday is the first column (UK)
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let row = document.createElement("tr");
    for (let i = 0; i < offset; i++) { row.appendChild(document.createElement("td")); }

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      const count = events.filter(function (e) { return sameDay(e.date, d) && fitsFilters(e); }).length;
      const cell = document.createElement("td");

      if (count && d >= today) {
        // Days with events are real buttons, so they work with a keyboard and screen readers
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = '<span class="cal-num">' + day + '</span><span class="cal-dot" aria-hidden="true"></span>';
        b.setAttribute("aria-label", fmtDate(d) + ", " + count + (count === 1 ? " event" : " events"));
        b.setAttribute("aria-pressed", String(selected !== null && sameDay(selected, d)));
        b.dataset.day = day;
        b.addEventListener("click", function () {
          selected = selected && sameDay(selected, d) ? null : d;   // click again to unselect
          buildCalendar();
          render();
          calBody.querySelector('[data-day="' + day + '"]').focus();
        });
        cell.appendChild(b);
      } else {
        const span = document.createElement("span");
        span.textContent = day;
        if (d < today) { span.className = "past"; }
        cell.appendChild(span);
      }
      if (sameDay(d, today)) { cell.classList.add("today"); }
      row.appendChild(cell);
      if ((offset + day) % 7 === 0) { calBody.appendChild(row); row = document.createElement("tr"); }
    }
    if (row.children.length) { calBody.appendChild(row); }

    const any = events.some(function (e) { return e.date.getMonth() === month && e.date.getFullYear() === year && fitsFilters(e); });
    document.querySelector(".calendar-key").lastChild.textContent = any
      ? " Days with a dot have events. Select one to see them."
      : " No events added for this month yet. Check back soon.";
  }

  document.getElementById("cal-prev").addEventListener("click", function () {
    view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
    buildCalendar();
  });
  document.getElementById("cal-next").addEventListener("click", function () {
    view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
    buildCalendar();
  });
  document.getElementById("clear-day").addEventListener("click", function () {
    selected = null;
    buildCalendar();
    render();
  });

  /* ---------- Event list grouped by day ---------- */
  function eventHTML(ev) {
    const end = new Date(ev.date.getTime() + ev.mins * 60000);
    const shortDate = ev.date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
    let spaces, action;
    if (ev.spaces === 0) {
      spaces = '<span class="low">Fully booked</span>';
      action = '<a class="btn btn-sm btn-ghost" href="contact.html">Join waiting list</a>';
    } else {
      spaces = ev.spaces <= 3 ? '<span class="low">Only ' + ev.spaces + " left</span>" : ev.spaces + " places left";
      action = '<a class="btn btn-sm btn-coral" href="booking.html?event=' + ev.id + '">Book<span class="sr-only"> ' + esc(ev.title) + "</span></a>";
    }
    // The key facts are always visible; the longer description opens with "View details"
    return '<article class="event-row">' +
      '<div class="date-badge" aria-hidden="true"><span class="d">' + ev.date.getDate() + '</span><span class="m">' +
        ev.date.toLocaleDateString("en-GB", { month: "short" }) + "</span></div>" +
      "<div><h3>" + esc(ev.title) + "</h3>" +
      '<dl class="event-facts">' +
        "<div><dt>Date</dt><dd>" + shortDate + "</dd></div>" +
        "<div><dt>Time</dt><dd>" + fmtTime(ev.date) + " – " + fmtTime(end) + "</dd></div>" +
        "<div><dt>Where</dt><dd>" + esc(ev.place) + "</dd></div>" +
        "<div><dt>Cost</dt><dd>" + esc(ev.cost) + "</dd></div>" +
      "</dl>" +
      '<div class="event-meta"><span class="pill">' + CATEGORIES[ev.cat] + "</span>" +
      (ev.stepFree && !ev.online ? '<span class="pill">Step-free</span>' : "") +
      (ev.online ? '<span class="pill">Online</span>' : "") +
      (ev.creche ? '<span class="pill">Free crèche</span>' : "") + "</div>" +
      '<div class="event-details" id="details-' + ev.id + '" hidden>' +
        "<p>" + esc(ev.desc) + "</p>" +
        "<p>Length: " + fmtMins(ev.mins) + ". " + (ev.stepFree ? "Step-free access." : "Not step-free.") + "</p>" +
      "</div>" +
      '<div class="event-actions">' +
        '<button type="button" class="btn btn-sm btn-ghost" aria-expanded="false" aria-controls="details-' + ev.id + '">' +
          'View details<span class="sr-only"> of ' + esc(ev.title) + "</span></button>" +
        action + "<span>" + spaces + "</span></div>" +
      "</div></article>";
  }

  // "View details" opens and closes the description under each event
  list.addEventListener("click", function (e) {
    const btn = e.target.closest("button[aria-controls^='details-']");
    if (!btn) { return; }
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    btn.firstChild.textContent = open ? "View details" : "Hide details";
  });

  function render() {
    const results = events.filter(function (ev) {
      if (selected && !sameDay(ev.date, selected)) { return false; }
      return fitsFilters(ev);
    });
    document.getElementById("clear-day").hidden = !selected;

    if (!results.length) {
      list.innerHTML = '<div class="empty"><strong>No events found.</strong>Try another date, choose "All types", or untick some of the "Fits around my day" boxes.</div>';
    } else {
      // Group into days
      const groups = [];
      results.forEach(function (ev) {
        const last = groups[groups.length - 1];
        if (last && sameDay(last.day, ev.date)) { last.items.push(ev); }
        else { groups.push({ day: ev.date, items: [ev] }); }
      });
      list.innerHTML = groups.map(function (g) {
        return '<section class="day-group"><h2>' + fmtDate(g.day) + "</h2>" +
          g.items.map(eventHTML).join("") + "</section>";
      }).join("");
    }

    status.textContent = "Showing " + results.length + (results.length === 1 ? " event" : " events") +
      (selected ? " on " + fmtDate(selected) : "") +
      (typeSel.value !== "all" ? " in " + CATEGORIES[typeSel.value] : "");
  }

  typeSel.addEventListener("change", update);
  update();
});

/* =========================================================
   5. BOOKING PAGE (booking.html)
   Two kinds of booking on one page:
   - a group or event (choose event + number of places)
   - a one-to-one appointment (type, how to meet, day, time)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("booking-form");
  if (!form) { return; }

  const params = new URLSearchParams(location.search);
  const sel = document.getElementById("b-event");
  const people = document.getElementById("b-places");
  const errorBox = document.getElementById("booking-errors");
  const eventBlock = document.getElementById("event-block");
  const apptBlock = document.getElementById("appt-block");
  const apptSel = document.getElementById("a-service");
  const dateRow = document.getElementById("a-dates");
  const timeBox = document.getElementById("a-times");

  let apptDay = null;     // chosen Date for an appointment
  let apptTime = "";      // chosen time, e.g. "18:30"

  function bookingType() {
    return form.querySelector('input[name="btype"]:checked').value;
  }

  /* ---------- Event or appointment? ---------- */
  function showType() {
    const isAppt = bookingType() === "appointment";
    eventBlock.hidden = isAppt;
    apptBlock.hidden = !isAppt;
    Validate.summary(errorBox, []);
    updateTicket();
  }
  form.querySelectorAll('input[name="btype"]').forEach(function (r) {
    r.addEventListener("change", showType);
  });

  /* ---------- Event dropdown, grouped by date ---------- */
  const bookable = EVENTS.filter(function (e) { return e.spaces > 0; })
    .sort(function (a, b) { return a.date - b.date; });
  let group = null, lastDay = "";
  bookable.forEach(function (ev) {
    const day = fmtDate(ev.date);
    if (day !== lastDay) {
      group = document.createElement("optgroup");
      group.label = day;
      sel.appendChild(group);
      lastDay = day;
    }
    const o = document.createElement("option");
    o.value = ev.id;
    o.textContent = fmtTime(ev.date) + " – " + ev.title + " (" + ev.cost + ")";
    group.appendChild(o);
  });

  const pre = params.get("event");
  if (pre && findEvent(pre) && findEvent(pre).spaces > 0) { sel.value = pre; }

  function maxPlaces() {
    const ev = findEvent(sel.value);
    return ev ? Math.min(4, ev.spaces) : 4;
  }

  /* ---------- Places stepper (−/+ buttons) ---------- */
  function setPlaces(n) {
    n = Math.max(1, Math.min(maxPlaces(), n));
    people.value = n;
    updateTicket();
  }
  document.getElementById("minus").addEventListener("click", function () { setPlaces(parseInt(people.value, 10) - 1); });
  document.getElementById("plus").addEventListener("click", function () { setPlaces(parseInt(people.value, 10) + 1); });
  people.addEventListener("change", function () { setPlaces(parseInt(people.value, 10) || 1); });
  sel.addEventListener("change", function () { setPlaces(parseInt(people.value, 10)); });

  /* ---------- Appointments ---------- */
  Object.keys(APPOINTMENTS).forEach(function (id) {
    const o = document.createElement("option");
    o.value = id;
    o.textContent = APPOINTMENTS[id].name + " (" + APPOINTMENTS[id].mins + " min)";
    apptSel.appendChild(o);
  });

  // Day buttons for the next 10 opening days
  function buildDays() {
    dateRow.innerHTML = "";
    let added = 0;
    for (let i = 1; added < 10 && i < 20; i++) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() + i);
      if (d.getDay() === 0) { continue; }   // closed Sundays
      added++;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "has-events";
      b.innerHTML = '<span class="dow">' + d.toLocaleDateString("en-GB", { weekday: "short" }) +
        '</span><span class="num">' + d.getDate() + '</span><span class="cnt">' +
        d.toLocaleDateString("en-GB", { month: "short" }) + "</span>";
      b.setAttribute("aria-label", fmtDate(d));
      b.setAttribute("aria-pressed", String(apptDay !== null && sameDay(apptDay, d)));
      b.addEventListener("click", function () {
        apptDay = d;
        apptTime = "";
        buildDays();
        buildTimes();
        updateTicket();
        dateRow.querySelector('[aria-pressed="true"]').focus();
      });
      dateRow.appendChild(b);
    }
  }

  // Time slots are real radio buttons, so they work with a keyboard and screen readers
  function buildTimes() {
    if (!apptSel.value || !apptDay) {
      timeBox.innerHTML = '<p class="hint">Choose a type of appointment and a day first.</p>';
      return;
    }
    const slots = appointmentSlots(apptDay, apptSel.value);
    timeBox.innerHTML = slots.map(function (s, i) {
      const id = "slot-" + i;
      return '<label class="slot' + (s.taken ? " taken" : "") + '" for="' + id + '">' +
        '<input type="radio" name="atime" id="' + id + '" value="' + s.time + '"' +
        (s.taken ? " disabled" : "") + (s.time === apptTime ? " checked" : "") + ">" +
        "<span>" + fmtSlot(s.time) + (s.taken ? '<span class="sr-only"> (taken)</span>' : "") + "</span></label>";
    }).join("");
    timeBox.querySelectorAll('input[name="atime"]').forEach(function (r) {
      r.addEventListener("change", function () {
        apptTime = r.value;
        document.getElementById("a-time-err").textContent = "";
        updateTicket();
      });
    });
  }

  apptSel.addEventListener("change", function () { apptTime = ""; buildTimes(); updateTicket(); });
  form.querySelectorAll('input[name="amode"]').forEach(function (r) { r.addEventListener("change", updateTicket); });

  function apptMode() { return form.querySelector('input[name="amode"]:checked').value; }

  function apptDateTime() {
    if (!apptDay || !apptTime) { return null; }
    const d = new Date(apptDay);
    const p = apptTime.split(":");
    d.setHours(+p[0], +p[1], 0, 0);
    return d;
  }

  /* ---------- Live summary ("ticket") ---------- */
  function updateTicket() {
    const isAppt = bookingType() === "appointment";
    document.querySelectorAll(".t-places-row").forEach(function (el) { el.hidden = isAppt; });
    document.getElementById("t-what").textContent = isAppt ? "Appointment" : "Event";

    if (isAppt) {
      const a = APPOINTMENTS[apptSel.value];
      const when = apptDateTime();
      document.getElementById("t-event").textContent = a ? a.name : "Not chosen yet";
      document.getElementById("t-when").textContent = when ? fmtDate(when) + ", " + fmtTime(when)
        : (apptDay ? fmtDate(apptDay) + ", choose a time" : "–");
      document.getElementById("t-where").textContent = apptPlace(apptMode());
      document.getElementById("t-cost").textContent = a ? "Free" : "–";
      return;
    }

    const ev = findEvent(sel.value);
    document.getElementById("b-places-hint").textContent = "Up to " + maxPlaces() + " places for this event.";
    document.getElementById("t-event").textContent = ev ? ev.title : "Not chosen yet";
    document.getElementById("t-when").textContent = ev ? fmtDate(ev.date) + ", " + fmtTime(ev.date) : "–";
    document.getElementById("t-where").textContent = ev ? ev.place : "–";
    document.getElementById("t-places").textContent = people.value;

    let total = "–";
    if (ev) {
      if (ev.cost === "Free") { total = "Free"; }
      else {
        const price = parseFloat(ev.cost.replace("£", ""));
        total = "£" + (price * parseInt(people.value, 10)).toFixed(2) + " (pay on the day)";
      }
    }
    document.getElementById("t-cost").textContent = total;
    document.getElementById("event-extra").textContent = ev
      ? ev.desc + " " + (ev.stepFree ? "Step-free access." : "This event is not step-free.") : "";
  }

  /* ---------- Coming from a link (e.g. ?type=appointment&service=money) ---------- */
  if (params.get("type") === "appointment" || params.get("service")) {
    form.querySelector('input[name="btype"][value="appointment"]').checked = true;
    if (APPOINTMENTS[params.get("service")]) { apptSel.value = params.get("service"); }
  }

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const isAppt = bookingType() === "appointment";
    let errors = [];

    if (isAppt) {
      errors = Validate.run([{ id: "a-service", msg: "Choose the type of appointment you need from the list, for example, Wellbeing chat with a support worker" }]);
      const timeErr = document.getElementById("a-time-err");
      if (!apptDateTime()) {
        const msg = apptDay ? "Choose a time for your appointment. Times that are crossed out are already taken" : "Choose a day for your appointment, then choose a time";
        errors.push({ id: "a-time-field", msg: msg });
        timeErr.textContent = "Error: " + msg;
      } else {
        timeErr.textContent = "";
      }
    } else {
      errors = Validate.run([{ id: "b-event", msg: "Choose the event you want to book from the list in step 2" }]);
    }

    const rules = [
      { id: "b-name", msg: "Enter your full name, for example, Sarah Ahmed" },
      { id: "b-email", msg: "Enter your email address in the correct format, for example, sarah@example.com", type: "email" },
      { id: "b-phone", msg: "Enter a phone number with at least 10 digits, for example, 07700 900123, or leave it blank", type: "phone" }
    ];
    errors = errors.concat(Validate.run(rules));

    // A phone appointment needs a phone number
    if (isAppt && apptMode() === "Phone call" && document.getElementById("b-phone").value.trim() === "") {
      const msg = "Enter a phone number so we can call you, for example, 07700 900123, or choose In person or Video call";
      document.getElementById("b-phone").setAttribute("aria-invalid", "true");
      document.getElementById("b-phone-err").textContent = "Error: " + msg;
      errors.push({ id: "b-phone", msg: msg });
    }
    errors = errors.concat(Validate.run([
      { id: "b-consent", msg: "Tick the box to agree we can save your details, so we can confirm your booking", type: "check" }
    ]));

    Validate.summary(errorBox, errors);
    if (errors.length) { return; }

    const needs = Array.from(form.querySelectorAll('input[name="needs"]:checked')).map(function (c) { return c.value; });
    const other = document.getElementById("b-other").value.trim();
    if (other) { needs.push(other); }

    const booking = {
      ref: "WC-" + Math.floor(100000 + Math.random() * 900000),
      type: isAppt ? "appointment" : "event",
      email: document.getElementById("b-email").value.trim(),
      needs: needs
    };
    if (isAppt) {
      const when = apptDateTime();
      booking.service = apptSel.value;
      booking.mode = apptMode();
      booking.when = when.getFullYear() + "-" + (when.getMonth() + 1) + "-" + when.getDate() + "-" + apptTime;
    } else {
      booking.event = sel.value;
      booking.places = people.value;
    }

    // Save for confirmation.html. sessionStorage keeps it for this tab only;
    // the key details also go in the address as a fallback.
    try { sessionStorage.setItem("wc-booking", JSON.stringify(booking)); } catch (err) { /* storage blocked */ }
    const q = new URLSearchParams({ ref: booking.ref, type: booking.type });
    ["event", "places", "service", "mode", "when"].forEach(function (k) { if (booking[k]) { q.set(k, booking[k]); } });
    window.location.href = "confirmation.html?" + q.toString();
  });

  /* ---------- Step indicator: highlights the step you're on ---------- */
  const stepLinks = document.querySelectorAll(".steps a");
  // A step only gets a tick when what it asks for is filled in correctly
  function isComplete(k) {
    if (k === 1) { return true; }
    if (k === 2) { return bookingType() === "appointment" ? !!(apptSel.value && apptDateTime()) : !!sel.value; }
    if (k === 3) {
      return document.getElementById("b-name").value.trim() !== "" &&
        Validate.email.test(document.getElementById("b-email").value.trim());
    }
    if (k === 4) { return true; }              // access needs are optional
    return false;
  }
  let currentStep = 1;
  function setStep(n) {
    if (n !== currentStep || !document.getElementById("step-now").dataset.set) {
      // Plain words: "Step 3 of 5: Your details" (read out by screen readers when it changes)
      const label = document.querySelector('.steps a[data-go="' + n + '"]').textContent.replace(/^\d/, "").replace(" (completed)", "").trim();
      document.getElementById("step-now").textContent = "Step " + n + " of " + stepLinks.length + ": " + label;
      document.getElementById("step-now").dataset.set = "1";
    }
    currentStep = n;
    stepLinks.forEach(function (a) {
      const k = +a.dataset.go;
      const done = k !== n && isComplete(k) && (k < n || k !== 4);
      if (k === n) { a.setAttribute("aria-current", "step"); } else { a.removeAttribute("aria-current"); }
      a.classList.toggle("done", done);
      // Screen readers hear "completed" on finished steps
      let note = a.querySelector(".sr-only");
      if (!note) { note = document.createElement("span"); note.className = "sr-only"; a.appendChild(note); }
      note.textContent = done ? " (completed)" : "";
    });
  }
  // Ticks update as the user fills things in
  form.addEventListener("input", function () { setStep(currentStep); });
  form.addEventListener("change", function () { setStep(currentStep); });
  function stepSections() {
    return Array.from(form.querySelectorAll("section[data-step]")).filter(function (sec) { return !sec.hidden; });
  }
  // The step whose section is nearest the top of the screen is the current one
  let lockUntil = 0;     // after a click or focus, ignore the scroll that it causes
  function stepFromScroll() {
    if (Date.now() < lockUntil) { return; }
    let current = 1;
    stepSections().forEach(function (sec) {
      if (sec.getBoundingClientRect().top < window.innerHeight * 0.4) { current = +sec.dataset.step; }
    });
    setStep(current);
  }
  window.addEventListener("scroll", stepFromScroll, { passive: true });
  // Typing in a section makes that the current step too (keyboard users)
  form.addEventListener("focusin", function (e) {
    const sec = e.target.closest("section[data-step]");
    if (sec) { setStep(+sec.dataset.step); lockUntil = Date.now() + 800; }
  });
  // Clicking a step jumps to that section and puts focus on its heading
  stepLinks.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      const sec = stepSections().find(function (x) { return x.dataset.step === a.dataset.go; });
      const heading = sec.querySelector("h2");
      heading.setAttribute("tabindex", "-1");
      heading.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      heading.focus({ preventScroll: true });
      setStep(+a.dataset.go);
      lockUntil = Date.now() + 1000;
    });
  });
  // Step 2's name follows the choice of event or appointment
  form.querySelectorAll('input[name="btype"]').forEach(function (r) {
    r.addEventListener("change", function () {
      document.getElementById("step2-label").textContent = bookingType() === "appointment" ? "Choose appointment" : "Choose event";
    });
  });

  buildDays();
  buildTimes();
  showType();
  document.getElementById("step2-label").textContent = bookingType() === "appointment" ? "Choose appointment" : "Choose event";
  setStep(1);
});

/* =========================================================
   6. CONFIRMATION PAGE (confirmation.html)
   Reads the booking saved by the booking form and offers
   an "Add to my calendar" file so the user gets a reminder.
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const box = document.getElementById("confirmation");
  if (!box) { return; }

  const params = new URLSearchParams(location.search);
  let booking = null;
  try { booking = JSON.parse(sessionStorage.getItem("wc-booking")); } catch (err) { /* ignore */ }
  // Fall back to the address if storage was blocked or the page was opened in a new tab
  if (!booking || booking.ref !== params.get("ref")) {
    booking = {
      ref: params.get("ref"), type: params.get("type") || "event",
      event: params.get("event"), places: params.get("places"),
      service: params.get("service"), mode: params.get("mode"), when: params.get("when"),
      email: "", needs: []
    };
  }

  // Work out title, start time, length and place for either kind of booking
  let title = null, start = null, mins = 0, place = "";
  if (booking.type === "appointment" && Object.prototype.hasOwnProperty.call(APPOINTMENTS, booking.service) && /^\d{4}-\d{1,2}-\d{1,2}-\d{2}:\d{2}$/.test(booking.when || "")) {
    const p = booking.when.split("-");       // "2026-12-9-18:30"
    const t = p[3].split(":");
    start = new Date(+p[0], +p[1] - 1, +p[2], +t[0], +t[1]);
    title = APPOINTMENTS[booking.service].name;
    mins = APPOINTMENTS[booking.service].mins;
    place = apptPlace(booking.mode);
  } else {
    const ev = booking.event ? findEvent(booking.event) : null;
    if (ev) { title = ev.title; start = ev.date; mins = ev.mins; place = ev.place; }
  }

  if (!booking.ref || !title || !start || Number.isNaN(start.getTime())) {
    box.hidden = true;
    document.getElementById("no-booking").hidden = false;
    return;
  }

  const isAppt = booking.type === "appointment";
  document.getElementById("c-ref").textContent = booking.ref;
  document.getElementById("c-what").textContent = isAppt ? "Appointment" : "Event";
  document.getElementById("c-event").textContent = title;
  document.getElementById("c-when").textContent = fmtDate(start) + " at " + fmtTime(start);
  document.getElementById("c-where").textContent = place;
  document.querySelectorAll(".c-places-row").forEach(function (el) { el.hidden = isAppt; });
  document.getElementById("c-places").textContent = booking.places || "1";
  document.querySelectorAll(".c-mode-row").forEach(function (el) { el.hidden = !isAppt; });
  document.getElementById("c-mode").textContent = booking.mode || "";
  document.getElementById("c-needs").textContent = booking.needs && booking.needs.length ? booking.needs.join(", ") : "None";
  if (booking.email) { document.getElementById("c-email").textContent = booking.email; }
  else { document.getElementById("c-email-line").hidden = true; }
  document.title = "Booking " + booking.ref + " confirmed – Wellness Central";

  /* ---------- Add to calendar (.ics file) ---------- */
  function icsDate(d) {
    const pad = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
  }
  document.getElementById("add-cal").addEventListener("click", function () {
    const end = new Date(start.getTime() + mins * 60000);
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wellness Central//Booking//EN",
      "BEGIN:VEVENT",
      "UID:" + booking.ref + "@wellnesscentral.example",
      "DTSTAMP:" + icsDate(new Date()),
      "DTSTART:" + icsDate(start),
      "DTEND:" + icsDate(end),
      "SUMMARY:" + title + " (Wellness Central)",
      "LOCATION:" + place,
      "DESCRIPTION:Booking reference " + booking.ref,
      "BEGIN:VALARM", "TRIGGER:-PT1H", "ACTION:DISPLAY", "DESCRIPTION:Reminder", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    link.download = "wellness-central-" + booking.ref + ".ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    document.getElementById("cal-hint").textContent = "Calendar file downloaded. Open it to add the booking to your calendar, with a reminder 1 hour before.";
  });
});

/* =========================================================
   7. EXTRAS – breathing timer (homepage "Quick relaxation")
   Box breathing: in 4s, hold 4s, out 4s, hold 4s.
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const startBtn = document.getElementById("breathe-start");
  if (!startBtn) { return; }

  const circle = document.getElementById("breathe-circle");
  const word = document.getElementById("breathe-word");
  const left = document.getElementById("breathe-left");
  const chips = document.querySelectorAll("[data-mins]");
  const PHASES = [["Breathe in", "grow"], ["Hold", "grow"], ["Breathe out", "shrink"], ["Hold", "shrink"]];
  let minutes = 3, timer = null, phase = 0, secondsLeft = 0;

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      minutes = +c.dataset.mins;
      chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
    });
  });

  function stop(message) {
    clearInterval(timer);
    timer = null;
    startBtn.textContent = "Start";
    circle.className = "breathe-circle";
    word.textContent = message;
    left.textContent = "";
  }

  function nextPhase() {
    const p = PHASES[phase % 4];
    word.textContent = p[0] + "…";
    circle.className = "breathe-circle " + p[1];
    phase++;
  }

  startBtn.addEventListener("click", function () {
    if (timer) { stop("Stopped. Come back any time."); return; }
    phase = 0;
    secondsLeft = minutes * 60;
    startBtn.textContent = "Stop";
    nextPhase();
    let tick = 0;
    timer = setInterval(function () {
      secondsLeft--;
      tick++;
      left.textContent = Math.floor(secondsLeft / 60) + ":" + String(secondsLeft % 60).padStart(2, "0") + " left";
      if (secondsLeft <= 0) { stop("Well done. Notice how you feel now."); return; }
      if (tick % 4 === 0) { nextPhase(); }      // change phase every 4 seconds
    }, 1000);
  });
});
