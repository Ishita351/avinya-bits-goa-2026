const EVENTS = [
  {
    id: "swaranjali",
    title: "Swaranjali: Solo Vocals",
    category: "singing",
    categoryLabel: "Singing & Music",
    prize: "₹45,000",
    teamSize: "Solo (1)",
    date: "17 Dec 2026",
    venue: "BITS Goa Auditorium",
    description: "Flagship solo singing showcase spanning Indian classical, semi-classical, and contemporary acoustic genres.",
    rules: [
      "Time limit: 4 minutes performance + 1 minute soundcheck.",
      "One accompanist or pre-submitted karaoke track permitted.",
      "Judged on sur, taal, voice modulation, and stage presence."
    ]
  },
  {
    id: "plugged-in",
    title: "Plugged In: Battle of Bands",
    category: "singing",
    categoryLabel: "Singing & Music",
    prize: "₹90,000",
    teamSize: "3 – 8 Members",
    date: "20 Dec 2026",
    venue: "Main Open Air Arena",
    description: "High-voltage live band showdown featuring original compositions and progressive covers under coastal concert lights.",
    rules: [
      "Total stage time: 15 minutes including setup and line-check.",
      "At least one original composition is mandatory for finals.",
      "Standard drum kit and PA system provided on stage."
    ]
  },
  {
    id: "nrityanjali",
    title: "Nrityanjali: Group Choreography",
    category: "dance",
    categoryLabel: "Dance",
    prize: "₹1,10,000",
    teamSize: "6 – 18 Members",
    date: "18 Dec 2026",
    venue: "BITS Goa Auditorium",
    description: "Premier synchronized group dance championship open to classical, contemporary, hip-hop, and fusion crews.",
    rules: [
      "Performance duration: 6 to 8 minutes.",
      "Props allowed subject to prior safety clearance by backstage team.",
      "Judged on choreography, formations, expressions, and sync."
    ]
  },
  {
    id: "street-beats",
    title: "Street Beats: 1v1 All-Style Cypher",
    category: "dance",
    categoryLabel: "Dance",
    prize: "₹35,000",
    teamSize: "Solo (1)",
    date: "21 Dec 2026",
    venue: "B-Dome Plaza",
    description: "Knockout street dance face-off featuring popping, locking, krump, and breaking on live DJ beats.",
    rules: [
      "45-second showcase round followed by top-16 knockout battles.",
      "Random track drops curated by the guest hip-hop DJ.",
      "Zero physical contact between battling dancers."
    ]
  },
  {
    id: "rangmanch",
    title: "Rangmanch: Stage Theatre",
    category: "act",
    categoryLabel: "Drama & Act",
    prize: "₹75,000",
    teamSize: "4 – 15 Members",
    date: "19 Dec 2026",
    venue: "BITS Goa Auditorium",
    description: "Full-length theatrical production competition celebrating scriptwriting, direction, lighting design, and acting.",
    rules: [
      "Stage time: 25 to 35 minutes including stage setup.",
      "Languages permitted: English, Hindi, or bilingual scripts.",
      "Judged on script depth, acting, stagecraft, and audience impact."
    ]
  },
  {
    id: "nukkad-natak",
    title: "Halla Bol: Nukkad Natak",
    category: "act",
    categoryLabel: "Drama & Act",
    prize: "₹55,000",
    teamSize: "8 – 20 Members",
    date: "20 Dec 2026",
    venue: "SAC Lawns",
    description: "High-energy open-air street theatre tackling contemporary social themes with live acoustic percussion.",
    rules: [
      "Strict 20-minute performance window; penalty beyond 21 minutes.",
      "No electronic amplification or microphones permitted.",
      "Traditional acoustic instruments (dholak, dafli, flute) encouraged."
    ]
  },
  {
    id: "codestorm",
    title: "CodeStorm 36: Flagship Hackathon",
    category: "technology",
    categoryLabel: "Technology",
    prize: "₹2,50,000",
    teamSize: "2 – 4 Members",
    date: "17 – 19 Dec 2026",
    venue: "Lecture Theatre Complex (LTC)",
    description: "36-hour non-stop product engineering sprint across AI Agents, FinTech, HealthTech, and Sustainable Systems.",
    rules: [
      "All code and commits must be written during the 36-hour window.",
      "Working deployed prototype and live pitch required for final jury.",
      "Mentorship checkpoints every 12 hours with industry engineers."
    ]
  },
  {
    id: "algoarena",
    title: "AlgoArena: Competitive Coding",
    category: "technology",
    categoryLabel: "Technology",
    prize: "₹80,000",
    teamSize: "1 – 3 Members",
    date: "21 Dec 2026",
    venue: "IPC Computer Labs",
    description: "ICPC-style algorithmic problem-solving contest testing graph theory, dynamic programming, and data structures.",
    rules: [
      "3-hour onsite contest with 8 algorithmic problems.",
      "Supported languages: C++23, Java 21, Python 3.",
      "Standard ICPC time-penalty scoring applies."
    ]
  },
  {
    id: "robowars",
    title: "RoboWars: Titan Clash (30kg)",
    category: "robotics",
    categoryLabel: "Robotics",
    prize: "₹3,00,000",
    teamSize: "2 – 6 Members",
    date: "19 – 22 Dec 2026",
    venue: "BITS Goa Robotics Arena",
    description: "Heavyweight combat robotics tournament inside a bulletproof polycarbonate cage with spinners, flippers, and wedges.",
    rules: [
      "Maximum bot weight: 30 kg (with a 2% tolerance).",
      "Wireless control only; mandatory fail-safe kill switch required.",
      "Flame throwers, liquid projectiles, and RF jammers are strictly banned."
    ]
  },
  {
    id: "micromouse",
    title: "MazeRunner: Autonomous Bot",
    category: "robotics",
    categoryLabel: "Robotics",
    prize: "₹70,000",
    teamSize: "1 – 4 Members",
    date: "18 Dec 2026",
    venue: "B-Dome Concourse",
    description: "Build an autonomous micromouse robot capable of mapping and solving an unknown 16x16 maze in record time.",
    rules: [
      "Bot dimensions must not exceed 18cm x 18cm.",
      "3 exploration runs + 2 timed speed runs per team.",
      "Zero human intervention allowed once the bot enters the start cell."
    ]
  }
];

const SCHEDULE = {
  "Day 1 • 17 Dec": [
    { time: "09:30 AM", title: "Inaugural Ceremony & Keynote", venue: "BITS Goa Auditorium" },
    { time: "11:30 AM", title: "Swaranjali: Solo Vocals Prelims", venue: "BITS Goa Auditorium" },
    { time: "04:00 PM", title: "CodeStorm 36 Hackathon Kickoff", venue: "LTC Hall 1 & 2" },
    { time: "08:00 PM", title: "Welcome Coastal Acoustic Night", venue: "SAC Lawns" }
  ],
  "Day 2 • 18 Dec": [
    { time: "10:00 AM", title: "MazeRunner: Autonomous Bot Trials", venue: "B-Dome Concourse" },
    { time: "01:30 PM", title: "Nrityanjali: Group Choreography", venue: "BITS Goa Auditorium" },
    { time: "05:00 PM", title: "Robotics Technical Safety Inspection", venue: "Robotics Arena" },
    { time: "08:30 PM", title: "Indie Fusion Concert", venue: "Main Open Air Arena" }
  ],
  "Day 3 • 19 Dec": [
    { time: "09:00 AM", title: "CodeStorm 36 Final Jury Demos", venue: "LTC Auditorium" },
    { time: "12:00 PM", title: "Rangmanch: Stage Theatre Showcase", venue: "BITS Goa Auditorium" },
    { time: "03:30 PM", title: "RoboWars: Group Stage Bouts", venue: "Robotics Arena" },
    { time: "08:30 PM", title: "Comedy & Spoken Word Nite", venue: "BITS Goa Auditorium" }
  ],
  "Day 4 • 20 Dec": [
    { time: "10:30 AM", title: "Halla Bol: Nukkad Natak", venue: "SAC Lawns" },
    { time: "02:30 PM", title: "RoboWars: Quarterfinals", venue: "Robotics Arena" },
    { time: "06:30 PM", title: "Plugged In: Battle of Bands Finals", venue: "Main Open Air Arena" }
  ],
  "Day 5 • 21 Dec": [
    { time: "10:00 AM", title: "AlgoArena: 3-Hour Coding Contest", venue: "IPC Labs" },
    { time: "02:00 PM", title: "Street Beats: 1v1 All-Style Cypher", venue: "B-Dome Plaza" },
    { time: "05:30 PM", title: "RoboWars: Semifinals", venue: "Robotics Arena" },
    { time: "08:30 PM", title: "EDM & Laser Pro-Nite", venue: "Main Open Air Arena" }
  ],
  "Day 6 • 22 Dec": [
    { time: "11:00 AM", title: "Grand Cultural Showcase & Encores", venue: "BITS Goa Auditorium" },
    { time: "03:00 PM", title: "RoboWars: 30kg Championship Grand Finale", venue: "Robotics Arena" },
    { time: "06:30 PM", title: "Valedictory & ₹12L Prize Distribution", venue: "BITS Goa Auditorium" }
  ]
};

// State
let activeCategory = "all";
let searchQuery = "";
let selectedModalEvent = null;
let savedPasses = JSON.parse(localStorage.getItem("avinya26_passes") || "[]");

// DOM References
const eventsGrid = document.getElementById("eventsGrid");
const eventSelect = document.getElementById("eventSelect");
const passCountEl = document.getElementById("passCount");

// Render Events
function renderEvents() {
  const filtered = EVENTS.filter((ev) => {
    const matchesCat = activeCategory === "all" || ev.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      ev.title.toLowerCase().includes(q) ||
      ev.description.toLowerCase().includes(q) ||
      ev.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (!filtered.length) {
    eventsGrid.innerHTML = `<p style="color: var(--muted); grid-column: 1/-1;">No events match your filter. Try another keyword or category.</p>`;
    return;
  }

  eventsGrid.innerHTML = filtered
    .map(
      (ev) => `
      <article class="event-card">
        <div>
          <div class="event-top">
            <span class="cat-tag">${ev.categoryLabel}</span>
            <span class="prize-tag">${ev.prize}</span>
          </div>
          <h3>${ev.title}</h3>
          <p>${ev.description}</p>
        </div>
        <div>
          <div class="event-meta">
            <span>${ev.teamSize}</span>
            <span>${ev.date}</span>
          </div>
          <div class="event-actions">
            <button class="btn btn-outline" type="button" onclick="openRulebook('${ev.id}')">Rulebook</button>
            <button class="btn btn-primary" type="button" onclick="quickRegister('${ev.id}')">Register</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Populate Registration Dropdown
function populateEventDropdown() {
  eventSelect.innerHTML = EVENTS.map(
    (ev) => `<option value="${ev.id}">${ev.title} (${ev.categoryLabel})</option>`
  ).join("");
}

// Filter & Search Listeners
document.getElementById("filterBar").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-chip")) return;
  document.querySelectorAll(".filter-chip").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.category;
  renderEvents();
});

document.getElementById("eventSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderEvents();
});

// Rulebook Modal
const eventModal = document.getElementById("eventModal");

window.openRulebook = function (eventId) {
  const ev = EVENTS.find((item) => item.id === eventId);
  if (!ev) return;
  selectedModalEvent = ev;
  document.getElementById("modalCategory").textContent = ev.categoryLabel;
  document.getElementById("modalTitle").textContent = ev.title;
  document.getElementById("modalDesc").textContent = ev.description;
  document.getElementById("modalMeta").innerHTML = `
    <span>Prize: <strong>${ev.prize}</strong></span>
    <span>Squad: <strong>${ev.teamSize}</strong></span>
    <span>Date: <strong>${ev.date}</strong></span>
    <span>Venue: <strong>${ev.venue}</strong></span>
  `;
  document.getElementById("modalRules").innerHTML = ev.rules.map((r) => `<li>${r}</li>`).join("");
  eventModal.classList.add("open");
};

document.getElementById("closeEventModal").addEventListener("click", () => {
  eventModal.classList.remove("open");
});

document.getElementById("modalRegisterBtn").addEventListener("click", () => {
  if (selectedModalEvent) {
    quickRegister(selectedModalEvent.id);
    eventModal.classList.remove("open");
  }
});

window.quickRegister = function (eventId) {
  eventSelect.value = eventId;
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
  document.getElementById("fullName").focus();
};

// Schedule Tabs
function renderSchedule() {
  const days = Object.keys(SCHEDULE);
  const dayTabs = document.getElementById("dayTabs");
  const scheduleList = document.getElementById("scheduleList");

  function showDay(dayKey) {
    dayTabs.innerHTML = days
      .map(
        (d) =>
          `<button type="button" class="day-tab ${d === dayKey ? "active" : ""}" data-day="${d}">${d}</button>`
      )
      .join("");

    scheduleList.innerHTML = SCHEDULE[dayKey]
      .map(
        (slot) => `
        <div class="sched-item">
          <span class="sched-time">${slot.time}</span>
          <strong>${slot.title}</strong>
          <span class="sched-venue">${slot.venue}</span>
        </div>
      `
      )
      .join("");
  }

  dayTabs.addEventListener("click", (e) => {
    if (e.target.dataset.day) showDay(e.target.dataset.day);
  });

  showDay(days[0]);
}

// Registration Form & Pass Storage
function updatePassUI() {
  passCountEl.textContent = savedPasses.length;
  const container = document.getElementById("passesContainer");
  if (!savedPasses.length) {
    container.innerHTML = `<p style="color: var(--muted);">No passes generated yet. Register for an event to create your digital BITS Goa fest pass.</p>`;
    return;
  }

  container.innerHTML = savedPasses
    .map(
      (p) => `
      <div class="pass-ticket">
        <div>
          <span class="pass-id">${p.passId}</span>
          <h4>${p.eventTitle}</h4>
          <p style="font-size: 0.86rem; color: var(--muted);">
            ${p.name} (${p.rollNo}) • <strong>${p.institute}</strong><br />
            Squad: ${p.teamName} (${p.teamSize}) • Stay: ${p.accommodation ? "Campus Hostel Requested" : "Day Pass"}
          </p>
        </div>
        <button class="btn btn-outline" type="button" onclick="removePass('${p.passId}')">Remove</button>
      </div>
    `
    )
    .join("");
}

window.removePass = function (passId) {
  savedPasses = savedPasses.filter((p) => p.passId !== passId);
  localStorage.setItem("avinya26_passes", JSON.stringify(savedPasses));
  updatePassUI();
};

document.getElementById("registrationForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const ev = EVENTS.find((item) => item.id === eventSelect.value);
  const newPass = {
    passId: `AV26-GOA-${Math.floor(1000 + Math.random() * 9000)}`,
    name: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    institute: document.getElementById("institute").value,
    rollNo: document.getElementById("rollNo").value.trim().toUpperCase(),
    phone: document.getElementById("phone").value.trim(),
    eventTitle: ev ? ev.title : eventSelect.value,
    teamName: document.getElementById("teamName").value.trim(),
    teamSize: document.getElementById("teamSize").value,
    accommodation: document.getElementById("accommodation").checked
  };

  savedPasses.unshift(newPass);
  localStorage.setItem("avinya26_passes", JSON.stringify(savedPasses));
  updatePassUI();
  e.target.reset();
  document.getElementById("passesModal").classList.add("open");
});

// Passes Modal Toggle
const passesModal = document.getElementById("passesModal");
document.getElementById("openPassesBtn").addEventListener("click", () => {
  passesModal.classList.add("open");
});
document.getElementById("closePassesModal").addEventListener("click", () => {
  passesModal.classList.remove("open");
});

// Live Countdown to 17 Dec 2026, 09:00 AM IST
function startCountdown() {
  const target = new Date("2026-12-17T09:00:00+05:30").getTime();
  function tick() {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("cdDays").textContent = String(days).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(mins).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(secs).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

// Initialize
populateEventDropdown();
renderEvents();
renderSchedule();
updatePassUI();
startCountdown();