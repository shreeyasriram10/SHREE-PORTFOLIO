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


/* ==========================================================================
   Book engine
   The content above is unchanged from the original site. Everything below
   typesets that content into a hardcover book. Content flows continuously and
   is paginated by measuring, so no page ever scrolls.
   ========================================================================== */
const iconForCategory = { "AI / ML": "fa-brain", "Full-stack": "fa-code", "Web applications": "fa-window-maximize", "Data analysis": "fa-chart-column", "Social impact": "fa-hand-holding-heart", Other: "fa-folder-open" };
const SECTION_LABELS = { cover: "Shreeya S", profile: "Home", home: "Home", about: "About", skills: "Skills", experience: "Experience", projects: "Projects", leadership: "Leadership", certifications: "Certifications", contact: "Contact", end: "Shreeya S" };
const BOOKMARKS = ["home", "about", "skills", "experience", "projects", "leadership", "certifications", "contact"];
const CONTENTS = [["", "Home", "home"], ["01", "About", "about"], ["02", "Technical skills", "skills"], ["03", "Experience", "experience"], ["04", "Selected projects", "projects"], ["05", "Leadership & recognition", "leadership"], ["06", "Certifications", "certifications"], ["07", "Contact", "contact"]];
const RESUME = "Shreeya updated resume for companies.pdf";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const state = { mode: null, flipped: 0, skillQ: "", projQ: "", projFilter: "All", certQ: "", size: "", projectPage: {}, interacted: false };
let pages = [];
let sectionStart = {};

/* ---------- Fragments ---------- */
const socialLinks = `<div class="social-links" aria-label="Social links">
    <a href="https://github.com/shreeyasriram10" target="_blank" rel="noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
    <a href="https://www.linkedin.com/in/shreeya010" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
    <a href="mailto:shreeyas010@gmail.com" aria-label="Email"><i class="fa-regular fa-envelope"></i></a>
</div>`;

const sectionHead = (eyebrow, title, intro) => `<header class="section-head">
    <p class="eyebrow">${eyebrow}</p>
    <h2>${title}</h2>
    ${intro ? `<p class="section-intro">${intro}</p>` : ""}
</header>`;

/* ---------- Fixed pages ---------- */
const coverHTML = () => `<div class="cover">
    <div class="cover-frame">
        <p class="cover-kicker">Portfolio · 2026</p>
        <h1 class="cover-title">Shreeya S</h1>
        <span class="cover-rule" aria-hidden="true"></span>
        <p class="cover-sub">Computer Science Student | Full-Stack Development &amp; Applied AI</p>
        <button class="cover-open" type="button" data-goto="home">Open <i class="fa-solid fa-arrow-right-long"></i></button>
        <span class="cover-mark" aria-hidden="true">SS</span>
    </div>
</div>`;

const backCoverHTML = () => `<div class="cover cover-back">
    <div class="cover-frame">
        <p class="cover-kicker">Have a problem worth solving?</p>
        <a class="back-email" href="mailto:shreeyas010@gmail.com">shreeyas010@gmail.com</a>
        ${socialLinks}
        <button class="cover-open" type="button" data-goto="home"><i class="fa-solid fa-arrow-left-long"></i> Back to the start</button>
        <span class="cover-mark" aria-hidden="true">SS</span>
    </div>
</div>`;

const profileHTML = () => `<div class="profile">
    <figure class="portrait">
        <div class="portrait-frame"><img src="profile.jpeg" alt="Portrait of Shreeya S"></div>
        <figcaption class="avatar-sticker" aria-label="Shreeya S, software developer"><span>SS</span><strong>Software developer</strong><i class="fa-solid fa-code" aria-hidden="true"></i></figcaption>
    </figure>
    <p class="profile-name">Shreeya S</p>
    <p class="profile-place">SRM IST, Ramapuram · Chennai</p>
    <div class="facts"><div><strong>6</strong><span>Internship roles</span></div><div><strong>15</strong><span>Projects built</span></div></div>
    <div class="profile-links">
        <a class="profile-email" href="mailto:shreeyas010@gmail.com">shreeyas010@gmail.com</a>
        ${socialLinks}
    </div>
</div>`;

const colophonHTML = () => `<div class="colophon">
    <span class="colophon-mark">SS</span>
    <p>© 2026 Shreeya S</p>
    <p>Software developer · <a href="https://github.com/shreeyasriram10/SHREE-PORTFOLIO" target="_blank" rel="noreferrer">source on GitHub</a></p>
</div>`;

/* ---------- Content stream (flows across pages) ---------- */
function projectEntry(project) {
    const featured = Number(project.number) <= 3;
    const link = project.repo ? `<a class="project-link" href="${githubBase}${project.repo}" target="_blank" rel="noreferrer">GitHub <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : `<p class="unverified">Links not published</p>`;
    return `<article class="project-card${featured ? " project-highlight" : ""}">
        <div class="project-top"><span class="project-number">${project.number} / 15</span><span class="project-category">${esc(project.category)}</span>${featured ? `<span class="featured">Featured</span>` : ""}</div>
        <h3>${esc(project.name)}</h3>
        <p class="project-problem"><strong>Problem:</strong> ${esc(project.problem)}</p>
        <p class="project-contribution"><strong>Contribution:</strong> ${esc(project.contribution)}</p>
        <div class="project-foot"><div class="project-tags">${project.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>${link}</div>
        ${project.evidence ? `<p class="project-evidence"><i class="fa-solid fa-circle-check"></i> ${esc(project.evidence)}</p>` : ""}
    </article>`;
}

function contentStream() {
    const blocks = [];
    const add = (section, html, extra = {}) => blocks.push({ section, html, ...extra });

    add("home", `<div class="hero">
        <p class="eyebrow"><span class="status-dot"></span> Computer Science · Software development</p>
        <h1 class="hero-title">Computer Science Student | Full-Stack Development &amp; Applied AI</h1>
        <p class="hero-lead">I’m Shreeya, a Computer Science student at SRM IST building practical web applications and applied AI projects. I focus on clear thinking, useful interfaces, and software that solves a real problem.</p>
        <div class="hero-actions">
            <button class="button button-primary" type="button" data-goto="projects">Explore my work <i class="fa-solid fa-arrow-down"></i></button>
            <a class="button button-ghost" href="${RESUME}" download>Download resume <i class="fa-solid fa-download"></i></a>
        </div>
    </div>`);

    add("about", sectionHead("01 / About", "A developer focused on <em>useful outcomes.</em>"), { head: true });
    add("about", `<p class="large-copy dropcap">I’m a B.Tech Computer Science and Engineering student at SRM Institute of Science and Technology, Ramapuram, Chennai, graduating in 2028. I turn ideas into thoughtful, usable software — from responsive web applications to data and machine-learning projects.</p>`);
    add("about", `<p class="body-copy">I value reliable implementation, accessible interfaces, and collaboration that improves the result. My experience spans software development, research, technical communities, and practical problem solving.</p>`);

    // Skills — search filters groups and tags exactly as on the original site
    const skillQ = state.skillQ.toLowerCase().trim();
    const groups = skillGroups.map(([name, icon, skills]) => [name, icon, skills.filter((skill) => skill.toLowerCase().includes(skillQ))]).filter(([, , skills]) => skills.length);
    add("skills", `${sectionHead("02 / Technical skills", "Tools I use to move from idea to <em>implementation.</em>", "A practical overview of the languages, frameworks, tools, and engineering concepts I work with.")}
        <label class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input class="js-skill-search" type="search" placeholder="Search skills..." aria-label="Search skills" value="${esc(state.skillQ)}"></label>
        <p class="empty-state"${groups.length ? " hidden" : ""}>No skills match that search.</p>`, { head: true });
    groups.forEach(([name, icon, skills]) => add("skills", `<div class="skill-category"><h3>${esc(name)}</h3><div class="skill-tags">${skills.map((skill) => `<span class="skill-tag">${esc(skill)}</span>`).join("")}</div></div>`, { container: "skills-list" }));

    add("experience", sectionHead("03 / Experience", "Experience built through <em>real delivery.</em>", "Selected roles across software development, research, web development, and applied machine learning. Expand an entry to read more."), { head: true });
    experiences.forEach((item) => add("experience", `<article class="experience-item"><div class="experience-date">${esc(item.date)}</div><div class="experience-card"><h3>${esc(item.role)}</h3><p class="experience-meta">${esc(item.org)} · ${esc(item.mode)}</p><details><summary>View contributions</summary><ul>${item.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join("")}</ul></details></div></article>`, { container: "experience-list" }));

    // Projects — search + filter re-typeset the matching entries
    const projQ = state.projQ.toLowerCase().trim();
    const categories = ["All", ...new Set(projects.map((project) => project.category))];
    const shown = projects.filter((project) => (state.projFilter === "All" || project.category === state.projFilter) && [project.name, project.category, project.problem, project.contribution, ...project.tags].join(" ").toLowerCase().includes(projQ));
    add("projects", `${sectionHead("04 / Selected projects", "Work shaped by <em>practical problems.</em>", "Three highlighted projects first, then the rest — filter by area or search by name.")}
        <div class="project-tools">
            <label class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input class="js-project-search" type="search" placeholder="Search projects..." aria-label="Search projects" value="${esc(state.projQ)}"></label>
            <div class="filter-list" role="group" aria-label="Filter projects">${categories.map((category) => `<button class="filter-button${category === state.projFilter ? " active" : ""}" type="button" data-filter="${esc(category)}" aria-pressed="${category === state.projFilter}">${esc(category)}</button>`).join("")}</div>
        </div>
        <p class="empty-state"${shown.length ? " hidden" : ""}>No projects match those filters.</p>`, { head: true });
    shown.forEach((project) => add("projects", projectEntry(project), { container: "project-list", project: project.number }));

    add("leadership", sectionHead("05 / Leadership & recognition", "Contributing beyond the <em>code.</em>"), { head: true });
    leadership.forEach(([title, meta, description]) => add("leadership", `<article class="leadership-card"><h3>${esc(title)}</h3><p class="experience-meta">${esc(meta)}</p><p>${esc(description)}</p></article>`, { container: "leadership-list" }));

    const certQ = state.certQ.toLowerCase().trim();
    const certs = certifications.filter(([name, issuer]) => `${name} ${issuer}`.toLowerCase().includes(certQ));
    add("certifications", `${sectionHead("06 / Certifications", "Continuous learning with <em>purpose.</em>", "Selected credentials and learning milestones, listed with the issuing organization where available.")}
        <label class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input class="js-cert-search" type="search" placeholder="Search certifications..." aria-label="Search certifications" value="${esc(state.certQ)}"></label>
        <p class="empty-state"${certs.length ? " hidden" : ""}>No certifications match that search.</p>`, { head: true });
    certs.forEach(([name, issuer]) => add("certifications", `<div class="cert-card"><h3>${esc(name)}</h3><p>${esc(issuer)}</p></div>`, { container: "cert-list" }));

    add("contact", `${sectionHead("07 / Contact", "Have a problem worth <em>solving?</em>", "For opportunities, collaborations, or a thoughtful exchange, reach out directly.")}
        <a class="email-link" href="mailto:shreeyas010@gmail.com">shreeyas010@gmail.com <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`, { head: true });
    add("contact", `<form class="contact-card js-contact-form" novalidate>
        <div class="contact-card-top"><span>Let’s connect</span><i class="fa-regular fa-paper-plane"></i></div>
        <p>Share a little about your project or opportunity and I’ll get back to you.</p>
        <div class="form-row">
            <div class="form-field"><label>Your name<input name="name" type="text" autocomplete="name" placeholder="Your name" required></label></div>
            <div class="form-field"><label>Your email<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label></div>
        </div>
        <div class="form-field"><label>Your message<textarea name="message" rows="3" placeholder="Tell me what you’re working on..." required></textarea></label></div>
        <button class="button button-primary" type="submit">Send email <i class="fa-regular fa-envelope"></i></button>
        <span class="copy-status js-contact-status" role="status" aria-live="polite"></span>
    </form>`);
    return blocks;
}

/* ---------- Measuring paginator ---------- */
let measurer;
function measureBody() {
    if (!measurer) {
        measurer = document.createElement("div");
        measurer.className = "measure-wrap";
        measurer.setAttribute("aria-hidden", "true");
        measurer.innerHTML = `<div class="measure face"><div class="face-inner kind-page"><div class="running"><span>Measure</span></div><div class="page-body"></div><div class="folio">00</div></div></div>`;
        document.body.appendChild(measurer);
    }
    measurer.className = `measure-wrap mode-${state.mode}`;
    return $(".page-body", measurer);
}

function paginate(blocks) {
    const body = measureBody();
    const out = [];
    let onPage = [];
    body.innerHTML = "";
    const over = () => body.scrollHeight > body.clientHeight + 1;
    const flush = () => {
        if (!body.childElementCount) return;
        out.push({ html: body.innerHTML, blocks: onPage });
        body.innerHTML = "";
        onPage = [];
    };
    const place = (block) => {
        let parent = body, created = null;
        if (block.container) {
            const last = body.lastElementChild;
            if (last && last.classList.contains(block.container)) parent = last;
            else { created = document.createElement("div"); created.className = block.container; body.appendChild(created); parent = created; }
        }
        const before = parent.childElementCount;
        parent.insertAdjacentHTML("beforeend", block.html);
        const nodes = [...parent.children].slice(before);
        return () => { nodes.forEach((node) => node.remove()); if (created) created.remove(); };
    };
    blocks.forEach((block, i) => {
        const hadContent = body.childElementCount > 0;
        if (block.section === "home" && hadContent) flush();
        const undo = place(block);
        let tooTall = over();
        // A heading never ends a page: it must fit together with its first entry
        if (!tooTall && block.head && blocks[i + 1]) { const undoNext = place(blocks[i + 1]); tooTall = over(); undoNext(); }
        if (tooTall && hadContent) { undo(); flush(); place(block); }
        onPage.push(block);
    });
    flush();
    return out;
}

function fitScale(html) {
    const body = measureBody();
    const inner = body.parentElement;
    body.innerHTML = html;
    let scale = 1;
    while (body.scrollHeight > body.clientHeight + 1 && scale > 0.7) {
        scale -= 0.03;
        inner.style.fontSize = `calc(var(--k) * 15px * ${scale.toFixed(2)})`;
    }
    inner.style.fontSize = "";
    body.innerHTML = "";
    return scale < 1 ? scale.toFixed(2) : null;
}

function buildPageList(mode) {
    const list = [];
    const add = (section, kind, html, extra = {}) => list.push({ section, kind, html, ...extra });
    add("cover", "cover", coverHTML());
    const profile = profileHTML();
    add("home", "profile", profile, { fit: fitScale(profile) });
    const projectPage = {};
    paginate(contentStream()).forEach((page) => {
        page.blocks.forEach((block) => { if (block.project) projectPage[block.project] = list.length; });
        add(page.blocks[0].section, "page", page.html, { sections: [...new Set(page.blocks.map((block) => block.section))] });
    });
    const colophon = colophonHTML();
    add("end", "page", colophon, { fit: fitScale(colophon) });
    if (mode === "spread" && list.length % 2 === 0) add("end", "blank", "");
    add("end", "backcover", backCoverHTML());
    sectionStart = {};
    list.forEach((page, index) => (page.sections || [page.section]).forEach((section) => { if (!(section in sectionStart)) sectionStart[section] = index; }));
    sectionStart.home = 1;
    state.projectPage = projectPage;
    return list;
}

function pageFace(page, index, side) {
    if (page.kind === "cover" || page.kind === "backcover") return `<div class="face-inner kind-${page.kind}">${page.html}</div>`;
    if (page.kind === "blank") return `<div class="face-inner kind-blank"></div>`;
    const running = page.kind === "profile" ? "" : (side === "left" && state.mode === "spread" ? "Shreeya S" : SECTION_LABELS[page.section]);
    const corner = state.mode === "single" ? "" : side === "right"
        ? `<button class="corner corner-next" type="button" data-dir="next" aria-label="Next page" tabindex="-1"></button>`
        : `<button class="corner corner-prev" type="button" data-dir="prev" aria-label="Previous page" tabindex="-1"></button>`;
    return `<div class="face-inner kind-${page.kind}"${page.fit ? ` style="font-size: calc(var(--k) * 15px * ${page.fit})"` : ""}>
        <div class="running">${running ? `<span>${esc(running)}</span>` : ""}</div>
        <div class="page-body">${page.html}</div>
        <div class="folio">${page.kind === "page" ? index : ""}</div>
        ${corner}
    </div>`;
}

/* ---------- Sizing ---------- */
const book = $("#book");
let leaves = [];

function viewport() {
    const vv = window.visualViewport;
    const vw = Math.min(document.documentElement.clientWidth || window.innerWidth, window.innerWidth);
    const vh = Math.min(document.documentElement.clientHeight || window.innerHeight, vv ? vv.height : window.innerHeight);
    return { vw, vh };
}

function computeSize() {
    const { vw, vh } = viewport();
    const spread = vw >= 900 && vh >= 500 && vw / vh > 1.15;
    const root = document.documentElement.style;
    let pw, ph, k;
    if (spread) {
        ph = Math.min(vh - 142, 880);
        pw = Math.min(ph * 0.72, (vw - 280) / 2);
        ph = Math.min(ph, pw / 0.64);
        k = Math.max(0.88, Math.min(1, pw / 540));
    } else {
        const avail = vh - 52 - 88;
        pw = Math.min(vw - 28, 620, avail * 0.78);
        ph = Math.min(avail, pw / 0.6);
        k = Math.max(0.9, Math.min(1, pw / 440));
    }
    root.setProperty("--pw", `${Math.round(pw)}px`);
    root.setProperty("--ph", `${Math.round(ph)}px`);
    root.setProperty("--k", k.toFixed(3));
    document.body.classList.toggle("narrow-pages", pw / k < 420);
    state.size = `${Math.round(pw)}x${Math.round(ph)}`;
    return spread ? "spread" : "single";
}

/* ---------- Build ---------- */
function build(mode) {
    state.mode = mode;
    document.body.dataset.mode = mode;
    book.className = `book mode-${mode}`;
    pages = buildPageList(mode);
    leaves = [];
    book.innerHTML = `<div class="board"></div><div class="stack stack-left"></div><div class="stack stack-right"></div>${mode === "spread" ? `<div class="ribbon" aria-hidden="true"></div>` : ""}`;
    const perLeaf = mode === "spread" ? 2 : 1;
    for (let i = 0; i < pages.length; i += perLeaf) {
        const leaf = document.createElement("div");
        leaf.className = "leaf";
        const front = pages[i];
        const back = mode === "spread" ? pages[i + 1] : null;
        leaf.innerHTML = `<div class="face front${front.kind === "cover" || front.kind === "backcover" ? " is-cover" : ""}" data-page="${i}">${pageFace(front, i, "right")}</div>
            <div class="face back${back && back.kind === "backcover" ? " is-cover" : ""}"${back ? ` data-page="${i + 1}"` : ""}>${back ? pageFace(back, i + 1, "left") : `<div class="face-inner kind-blank"></div>`}</div>`;
        book.appendChild(leaf);
        leaves.push(leaf);
    }
    renderContents();
}

/* ---------- Rendering ---------- */
const lastLeafIndex = () => (state.mode === "spread" ? leaves.length : leaves.length - 1);
const visiblePages = () => {
    if (state.mode === "single") return [state.flipped];
    const f = state.flipped, list = [];
    if (f > 0) list.push(2 * f - 1);
    if (f < leaves.length) list.push(2 * f);
    return list;
};
const currentPage = () => {
    const visible = visiblePages();
    if (visible.length === 1) return visible[0];
    const [left, right] = visible;
    const usable = (p) => pages[p].kind === "page" && pages[p].section !== "end";
    if (pages[left].kind === "profile") return right;
    const starts = (p) => usable(p) && (pages[p].sections || []).some((section) => sectionStart[section] === p);
    if (starts(left)) return left;
    if (starts(right)) return right;
    return usable(left) ? left : right;
};
const leafZ = (i) => (i < state.flipped ? 10 + i : 10 + leaves.length - i);

function renderLeaves() {
    leaves.forEach((leaf, i) => {
        leaf.classList.add("instant");
        leaf.classList.toggle("flipped", i < state.flipped);
        leaf.classList.toggle("gone", state.mode === "single" && i < state.flipped);
        leaf.style.zIndex = leafZ(i);
    });
    requestAnimationFrame(() => requestAnimationFrame(() => leaves.forEach((leaf) => leaf.classList.remove("instant"))));
    renderBook();
}

function renderBook() {
    const last = lastLeafIndex();
    book.classList.toggle("closed-front", state.mode === "spread" && state.flipped === 0);
    book.classList.toggle("closed-back", state.mode === "spread" && state.flipped === last);
    const layers = (count, dir) => Array.from({ length: count }, (_, k) => `${dir * (k + 1)}px ${Math.ceil((k + 1) / 2)}px 0 ${k % 2 ? "#ddd0bf" : "#f3ebdf"}`).join(",") || "none";
    const left = state.mode === "spread" ? Math.round((state.flipped / last) * 6) : 0;
    const right = Math.round(((last - state.flipped) / Math.max(1, last)) * 6);
    $(".stack-left", book).style.boxShadow = layers(left, -1);
    $(".stack-right", book).style.boxShadow = layers(right, 1);
}

function updateChrome() {
    const visible = visiblePages();
    $$(".face[data-page]", book).forEach((face) => {
        const show = visible.includes(Number(face.dataset.page));
        face.inert = !show;
        face.setAttribute("aria-hidden", String(!show));
    });
    $$(".face:not([data-page])", book).forEach((face) => { face.inert = true; });
    const page = currentPage();
    const section = pages[page].sections ? (pages[page].sections.find((id) => sectionStart[id] === page) || pages[page].section) : pages[page].section;
    const last = lastLeafIndex();
    const atStart = state.flipped === 0;
    const atEnd = state.flipped === last;
    $("#prevBtn").disabled = atStart;
    $("#nextBtn").disabled = atEnd;
    const numbered = visible.filter((p) => pages[p].kind === "page");
    const total = pages.filter((p) => p.kind === "page").length;
    $("#readerCount").textContent = atStart ? "Cover" : atEnd ? "Back cover" : numbered.length ? `${numbered.join("–")} / ${total + 1}` : "Profile";
    $("#readerSection").textContent = atStart ? "Shreeya S" : SECTION_LABELS[section];
    $("#readerProgress").style.width = `${(state.flipped / last) * 100}%`;
    $$(".bookmark").forEach((mark) => {
        const active = mark.dataset.goto === section;
        mark.classList.toggle("active", active);
        mark.toggleAttribute("aria-current", active);
    });
    $$("#contentsList button").forEach((item) => item.classList.toggle("current", item.dataset.goto === section));
    document.body.classList.toggle("is-closed", atStart || atEnd);
    if (atStart) history.replaceState(null, "", location.pathname + location.search);
    else if (BOOKMARKS.includes(section)) history.replaceState(null, "", `#${section}`);
}

/* ---------- Turning ---------- */
const TURN_MS = reduceMotion ? 0 : 900;

function turnLeaf(i, forward, delay = 0) {
    const leaf = leaves[i];
    if (!leaf) return;
    setTimeout(() => {
        leaf.classList.remove("gone", "dragging");
        leaf.style.transform = "";
        leaf.style.zIndex = String(200 + (forward ? i : leaves.length - i));
        leaf.classList.add("turning");
        leaf.classList.toggle("flipped", forward);
        clearTimeout(leaf._t);
        leaf._t = setTimeout(() => {
            leaf.classList.remove("turning");
            leaf.style.zIndex = leafZ(i);
            if (state.mode === "single" && i < state.flipped) leaf.classList.add("gone");
        }, TURN_MS + 60);
    }, delay);
}

function flipTo(target) {
    target = Math.max(0, Math.min(lastLeafIndex(), target));
    if (target === state.flipped) return;
    state.interacted = true;
    const forward = target > state.flipped;
    const order = [];
    if (forward) for (let i = state.flipped; i < target; i++) order.push(i);
    else for (let i = state.flipped - 1; i >= target; i--) order.push(i);
    const stagger = order.length > 1 ? Math.max(40, 300 / order.length) : 0;
    order.forEach((i, k) => turnLeaf(i, forward, reduceMotion ? 0 : k * stagger));
    state.flipped = target;
    renderBook();
    updateChrome();
}

const pageToLeaf = (index) => (state.mode === "spread" ? Math.ceil(index / 2) : index);
const goToPage = (index) => flipTo(pageToLeaf(Math.max(0, Math.min(pages.length - 1, index))));
const goToSection = (id) => { if (id in sectionStart) goToPage(sectionStart[id]); };
const step = (direction) => flipTo(state.flipped + direction);

/* ---------- Touch: the page follows the finger ---------- */
function bindDrag() {
    let drag = null;
    const stage = $("#stage");
    stage.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" || event.target.closest("input, textarea, select, button, a, summary, label, .filter-list")) return;
        drag = { x: event.clientX, y: event.clientY, id: event.pointerId, decided: false, leaf: null, forward: true, dx: 0, t: performance.now() };
    });
    stage.addEventListener("pointermove", (event) => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
        if (!drag.decided) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
            if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
            drag.decided = true;
            drag.forward = dx < 0;
            const index = drag.forward ? state.flipped : state.flipped - 1;
            if (index < 0 || (drag.forward && state.flipped >= lastLeafIndex())) { drag = null; return; }
            drag.leaf = leaves[index];
            drag.index = index;
            drag.leaf.classList.remove("gone");
            drag.leaf.classList.add("dragging");
            drag.leaf.style.zIndex = "400";
            try { stage.setPointerCapture(event.pointerId); } catch (error) { /* ignore */ }
        }
        drag.dx = dx;
        const width = book.getBoundingClientRect().width / (state.mode === "spread" ? 2 : 1);
        const p = Math.max(0, Math.min(1, (drag.forward ? -dx : dx) / width));
        const angle = drag.forward ? -180 * p : -180 + 180 * p;
        drag.leaf.style.transform = `perspective(2200px) rotateY(${angle}deg)`;
    });
    const end = (event) => {
        if (!drag || event.pointerId !== drag.id) return;
        const current = drag;
        drag = null;
        if (!current.decided || !current.leaf) return;
        const width = book.getBoundingClientRect().width / (state.mode === "spread" ? 2 : 1);
        const p = Math.abs(current.dx) / width;
        const fast = Math.abs(current.dx) / (performance.now() - current.t) > 0.5;
        const commit = p > 0.28 || fast;
        current.leaf.classList.remove("dragging");
        if (commit) {
            state.interacted = true;
            state.flipped += current.forward ? 1 : -1;
            turnLeaf(current.index, current.forward);
            renderBook();
            updateChrome();
        } else {
            current.leaf.style.transform = "";
            current.leaf.classList.add("turning");
            setTimeout(() => {
                current.leaf.classList.remove("turning");
                current.leaf.style.zIndex = leafZ(current.index);
                if (state.mode === "single" && current.index < state.flipped) current.leaf.classList.add("gone");
            }, TURN_MS);
        }
    };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
}

/* ---------- Contents dialog ---------- */
function renderContents() {
    $("#contentsList").innerHTML = CONTENTS.map(([num, label, id]) => `<li><button type="button" data-goto="${id}"><span class="c-num">${num}</span><span class="c-label">${esc(label)}</span><span class="c-dots" aria-hidden="true"></span><span class="c-page">${id in sectionStart ? sectionStart[id] : ""}</span></button></li>`).join("");
}

/* ---------- Rebuild (filters, resize) ---------- */
function rebuild(mode = state.mode, keepFocus = null) {
    const flipped = state.flipped;
    build(mode);
    state.flipped = Math.min(flipped, lastLeafIndex());
    renderLeaves();
    updateChrome();
    if (keepFocus) {
        const input = $$(`.${keepFocus.cls}`, book).find((el) => !el.closest(".face").inert);
        if (input) { input.focus({ preventScroll: true }); try { input.setSelectionRange(keepFocus.start, keepFocus.end); } catch (error) { /* ignore */ } }
    }
}

/* ---------- Events ---------- */
function bindEvents() {
    document.addEventListener("click", (event) => {
        const go = event.target.closest("[data-goto]");
        if (go) {
            event.preventDefault();
            const dialog = $("#contentsDialog");
            if (dialog.open) dialog.close();
            goToSection(go.dataset.goto);
            return;
        }
        if (event.target.closest("[data-open-contents]")) { $("#contentsDialog").showModal(); return; }
        if (event.target.closest("[data-close-contents]") || event.target === $("#contentsDialog")) { $("#contentsDialog").close(); return; }
        const corner = event.target.closest(".corner");
        if (corner) { step(corner.dataset.dir === "next" ? 1 : -1); return; }
        const filter = event.target.closest(".filter-button");
        if (filter) { state.projFilter = filter.dataset.filter; rebuild(); return; }
        if (state.mode === "spread" && event.target.closest(".leaf .is-cover") && !event.target.closest("a, button")) step(state.flipped === 0 ? 1 : -1);
    });

    let typing;
    document.addEventListener("input", (event) => {
        const t = event.target;
        let cls = null;
        if (t.matches(".js-skill-search")) { state.skillQ = t.value; cls = "js-skill-search"; }
        else if (t.matches(".js-project-search")) { state.projQ = t.value; cls = "js-project-search"; }
        else if (t.matches(".js-cert-search")) { state.certQ = t.value; cls = "js-cert-search"; }
        else return;
        clearTimeout(typing);
        typing = setTimeout(() => rebuild(state.mode, { cls, start: t.selectionStart, end: t.selectionEnd }), 260);
    });

    document.addEventListener("submit", (event) => {
        const form = event.target.closest(".js-contact-form");
        if (!form) return;
        event.preventDefault();
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();
        const status = $(".js-contact-status", form);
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

    $("#prevBtn").addEventListener("click", () => step(-1));
    $("#nextBtn").addEventListener("click", () => step(1));

    document.addEventListener("keydown", (event) => {
        if ($("#contentsDialog").open || event.target.closest("input, textarea, select, [contenteditable]")) return;
        if (event.key === "ArrowRight" || event.key === "PageDown") { event.preventDefault(); step(1); }
        else if (event.key === "ArrowLeft" || event.key === "PageUp") { event.preventDefault(); step(-1); }
        else if (event.key === "Home") goToPage(0);
        else if (event.key === "End") goToPage(pages.length - 1);
    });

    bindDrag();

    let resizeTimer;
    const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const before = state.size, beforeMode = state.mode;
            const section = pages[currentPage()].section;
            const atStart = state.flipped === 0;
            const mode = computeSize();
            if (mode === beforeMode && state.size === before) return;
            build(mode);
            state.flipped = atStart ? 0 : pageToLeaf(sectionStart[section] ?? 1);
            renderLeaves();
            updateChrome();
        }, 160);
    };
    window.addEventListener("resize", onResize);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", onResize);
}

function renderBookmarks() {
    $("#bookmarks").innerHTML = BOOKMARKS.map((id) => `<button class="bookmark" type="button" data-goto="${id}">${SECTION_LABELS[id]}</button>`).join("");
}

async function init() {
    const hash = location.hash.replace("#", "");
    renderBookmarks();
    const mode = computeSize();
    if (document.fonts && document.fonts.ready) await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))]);
    build(mode);
    state.flipped = 0;
    renderLeaves();
    updateChrome();
    bindEvents();
    document.body.classList.add("ready");
    if (hash && hash in sectionStart) setTimeout(() => goToSection(hash), reduceMotion ? 0 : 500);
    else if (!reduceMotion) setTimeout(() => { if (!state.interacted && state.flipped === 0) flipTo(1); }, 1400);
}

init();
