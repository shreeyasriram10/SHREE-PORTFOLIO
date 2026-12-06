const githubBase = "https://github.com/shreeyasriram10/";

const skillGroups = [
    ["Programming languages", "fa-code", ["Python", "Java", "C", "C++", "SQL", "JavaScript"]],
    ["Frontend development", "fa-layer-group", ["HTML", "CSS", "JavaScript", "React.js", "Responsive design"]],
    ["Backend & APIs", "fa-server", ["Node.js", "Flask", "REST APIs"]],
    ["AI & machine learning", "fa-brain", ["Machine learning", "Deep learning", "TensorFlow", "Scikit-learn", "Deepfake detection"]],
    ["Data & computer vision", "fa-chart-line", ["Pandas", "NumPy", "OpenCV", "Data analysis"]],
    ["Databases & concepts", "fa-database", ["DBMS", "Data structures & algorithms", "OOP", "Operating systems"]],
    ["Tools & platforms", "fa-toolbox", ["Git", "GitHub", "VS Code", "Vercel", "Render", "Microsoft Excel"]],
    ["Engineering practices", "fa-arrows-rotate", ["Software engineering", "SDLC", "Agile", "Problem solving"]],
    ["Collaboration", "fa-people-group", ["Leadership", "Technical mentoring", "Communication", "Cross-functional teamwork"]]
];

const experiences = [
    { date: "Jul 2026 — Aug 2026", role: "Full Stack Developer Intern", org: "CodeShip Private Limited", mode: "On-site", bullets: ["Contributed to full-stack development work as part of an on-site engineering team."] },
    { date: "Apr 2026 — present", role: "Research Intern", org: "SRM Institute of Science and Technology, Ramapuram", mode: "On-site", bullets: ["Working in a research role at SRM IST, Ramapuram, alongside coursework."] },
    { date: "Nov 2025 — Apr 2026", role: "Web Development Intern", org: "Dezprox LLP", mode: "Remote", bullets: ["Built and maintained responsive, cross-browser pages with HTML5, CSS3, and JavaScript.", "Implemented component-based design patterns and debugged client-facing solutions."] },
    { date: "Jun 2025 — Jul 2025", role: "Artificial Intelligence Intern", org: "TMIS", mode: "Remote", bullets: ["Developed AI applications for real-world problems using Python, TensorFlow, and machine-learning frameworks.", "Gained end-to-end exposure to model deployment workflows and implementation practices."] },
    { date: "Jun 2025 — Jul 2025", role: "Full Stack Development Intern", org: "Decodelabs", mode: "Remote", bullets: ["Contributed to ongoing projects in a remote team environment using full-stack development skills.", "Collaborated with the team across implementation tasks and project delivery."] },
    { date: "Jan 2025 — Feb 2025", role: "AI/ML Intern", org: "InternPe", mode: "Remote", bullets: ["Applied supervised and unsupervised algorithms to industry use cases using Python and Scikit-learn.", "Worked with data pipelines while developing practical machine-learning solutions."] }
];

const projects = [
    { name: "EcoGrid AI", category: "Full-stack", problem: "Renewable-energy teams need a clearer way to balance generation, storage, and demand.", contribution: "Built a microgrid dashboard with physics-based solar and wind estimates, battery scheduling and what-if scenarios, served by an Express REST API.", tags: ["Node.js", "Express", "JavaScript", "Chart.js"], repo: "ecogrid-ai" },
    { name: "Offline Transaction / OFFPAY", category: "Full-stack", problem: "People need a way to record and verify peer-to-peer payments when connectivity is unreliable.", contribution: "Designed an offline-first payment flow with promise tokens, rule-based trust checks and simulated bank sync once back online.", tags: ["Node.js", "Express", "JavaScript"], repo: "offline-transaction" },
    { name: "Loha Drishti", category: "AI / ML", problem: "Steel-industry freight teams need decision support for cargo, vessel and port choices.", contribution: "Team project for Smart India Hackathon: a FastAPI and scikit-learn platform that ranks vessel class and discharge port by cost and risk, with role-based access and an automated test suite.", tags: ["FastAPI", "scikit-learn", "SQLAlchemy", "pytest"], repo: "SIH-INTERNAL-HACKATHON", evidence: "Live demo: loha-drishti-blue.vercel.app" },
    { name: "Herva AI", category: "AI / ML", problem: "An AI-assisted web application.", contribution: "Details and a walkthrough are available on request.", tags: ["AI", "Web"] },
    { name: "Luxora AI Beauty", category: "Web applications", problem: "Shoppers want skin and hair routines that fit them without wading through generic advice.", contribution: "Built a concept landing page with a rule-based routine builder, image preview and a 3D hero in React and Three.js.", tags: ["React", "Three.js", "Tailwind CSS"], repo: "luxora-ai-beauty" },
    { name: "Bhoorakshak AI", category: "Social impact", problem: "Disaster teams need an early view of landslide risk across districts.", contribution: "Built a landslide early-warning dashboard prototype with rule-based risk scoring, risk zones on a Leaflet map and analytics charts.", tags: ["React", "TypeScript", "Leaflet", "Recharts"], repo: "boorakshak-ai" },
    { name: "Deepfake TruthLens", category: "AI / ML", problem: "Viewers need help identifying manipulated media.", contribution: "Designed a front-end prototype of a deepfake-detection app: upload flow, analysis report views and 3D visuals (results are simulated).", tags: ["React", "TypeScript", "Three.js"], repo: "deepfake-truthlens" },
    { name: "SmartSpend AI", category: "Full-stack", problem: "People need a clearer way to understand and improve spending habits.", contribution: "Built a personal finance tracker with transactions, budgets, a savings goal and rule-based spending insights, stored locally in the browser.", tags: ["JavaScript", "HTML", "CSS"], repo: "smart-spend-ai" },
    { name: "MindBuddy", category: "Web applications", problem: "People need accessible, easy-to-use mental-health support resources.", contribution: "Built a responsive interface with cross-browser usability in mind.", tags: ["HTML", "CSS", "JavaScript"], repo: "mindbuddy" },
    { name: "SheRise", category: "Social impact", problem: "Women need accessible health and empowerment resources.", contribution: "Built a responsive web application with dynamic content and accessible design.", tags: ["HTML", "CSS", "JavaScript"], repo: "Sherise-women" },
    { name: "Heart Whisper Pal", category: "Web applications", problem: "A supportive companion web app.", contribution: "Details and a walkthrough are available on request.", tags: ["Web"] },
    { name: "E-Commerce & Sales Analysis", category: "Data analysis", problem: "Teams need visibility into sales trends and customer insights.", contribution: "Analysed sales data to surface trends and customer insights.", tags: ["Python", "JavaScript", "Data analysis"] },
    { name: "Driving Licence Management System", category: "Full-stack", problem: "Licence records need a structured digital management workflow.", contribution: "Built a Java and HTML application for managing licence records.", tags: ["Java", "HTML"] },
    { name: "Student Management System", category: "Other", problem: "Campus records need structured storage and retrieval.", contribution: "Built a C and C++ program for storing and retrieving student records.", tags: ["C", "C++"] },
    { name: "Truxify", category: "Full-stack", problem: "Logistics operations need a focused digital platform.", contribution: "Contributed to an open-source Flutter logistics platform.", tags: ["Flutter", "Open source"], repo: "Truxify" }
].map((project, index) => ({ ...project, number: String(index + 1).padStart(2, "0") }));

const leadership = [
    ["Smart India Hackathon", "Team Lead · 2024 & 2025", "Led solution design and team coordination; reached the top 50.", "fa-trophy"],
    ["TAMCAM Hackathon", "Pre-finalist", "Recognized among the top teams at the national-level hackathon.", "fa-medal"],
    ["WWT Women’s Hackathon", "Solo participant", "Managed the full project lifecycle from ideation through final presentation.", "fa-lightbulb"],
    ["Logic Play Technical Club", "Co-Lead", "Mentored 60+ students and organized technical workshops and coding events.", "fa-people-group"],
    ["THREX Hackathon at SRMSIT", "Top 20 finish", "Demonstrated competitive technical execution in a top-20 finish.", "fa-ranking-star"],
    ["DEFY Hackathon at VIT Chennai", "Team Lead", "Directed solution design and cross-functional team coordination.", "fa-users"],
    ["Tamil Computing Club", "President", "Lead the college's Tamil Computing Club.", "fa-language"],
    ["Elite Coders Summer of Code", "UI Components contributor · 2026", "Contributed UI components to open-source projects during the program.", "fa-code-branch"],
    ["Google Developer Program", "Learning and badges", "Completed learning paths and earned badges.", "fa-google"]
];

const certifications = [
    ["Secure Enterprise AI Agents", "Google"],
    ["Build Your Own Small Language Model", "Google DeepMind"],
    ["Introduction to Generative AI", "Google"],
    ["Agent Fundamentals", "Google"],
    ["Create Your First Gemini Enterprise Application", "Google"],
    ["IBM Generative AI for Software Development", "IBM"],
    ["Mastering Python", "Infosys Springboard"],
    ["Python and Introduction to AI", "Infosys Springboard"],
    ["Web Designing", "ITRONIX"],
    ["Advanced Excel", "ITRONIX"],
    ["SQL and Relational Databases 101", "Cognitive Class"],
    ["SheCodes Basic to Plus", "SheCodes"],
    ["SheCodes Plus AI", "SheCodes"],
    ["AIG and Datacom cybersecurity simulations", "Forage"],
    ["BCG and British Airways data science simulations", "Forage"],
    ["Goldman Sachs software engineering simulation", "Forage"]
];

const iconForCategory = { "AI / ML": "fa-brain", "Full-stack": "fa-code", "Web applications": "fa-window-maximize", "Data analysis": "fa-chart-column", "Social impact": "fa-hand-holding-heart", Other: "fa-folder-open" };

/* Colour system: one accent per category, drawn from the site palette */
const ACCENTS = ["#ff3d9a", "#8b5cf6", "#22d3ee", "#ffb020"];
const accentForCategory = { "AI / ML": "#ff3d9a", "Full-stack": "#22d3ee", "Web applications": "#8b5cf6", "Social impact": "#ffb020", "Data analysis": "#7dd3fc", Other: "#c4b5fd" };
const accent = (index) => ACCENTS[index % ACCENTS.length];
const $ = (selector) => document.querySelector(selector);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
let initialised = false;
const revealClass = () => (initialised ? "pop" : "reveal");
const stagger = (index) => `--stagger:${Math.min(index, 8) * 0.07}s`;

function renderSkills(query = "") {
    const normalized = query.toLowerCase().trim();
    const filtered = skillGroups.filter(([, , skills]) => skills.some((skill) => skill.toLowerCase().includes(normalized)));
    $("#skillsGrid").innerHTML = filtered.map(([name, icon, skills], index) => `<article class="skill-category tilt ${revealClass()}" data-tilt="8" style="--accent:${accent(skillGroups.findIndex((g) => g[0] === name))};${stagger(index)}"><h3><span>${name}</span><i class="fa-solid ${icon}" aria-hidden="true"></i></h3><div class="skill-tags">${skills.filter((skill) => skill.toLowerCase().includes(normalized)).map((skill) => `<span class="skill-tag">${skill}</span>`).join("")}</div></article>`).join("");
    $("#skillsEmpty").hidden = filtered.length > 0;
    afterRender();
}

function renderExperience() {
    $("#experienceList").innerHTML = experiences.map((item, index) => `<article class="experience-item reveal" style="--accent:${accent(index)};${stagger(index)}"><div class="experience-date">${item.date}</div><div class="experience-card tilt" data-tilt="5"><h3>${item.role}</h3><p class="experience-meta">${item.org} · ${item.mode}</p><details><summary>View contributions</summary><ul>${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul></details></div></article>`).join("");
}

function renderProjects() {
    const query = $("#projectSearch").value.toLowerCase().trim();
    const active = document.querySelector(".filter-button.active")?.dataset.filter || "All";
    const visible = projects.filter((project) => {
        const matchesFilter = active === "All" || project.category === active;
        const searchable = [project.name, project.category, project.problem, project.contribution, ...project.tags].join(" ").toLowerCase();
        return matchesFilter && searchable.includes(query);
    });
    $("#projectsGrid").innerHTML = visible.map((project, index) => {
        const links = project.repo ? `<a href="${githubBase}${project.repo}" target="_blank" rel="noreferrer">GitHub <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : "";
        const color = accentForCategory[project.category] || accentForCategory.Other;
        return `<article class="project-card tilt ${Number(project.number) <= 3 ? "project-highlight" : ""} ${revealClass()}" data-tilt="9" style="--accent:${color};${stagger(index)}"><span class="orb-dot" aria-hidden="true"></span><div class="project-top"><span class="project-number">${project.number} / 15</span><i class="project-icon fa-solid ${iconForCategory[project.category] || iconForCategory.Other}" aria-hidden="true"></i></div><p class="project-category">${project.category}</p><h3>${project.name}</h3><p class="project-problem"><strong>Problem:</strong> ${project.problem}</p><p><strong>Contribution:</strong> ${project.contribution}</p><div class="project-tags">${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>${project.evidence ? `<p class="project-evidence"><i class="fa-solid fa-circle-check"></i> ${project.evidence}</p>` : ""}${links ? `<div class="project-links">${links}</div>` : `<p class="unverified">Links not published</p>`}</article>`;
    }).join("");
    $("#projectsEmpty").hidden = visible.length > 0;
    afterRender();
}

function renderFilters() {
    const categories = ["All", ...new Set(projects.map((project) => project.category))];
    $("#projectFilters").innerHTML = categories.map((category, index) => `<button class="filter-button ${index === 0 ? "active" : ""}" type="button" data-filter="${category}">${category}</button>`).join("");
    $("#projectFilters").addEventListener("click", (event) => {
        const button = event.target.closest(".filter-button");
        if (!button) return;
        document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        renderProjects();
    });
}

function renderLeadership() {
    $("#leadershipGrid").innerHTML = leadership.map(([title, meta, description, icon], index) => `<article class="leadership-card tilt reveal" data-tilt="8" style="--accent:${accent(index)};${stagger(index)}"><i class="${icon === "fa-google" ? "fa-brands" : "fa-solid"} ${icon}" aria-hidden="true"></i><h3>${title}</h3><p class="experience-meta">${meta}</p><p>${description}</p></article>`).join("");
}

function renderCertifications(query = "") {
    const issuers = [...new Set(certifications.map(([, issuer]) => issuer))];
    const filtered = certifications.filter(([name, issuer]) => `${name} ${issuer}`.toLowerCase().includes(query.toLowerCase().trim()));
    $("#certificationsGrid").innerHTML = filtered.map(([name, issuer], index) => `<article class="cert-card ${revealClass()}" style="--accent:${accent(issuers.indexOf(issuer))};${stagger(index)}"><span class="cert-badge"><i class="fa-solid fa-award" aria-hidden="true"></i></span><div><h3>${name}</h3><p>${issuer}</p></div></article>`).join("");
    $("#certsEmpty").hidden = filtered.length > 0;
    afterRender();
}

function renderMarquee() {
    const words = ["Python", "React", "Node.js", "Machine learning", "Three.js", "FastAPI", "TensorFlow", "Java", "SQL", "OpenCV", "Next.js", "GenAI"];
    const run = words.map((word) => `<span>${word}</span>`).join("");
    $("#marqueeTrack").innerHTML = run + run;
}

/* ---------- Motion helpers ---------- */
let revealObserver;
function afterRender() {
    if (!revealObserver) return;
    document.querySelectorAll(".reveal:not(.visible)").forEach((element) => revealObserver.observe(element));
    bindTilt();
}

function bindTilt() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll(".tilt:not([data-tilt-bound])").forEach((card) => {
        card.dataset.tiltBound = "1";
        const max = Number(card.dataset.tilt) || 8;
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;
            card.classList.add("tilting");
            card.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
            card.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
            card.style.setProperty("--mx", `${x * 100}%`);
            card.style.setProperty("--my", `${y * 100}%`);
        });
        card.addEventListener("pointerleave", () => {
            card.classList.remove("tilting");
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
        });
    });
}

function setupMagnetic() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll(".magnetic").forEach((element) => {
        element.addEventListener("pointermove", (event) => {
            const rect = element.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            element.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
        });
        element.addEventListener("pointerleave", () => { element.style.transform = ""; });
    });
}

function setupCursorGlow() {
    const glow = $(".cursor-glow");
    if (!glow || !finePointer || reduceMotion) return;
    let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y;
    window.addEventListener("pointermove", (event) => { x = event.clientX; y = event.clientY; }, { passive: true });
    (function follow() {
        gx += (x - gx) * 0.12;
        gy += (y - gy) * 0.12;
        glow.style.transform = `translate(${gx}px, ${gy}px)`;
        requestAnimationFrame(follow);
    })();
}

function setupRotator() {
    const el = $("#rotator");
    const words = ["web applications", "applied AI tools", "data dashboards", "hackathon prototypes", "accessible interfaces"];
    if (!el || reduceMotion) return;
    let word = 0, chars = words[0].length, deleting = true;
    function tick() {
        const current = words[word];
        chars += deleting ? -1 : 1;
        el.textContent = current.slice(0, chars) || "\u200b";
        let delay = deleting ? 40 : 75;
        if (!deleting && chars === current.length) { deleting = true; delay = 1800; }
        else if (deleting && chars === 0) { deleting = false; word = (word + 1) % words.length; delay = 250; }
        setTimeout(tick, delay);
    }
    setTimeout(tick, 2600);
}

function setupCounters() {
    const counters = document.querySelectorAll("[data-count]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        observer.unobserve(el);
        if (reduceMotion) { el.textContent = target; return; }
        const start = performance.now();
        (function step(now) {
            const t = Math.min((now - start) / 1400, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
            if (t < 1) requestAnimationFrame(step);
        })(start);
    }), { threshold: 0.6 });
    counters.forEach((counter) => observer.observe(counter));
}

function updateScrollEffects() {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    $("#scrollProgress").style.width = `${height > 0 ? (window.scrollY / height) * 100 : 0}%`;
    const timeline = $("#timeline");
    if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const progress = Math.min(Math.max((window.innerHeight * 0.6 - rect.top) / rect.height, 0), 1);
        $("#timelineFill").style.height = `${progress * 100}%`;
    }
}
function setupNavigation() {
    const toggle = $(".menu-toggle");
    const menu = $("#site-menu");
    toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });
    document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    }));
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }), { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((section) => observer.observe(section));
}

function setupInteractions() {
    $("#skillSearch").addEventListener("input", (event) => renderSkills(event.target.value));
    $("#projectSearch").addEventListener("input", renderProjects);
    $("#certSearch").addEventListener("input", (event) => renderCertifications(event.target.value));
    $("#contactForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();
        const status = $("#contactStatus");

        if (!name || !email || !message || !form.elements.email.validity.valid) {
            status.textContent = "Please enter your name, a valid email, and a message.";
            return;
        }

        const subject = encodeURIComponent(`Hello from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:shreeyas010@gmail.com?subject=${subject}&body=${body}`;
        status.textContent = "Opening your email app with your message.";
        form.reset();
    });
    window.addEventListener("scroll", updateScrollEffects, { passive: true });
    window.addEventListener("resize", updateScrollEffects);
    updateScrollEffects();
    revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    }), { threshold: .08, rootMargin: "0px 0px -40px 0px" });
    afterRender();
}

document.addEventListener("DOMContentLoaded", () => {
    renderMarquee();
    renderSkills();
    renderExperience();
    renderFilters();
    renderProjects();
    renderLeadership();
    renderCertifications();
    setupNavigation();
    setupInteractions();
    setupMagnetic();
    setupCursorGlow();
    setupRotator();
    setupCounters();
    initialised = true;
});
