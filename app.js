const TYPES = {
  competitor: {
    title: "The Competitor",
    short: "Competitor",
    icon: "trophy",
    color: "#ef6461",
    summary: "You are motivated by challenge, achievement, and seeing how far you can go.",
    recs: ["Competitive Events", "SLC/NLC", "Business Ethics", "Entrepreneurship", "Marketing"],
    skills: ["Confidence", "Strategy", "Presentation", "Resilience"],
    quote: "I want to win.",
    steps: ["Attend an interest meeting", "Pick a competitive event", "Join a workshop team", "Compete at Regionals", "Advance to States", "Make your mark at Nationals"]
  },
  creator: {
    title: "The Creator",
    short: "Creator",
    icon: "palette",
    color: "#14a098",
    summary: "You like visual communication, original ideas, and turning a message into something people remember.",
    recs: ["Visual Design", "Graphic Design", "Social Media Strategies", "Marketing"],
    skills: ["Branding", "Storytelling", "Layout", "Creative strategy"],
    quote: "I want to create.",
    steps: ["Attend an interest meeting", "Join the marketing/design committee", "Try Visual Design or Social Media Strategies", "Compete at Regionals", "Present at States", "Build a campaign for Nationals"]
  },
  speaker: {
    title: "The Speaker",
    short: "Speaker",
    icon: "mic-2",
    color: "#1559a5",
    summary: "You want to build confidence, communicate clearly, and become comfortable being heard.",
    recs: ["Public Speaking", "Intro to Public Speaking", "Job Interview", "Impromptu Speaking"],
    skills: ["Communication", "Poise", "Interviewing", "Persuasion"],
    quote: "I want to speak.",
    steps: ["Attend an interest meeting", "Practice with a speaking group", "Try an intro speaking event", "Get feedback from officers", "Compete at Regionals", "Lead a booth pitch"]
  },
  changemaker: {
    title: "The Changemaker",
    short: "Changemaker",
    icon: "heart-handshake",
    color: "#f3b72f",
    summary: "You care about helping people and making your chapter's work mean something beyond the meeting room.",
    recs: ["Project Fresh Foundations", "Alzheimer's Awareness", "Community Service Project", "Chapter service events"],
    skills: ["Service leadership", "Empathy", "Project planning", "Advocacy"],
    quote: "I want to help.",
    steps: ["Attend an interest meeting", "Join a service committee", "Volunteer at a chapter drive", "Help organize outreach", "Present impact results", "Lead a cause campaign"]
  },
  executive: {
    title: "The Executive",
    short: "Executive",
    icon: "briefcase-business",
    color: "#0c3b78",
    summary: "You like organizing people, planning details, and helping a team move with purpose.",
    recs: ["Chapter officer roles", "Committee leadership", "SBLC planning", "Business Management events"],
    skills: ["Leadership", "Operations", "Planning", "Team management"],
    quote: "I want to lead.",
    steps: ["Attend an interest meeting", "Join a committee", "Run a small project", "Apply for a leadership role", "Help plan SBLC", "Mentor new members"]
  },
  innovator: {
    title: "The Innovator",
    short: "Innovator",
    icon: "lightbulb",
    color: "#7c5cff",
    summary: "You like technology, entrepreneurship, problem-solving, and building ideas into real things.",
    recs: ["Entrepreneurship", "Coding & Programming", "App Development", "Business Plan", "Website Design"],
    skills: ["Problem solving", "Prototyping", "Business thinking", "Technical design"],
    quote: "I want to build something.",
    steps: ["Attend an interest meeting", "Bring one idea to a workshop", "Choose a tech or business event", "Build a prototype", "Pitch at States", "Launch a chapter tool"]
  }
};

const QUESTIONS = [
  {
    text: "What type of activity sounds most interesting?",
    answers: [
      ["Presenting in front of others", "speaker"],
      ["Designing graphics or campaigns", "creator"],
      ["Starting a business idea", "innovator"],
      ["Helping the community", "changemaker"],
      ["Competing against other students", "competitor"],
      ["Organizing events", "executive"]
    ]
  },
  {
    text: "What skill do you want to improve most?",
    answers: [
      ["Confidence", "speaker"],
      ["Communication", "speaker"],
      ["Leadership", "executive"],
      ["Creativity", "creator"],
      ["Networking", "executive"],
      ["Career readiness", "competitor"]
    ]
  },
  {
    text: "What would make you join a club?",
    answers: [
      ["Friends and community", "changemaker"],
      ["Awards and competitions", "competitor"],
      ["College and resume benefits", "executive"],
      ["Service opportunities", "changemaker"],
      ["Leadership roles", "executive"],
      ["Real-world experience", "innovator"]
    ]
  },
  {
    text: "Which quote sounds most like you?",
    answers: [
      ["I want to win.", "competitor"],
      ["I want to create.", "creator"],
      ["I want to help.", "changemaker"],
      ["I want to lead.", "executive"],
      ["I want to speak.", "speaker"],
      ["I want to build something.", "innovator"]
    ]
  }
];

const COMPETITIONS = {
  Business: [
    ["Entrepreneurship", "Create and pitch a business concept.", "pitching, finance, strategy", "Medium", "team or individual", "Competitor, Innovator"],
    ["Business Plan", "Write and present a full business plan.", "research, planning, presentation", "Hard", "team", "Executive, Innovator"],
    ["Marketing", "Solve a realistic marketing challenge.", "campaigns, analysis, persuasion", "Medium", "team", "Creator, Competitor"],
    ["Business Management", "Respond to management case scenarios.", "leadership, decisions, operations", "Medium", "team", "Executive"]
  ],
  Speaking: [
    ["Public Speaking", "Prepare and deliver a polished speech.", "confidence, writing, delivery", "Medium", "individual", "Speaker"],
    ["Impromptu Speaking", "Respond to a prompt with limited prep.", "quick thinking, confidence", "Hard", "individual", "Speaker, Competitor"],
    ["Job Interview", "Practice resumes and interview presence.", "career readiness, communication", "Medium", "individual", "Speaker, Executive"]
  ],
  "Design/Media": [
    ["Visual Design", "Design a real campaign around a business theme.", "branding, layout, storytelling", "Medium", "team or individual", "Creator, Innovator"],
    ["Graphic Design", "Create professional business visuals.", "design systems, typography", "Medium", "individual", "Creator"],
    ["Social Media Strategies", "Plan a campaign for a brand or organization.", "content, analytics, persuasion", "Medium", "team", "Creator, Executive"],
    ["Website Design", "Design and build a functional website.", "UX, layout, frontend", "Hard", "team", "Creator, Innovator"]
  ],
  Technology: [
    ["Coding & Programming", "Build software that solves a problem.", "logic, engineering, testing", "Hard", "individual", "Innovator"],
    ["Computer Applications", "Show skill with productivity tools.", "accuracy, speed, office tech", "Medium", "individual", "Innovator"],
    ["App Development", "Prototype an app and present its value.", "product thinking, UX, coding", "Hard", "team", "Innovator, Creator"]
  ],
  "Service/Leadership": [
    ["Community Service Project", "Document and present chapter service impact.", "service, reporting, teamwork", "Medium", "team", "Changemaker, Executive"],
    ["Local Chapter Annual Business Report", "Tell the story of your chapter's year.", "writing, data, design", "Medium", "team", "Executive, Creator"],
    ["Partnership with Business", "Build a real relationship with a local business.", "networking, planning, communication", "Medium", "Executive, Speaker"]
  ]
};

const IMPACT = [
  ["300+", "Members", "A large active chapter community with room for every kind of student."],
  ["PFF", "Project Fresh Foundations", "Student-led service initiative connected to local impact."],
  ["AA", "Alzheimer's Awareness", "Chapter cause, advocacy, and student-led education."],
  ["SBLC", "Leadership Conference", "A chapter-built event that develops confidence and community."],
  ["SLC/NLC", "Competition Success", "Regional, state, and national recognition pathways."],
  ["Officers", "Leadership Roles", "Real student leadership through committees and officer teams."]
];

const EVENTS = [
  ["Sep 18", "Interest Meeting", "2:45 PM", "Room B204", "Meet officers, see event options, and take MarkMatch."],
  ["Sep 26", "Competition Workshop", "3:00 PM", "Media Center", "Choose an event and learn what judges look for."],
  ["Oct 3", "Public Speaking Practice", "2:50 PM", "Room C112", "Low-pressure speaking drills and feedback."],
  ["Oct 10", "Officer Q&A", "3:00 PM", "Room B204", "Ask officers how to join committees and lead projects."],
  ["Oct 17", "Project Fresh Foundations Drive", "All day", "Main Lobby", "Support the chapter's student-led service project."],
  ["Nov 1", "SLC Deadline", "11:59 PM", "Online", "Submit competition interest and registration details."]
];

const NAV = [
  ["home", "Home", "layout-dashboard"],
  ["quiz", "Quiz", "target"],
  ["pathway", "Pathway", "route"],
  ["competitions", "Events", "trophy"],
  ["impact", "Impact", "bar-chart-3"],
  ["wall", "Mark Wall", "sticky-note"],
  ["events", "Calendar", "calendar-days"],
  ["join", "Join", "send"],
  ["analytics", "Officer", "line-chart"]
];

const state = {
  question: 0,
  scores: {},
  activeCategory: "Business",
  result: localStorage.getItem("fbla.result") || "creator",
  notes: JSON.parse(localStorage.getItem("fbla.notes") || "[]"),
  leads: JSON.parse(localStorage.getItem("fbla.leads") || "[]"),
  interested: JSON.parse(localStorage.getItem("fbla.interested") || "[]")
};

function $(id) { return document.getElementById(id); }

function save(key, value) {
  localStorage.setItem(`fbla.${key}`, JSON.stringify(value));
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((screen) => screen.classList.toggle("active", screen.id === id));
  document.querySelectorAll(".nav button").forEach((button) => button.classList.toggle("active", button.dataset.screen === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (id === "pathway") renderPathway();
  if (id === "analytics") renderAnalytics();
  if (window.lucide) window.lucide.createIcons();
}

function renderNav() {
  $("nav").innerHTML = NAV.map(([id, label, icon]) => `
    <button class="${id === "home" ? "active" : ""}" data-screen="${id}" type="button" title="${label}">
      <i data-lucide="${icon}"></i><span>${label}</span>
    </button>
  `).join("");
}

function renderQuestion() {
  const question = QUESTIONS[state.question];
  $("questionText").textContent = question.text;
  $("quizProgress").style.width = `${(state.question / QUESTIONS.length) * 100}%`;
  $("answers").innerHTML = question.answers.map(([label, type]) => `
    <button data-type="${type}" type="button">${label}</button>
  `).join("");
}

function answer(type) {
  state.scores[type] = (state.scores[type] || 0) + 1;
  state.question += 1;
  if (state.question >= QUESTIONS.length) {
    const result = Object.entries(state.scores).sort((a, b) => b[1] - a[1])[0]?.[0] || "creator";
    state.result = result;
    localStorage.setItem("fbla.result", result);
    renderResult();
    showScreen("result");
    state.question = 0;
    state.scores = {};
    renderQuestion();
  } else {
    renderQuestion();
  }
}

function renderResult() {
  const type = TYPES[state.result];
  $("resultCard").innerHTML = `
    <div class="result-badge" style="background:${type.color}"><i data-lucide="${type.icon}"></i></div>
    <div>
      <p class="eyebrow">Your Mark</p>
      <h1>${type.title}</h1>
      <p>${type.summary}</p>
    </div>
    <div class="tag-cloud">${type.recs.map((rec) => `<span>${rec}</span>`).join("")}</div>
    <div class="hero-actions">
      <button class="primary" data-screen="pathway" type="button"><i data-lucide="route"></i>See My Path</button>
      <button class="secondary" data-screen="join" type="button"><i data-lucide="send"></i>Join Interest List</button>
    </div>
  `;
}

function renderPathway() {
  const type = TYPES[state.result] || TYPES.creator;
  $("pathTitle").textContent = `Your FBLA Path: ${type.short}`;
  $("pathSteps").innerHTML = type.steps.map((step, index) => `
    <div class="timeline-item"><div class="timeline-num">${index + 1}</div><div><strong>${step}</strong></div></div>
  `).join("");
  $("pathRecs").innerHTML = type.recs.map((rec) => `<span>${rec}</span>`).join("");
  $("pathSkills").innerHTML = type.skills.map((skill) => `<span>${skill}</span>`).join("");
  $("pathQuote").textContent = `"${type.quote}"`;
}

function renderCompetitions() {
  $("categoryTabs").innerHTML = Object.keys(COMPETITIONS).map((cat) => `
    <button class="${cat === state.activeCategory ? "active" : ""}" data-category="${cat}" type="button">${cat}</button>
  `).join("");
  $("eventsGrid").innerHTML = COMPETITIONS[state.activeCategory].map(([name, what, skills, difficulty, format, best]) => `
    <article class="event-card">
      <span class="difficulty">${difficulty}</span>
      <h2>${name}</h2>
      <p>${what}</p>
      <p><strong>Skills:</strong> ${skills}</p>
      <p><strong>Format:</strong> ${format}</p>
      <div class="tag-cloud"><span>Best for: ${best}</span></div>
    </article>
  `).join("");
}

function renderImpact() {
  $("impactGrid").innerHTML = IMPACT.map(([stat, title, body]) => `
    <article class="impact-card"><strong>${stat}</strong><h2>${title}</h2><p>${body}</p></article>
  `).join("");
}

function renderWall() {
  const defaults = [
    { text: "build confidence before college", category: "Lead" },
    { text: "create a campaign people remember", category: "Create" },
    { text: "solve problems with technology", category: "Solve" },
    { text: "inspire younger students to join", category: "Inspire" }
  ];
  const notes = state.notes.length ? state.notes : defaults;
  $("stickyWall").innerHTML = notes.map((note, index) => `
    <article class="sticky" style="--tilt:${index % 2 ? "1.2deg" : "-1deg"}">
      <b>${note.category}</b>
      <p>${note.text}</p>
    </article>
  `).join("");
}

function renderCalendar() {
  $("calendar").innerHTML = EVENTS.map(([date, title, time, location, desc], index) => `
    <article class="calendar-card">
      <div class="date-box">${date}</div>
      <div><h2>${title}</h2><p>${time} at ${location}. ${desc}</p></div>
      <div class="calendar-actions">
        <button class="secondary" data-calendar="${index}" type="button"><i data-lucide="calendar-plus"></i>Add</button>
        <button class="primary" data-interest="${title}" type="button"><i data-lucide="star"></i>Interested</button>
      </div>
    </article>
  `).join("");
}

function renderJoinOptions() {
  $("studentInterest").innerHTML = Object.values(TYPES).flatMap((type) => type.recs).filter((item, index, arr) => arr.indexOf(item) === index).map((item) => `
    <option>${item}</option>
  `).join("");
}

function renderAnalytics() {
  const notes = state.notes.length;
  const leads = state.leads.length;
  const interested = state.interested.length;
  const result = TYPES[state.result]?.short || "Creator";
  const metrics = [
    ["82", "QR scans", "Demo booth traffic count for the campaign."],
    [String(Math.max(46, leads + 46)), "Quiz completions", `Top result: ${result}.`],
    [String(Math.max(31, leads + 31)), "Interest forms", "Students ready for officer follow-up."],
    [String(Math.max(18, interested + 18)), "Event signups", "Most interest is competition workshops."],
    [String(Math.max(24, notes + 24)), "Wall notes", "Common themes: create, lead, solve."],
    ["Creator", "Top MarkMatch", "Use this to promote design and media events."]
  ];
  $("analyticsGrid").innerHTML = metrics.map(([num, label, body]) => `
    <article class="metric-card"><strong>${num}</strong><h2>${label}</h2><p>${body}</p></article>
  `).join("");
}

function addEventListeners() {
  document.body.addEventListener("click", (event) => {
    const screenButton = event.target.closest("[data-screen]");
    if (screenButton) showScreen(screenButton.dataset.screen);

    const answerButton = event.target.closest("#answers button");
    if (answerButton) answer(answerButton.dataset.type);

    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      state.activeCategory = categoryButton.dataset.category;
      renderCompetitions();
      if (window.lucide) window.lucide.createIcons();
    }

    const interestedButton = event.target.closest("[data-interest]");
    if (interestedButton) {
      state.interested.push(interestedButton.dataset.interest);
      save("interested", state.interested);
      interestedButton.textContent = "Saved";
    }

    const calendarButton = event.target.closest("[data-calendar]");
    if (calendarButton) alert("Calendar export would connect to Google Calendar or Apple Calendar in the real app.");
  });

  $("boothModeBtn").addEventListener("click", () => showScreen("booth"));
  $("savePath").addEventListener("click", () => alert("Path saved on this device."));
  $("shareResult").addEventListener("click", () => {
    const type = TYPES[state.result] || TYPES.creator;
    alert(`Story graphic: I'm a ${type.short}. I'm making my mark with FBLA.`);
  });

  $("markForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.notes.unshift({ text: $("markText").value.trim(), category: $("markCategory").value });
    state.notes = state.notes.slice(0, 16);
    save("notes", state.notes);
    $("markText").value = "";
    renderWall();
  });

  $("joinForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.leads.push({
      name: $("studentName").value.trim(),
      email: $("studentEmail").value.trim(),
      interest: $("studentInterest").value,
      result: state.result
    });
    save("leads", state.leads);
    $("joinStatus").textContent = "Saved. An officer can follow up after the fair.";
    event.target.reset();
  });
}

function init() {
  renderNav();
  renderQuestion();
  renderResult();
  renderPathway();
  renderCompetitions();
  renderImpact();
  renderWall();
  renderCalendar();
  renderJoinOptions();
  renderAnalytics();
  addEventListeners();
  if (window.lucide) window.lucide.createIcons();
}

window.addEventListener("DOMContentLoaded", init);
