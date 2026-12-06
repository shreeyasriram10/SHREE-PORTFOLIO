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
   Content above is unchanged from the original site. Everything below lays
   that content out as pages of a 3D hardcover book. Pages are paginated by
   measuring, so content flows onto the next page instead of scrolling.
   ========================================================================== */
const iconForCategory = { "AI / ML": "fa-brain", "Full-stack": "fa-code", "Web applications": "fa-window-maximize", "Data analysis": "fa-chart-column", "Social impact": "fa-hand-holding-heart", Other: "fa-folder-open" };
const SECTION_LABELS = { cover: "Shreeya S", home: "Home", contents: "Contents", about: "About", skills: "Skills", experience: "Experience", projects: "Projects", leadership: "Leadership", certifications: "Certifications", contact: "Contact", end: "Shreeya S" };
const BOOKMARKS = ["home", "about", "skills", "experience", "projects", "leadership", "certifications", "contact"];
const RESUME = "Shreeya updated resume for companies.pdf";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const state = { mode: null, flipped: 0, page: 0, skillQ: "", projQ: "", projFilter: "All", certQ: "", size: "" };
let pages = [];
let sectionStart = {};

/* ---------- Shared fragments ---------- */
const socialLinks = `<div class="social-links" aria-label="Social links">
    <a href="https://github.com/shreeyasriram10" target="_blank" rel="noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
    <a href="https://www.linkedin.com/in/shreeya010" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
    <a href="mailto:shreeyas010@gmail.com" aria-label="Email"><i class="fa-regular fa-envelope"></i></a>
</div>`;

const chapter = (num, eyebrow, title, intro) => `<header class="chapter-head">
    <span class="chapter-num" aria-hidden="true">${num}</span>
    <p class="eyebrow">${eyebrow}</p>
    <h2>${title}</h2>
    ${intro ? `<p class="page-intro">${intro}</p>` : ""}
    <span class="rule" aria-hidden="true"><i></i></span>
</header>`;

/* ---------- Fixed pages ---------- */
const coverHTML = () => `<div class="cover">
    <div class="cover-frame">
        <span class="corner-orn tl"></span><span class="corner-orn tr"></span><span class="corner-orn bl"></span><span class="corner-orn br"></span>
        <div class="monogram"><span>SS</span></div>
        <p class="cover-kicker">Portfolio · 2026</p>
        <h1 class="cover-title">Shreeya S</h1>
        <span class="cover-divider" aria-hidden="true"></span>
        <p class="cover-sub">Computer Science Student | Full-Stack Development &amp; Applied AI</p>
        <button class="cover-open" type="button" data-goto="home">Open the book <i class="fa-solid fa-arrow-right"></i></button>
    </div>
</div>`;

const backCoverHTML = () => `<div class="cover cover-back">
    <div class="cover-frame">
        <div class="monogram small"><span>SS</span></div>
        <p class="cover-kicker">Have a problem worth solving?</p>
        <a class="back-email" href="mailto:shreeyas010@gmail.com">shreeyas010@gmail.com</a>
        ${socialLinks}
        <button class="cover-open ghost" type="button" data-goto="home"><i class="fa-solid fa-rotate-left"></i> Back to the start</button>
    </div>
</div>`;

const portraitHTML = () => `<div class="endpaper-art">
    <figure class="portrait">
        <div class="portrait-frame"><img src="profile.jpeg" alt="Portrait of Shreeya S"></div>
        <div class="avatar-sticker" aria-label="Shreeya S, software developer"><span>SS</span><strong>Software developer</strong><i class="fa-solid fa-code" aria-hidden="true"></i></div>
    </figure>
</div>`;

const homeHTML = () => `<div class="hero">
    <p class="eyebrow"><span class="status-dot"></span> Computer Science · Software development</p>
    <h1 class="hero-title">Computer Science Student | Full-Stack Development &amp; Applied AI</h1>
    <span class="rule" aria-hidden="true"><i></i></span>
    <p class="hero-lead">I’m Shreeya, a Computer Science student at SRM IST building practical web applications and applied AI projects. I focus on clear thinking, useful interfaces, and software that solves a real problem.</p>
    <div class="hero-actions">
        <button class="button button-primary" type="button" data-goto="projects">Explore my work <i class="fa-solid fa-arrow-down"></i></button>
        <a class="button button-ghost" href="${RESUME}" download>Download resume <i class="fa-solid fa-download"></i></a>
    </div>
    ${socialLinks}
</div>`;

const contentsHTML = () => {
    const rows = [["01", "About", "about"], ["02", "Technical skills", "skills"], ["03", "Experience", "experience"], ["04", "Selected projects", "projects"], ["05", "Leadership & recognition", "leadership"], ["06", "Certifications", "certifications"], ["07", "Contact", "contact"]];
    return `<header class="chapter-head plain"><p class="eyebrow">Shreeya S · Software developer</p><h2>Contents</h2><span class="rule" aria-hidden="true"><i></i></span></header>
    <ol class="toc">${rows.map(([num, label, id]) => `<li><button type="button" data-goto="${id}"><span class="toc-num">${num}</span><span class="toc-label">${esc(label)}</span><span class="toc-dots" aria-hidden="true"></span><span class="toc-page">{{SEC:${id}}}</span></button></li>`).join("")}</ol>`;
};

const aboutHTML = () => `${chapter("01", "01 / About", "A developer focused on <em>useful outcomes.</em>")}
    <p class="large-copy dropcap">I’m a B.Tech Computer Science and Engineering student at SRM Institute of Science and Technology, Ramapuram, Chennai, graduating in 2028. I turn ideas into thoughtful, usable software — from responsive web applications to data and machine-learning projects.</p>
    <p class="body-copy">I value reliable implementation, accessible interfaces, and collaboration that improves the result. My experience spans software development, research, technical communities, and practical problem solving.</p>
    <div class="facts"><div><strong>6</strong><span>Internship roles</span></div><div><strong>15</strong><span>Projects built</span></div></div>`;

const colophonHTML = () => `<div class="colophon">
    <span class="fleuron" aria-hidden="true">❦</span>
    <div class="monogram ink"><span>SS</span></div>
    <p>© 2026 Shreeya S</p>
    <p>Software developer · <a href="https://github.com/shreeyasriram10/SHREE-PORTFOLIO" target="_blank" rel="noreferrer">source on GitHub</a></p>
</div>`;

const ornamentHTML = (next) => `<div class="ornament-page"><span class="fleuron" aria-hidden="true">❦</span>${next ? `<p class="ornament-next">${esc(next)}</p>` : ""}</div>`;

/* ---------- Flowing sections: a list of blocks each ---------- */
function sectionBlocks() {
    const categories = ["All", ...new Set(projects.map((project) => project.category))];
    return [
        { id: "skills", blocks: [
            { html: `${chapter("02", "02 / Technical skills", "Tools I use to move from idea to <em>implementation.</em>", "A practical overview of the languages, frameworks, tools, and engineering concepts I work with.")}
                <label class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input class="js-skill-search" type="search" placeholder="Search skills..." aria-label="Search skills"></label>
                <p class="empty-state js-skills-empty" hidden>No skills match that search.</p>` },
            ...skillGroups.map(([name, icon, skills]) => ({ container: "skills-grid", html: `<article class="skill-category" data-skills="${esc(skills.join("|").toLowerCase())}"><h3><i class="fa-solid ${icon}" aria-hidden="true"></i><span>${esc(name)}</span></h3><div class="skill-tags">${skills.map((skill) => `<span class="skill-tag" data-skill="${esc(skill.toLowerCase())}">${esc(skill)}</span>`).join("")}</div></article>` }))
        ] },
        { id: "experience", blocks: [
            { html: chapter("03", "03 / Experience", "Experience built through <em>real delivery.</em>", "Selected roles across software development, research, web development, and applied machine learning. Expand an entry to read more.") },
            ...experiences.map((item) => ({ container: "experience-list", html: `<article class="experience-item"><div class="experience-date">${esc(item.date)}</div><div class="experience-card"><h3>${esc(item.role)}</h3><p class="experience-meta">${esc(item.org)} · ${esc(item.mode)}</p><details><summary>View contributions</summary><ul>${item.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join("")}</ul></details></div></article>` }))
        ] },
        { id: "projects", blocks: [
            { html: `${chapter("04", "04 / Selected projects", "Work shaped by <em>practical problems.</em>", "Three highlighted projects first, then the rest — filter by area or search by name.")}
                <label class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input class="js-project-search" type="search" placeholder="Search projects..." aria-label="Search projects"></label>
                <div class="filter-list" role="group" aria-label="Filter projects">${categories.map((category) => `<button class="filter-button${category === "All" ? " active" : ""}" type="button" data-filter="${esc(category)}">${esc(category)}</button>`).join("")}</div>
                <p class="empty-state js-projects-empty" hidden>No projects match those filters.</p>` },
            ...projects.map((project) => ({ container: "project-index", tag: "ol", html: `<li data-category="${esc(project.category)}" data-search="${esc([project.name, project.category, project.problem, project.contribution, ...project.tags].join(" ").toLowerCase())}"><button type="button" data-goto-project="${project.number}"><span class="pi-num">${project.number}</span><span class="pi-name">${esc(project.name)}</span><span class="pi-cat">${esc(project.category)}</span><span class="pi-page">p.&nbsp;{{PRJ:${project.number}}}</span></button></li>` })),
            { newPage: true },
            ...projects.map((project) => ({ container: "project-list", html: projectEntry(project), project: project.number }))
        ] },
        { id: "leadership", blocks: [
            { html: chapter("05", "05 / Leadership & recognition", "Contributing beyond the <em>code.</em>") },
            ...leadership.map(([title, meta, description, icon]) => ({ container: "leadership-grid", html: `<article class="leadership-card"><i class="fa-solid ${icon}" aria-hidden="true"></i><div><h3>${esc(title)}</h3><p class="experience-meta">${esc(meta)}</p><p>${esc(description)}</p></div></article>` }))
        ] },
        { id: "certifications", blocks: [
            { html: `${chapter("06", "06 / Certifications", "Continuous learning with <em>purpose.</em>", "Selected credentials and learning milestones, listed with the issuing organization where available.")}
                <label class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input class="js-cert-search" type="search" placeholder="Search certifications..." aria-label="Search certifications"></label>
                <p class="empty-state js-certs-empty" hidden>No certifications match that search.</p>` },
            ...certifications.map(([name, issuer]) => ({ container: "certifications-grid", html: `<article class="cert-card" data-search="${esc(`${name} ${issuer}`.toLowerCase())}"><h3>${esc(name)}</h3><p>${esc(issuer)}</p></article>` }))
        ] },
        { id: "contact", blocks: [
            { html: chapter("07", "07 / Contact", "Have a problem worth <em>solving?</em>", "For opportunities, collaborations, or a thoughtful exchange, reach out directly.") + `<a class="email-link" href="mailto:shreeyas010@gmail.com">shreeyas010@gmail.com <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` },
            { html: `<form class="contact-card js-contact-form" novalidate>
                <div class="contact-card-top"><span>Let’s connect</span><i class="fa-regular fa-paper-plane"></i></div>
                <p>Share a little about your project or opportunity and I’ll get back to you.</p>
                <div class="form-row">
                    <div class="form-field"><label>Your name<input name="name" type="text" autocomplete="name" placeholder="Your name" required></label></div>
                    <div class="form-field"><label>Your email<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label></div>
                </div>
                <div class="form-field"><label>Your message<textarea name="message" rows="3" placeholder="Tell me what you’re working on..." required></textarea></label></div>
                <button class="button button-primary" type="submit">Send email <i class="fa-regular fa-envelope"></i></button>
                <span class="copy-status js-contact-status" role="status" aria-live="polite"></span>
            </form>` }
        ] }
    ];
}

function projectEntry(project) {
    const link = project.repo ? `<a class="project-link" href="${githubBase}${project.repo}" target="_blank" rel="noreferrer">GitHub <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : `<p class="unverified">Links not published</p>`;
    return `<article class="project-card${Number(project.number) <= 3 ? " project-highlight" : ""}" id="project-${project.number}">
        <div class="project-top"><span class="project-number">${project.number} / 15</span><span class="project-category">${esc(project.category)}</span>${Number(project.number) <= 3 ? `<span class="featured">Featured</span>` : ""}<i class="project-icon fa-solid ${iconForCategory[project.category] || iconForCategory.Other}" aria-hidden="true"></i></div>
        <h3>${esc(project.name)}</h3>
        <p class="project-problem"><strong>Problem:</strong> ${esc(project.problem)}</p>
        <p><strong>Contribution:</strong> ${esc(project.contribution)}</p>
        <div class="project-foot"><div class="project-tags">${project.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>${link}</div>
        ${project.evidence ? `<p class="project-evidence"><i class="fa-solid fa-circle-check"></i> ${esc(project.evidence)}</p>` : ""}
    </article>`;
}

/* ---------- Measuring paginator ---------- */
let measurer;
function getMeasurer() {
    if (!measurer) {
        measurer = document.createElement("div");
        measurer.className = "measure face";
        measurer.setAttribute("aria-hidden", "true");
        measurer.innerHTML = `<div class="face-inner kind-page"><div class="running"><span>Measure</span></div><div class="page-body"></div><div class="folio">00</div></div>`;
        document.body.appendChild(measurer);
    }
    return $(".page-body", measurer);
}

function paginateSection(blocks) {
    const body = getMeasurer();
    const out = [];
    let current = [];
    const flush = () => {
        if (!body.childElementCount) return;
        out.push({ html: body.innerHTML, projects: current.slice() });
        body.innerHTML = "";
        current = [];
    };
    body.innerHTML = "";
    const overflowing = () => body.scrollHeight > body.clientHeight + 1;
    for (const block of blocks) {
        if (block.newPage) { flush(); continue; }
        const place = () => {
            let parent = body;
            let created = null;
            if (block.container) {
                const last = body.lastElementChild;
                if (last && last.classList.contains(block.container)) parent = last;
                else { created = document.createElement(block.tag || "div"); created.className = block.container; body.appendChild(created); parent = created; }
            }
            parent.insertAdjacentHTML("beforeend", block.html);
            return { node: parent.lastElementChild, created };
        };
        const hadContent = body.childElementCount > 0;
        let placed = place();
        if (overflowing() && hadContent) {
            placed.node.remove();
            if (placed.created) placed.created.remove();
            flush();
            placed = place();
        }
        if (block.project) current.push(block.project);
    }
    flush();
    return out;
}

/* Fixed pages keep their layout; on small screens their type scales down slightly to fit */
function fitScale(html) {
    const body = getMeasurer();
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

/* ---------- Page list ---------- */
function buildPageList(mode) {
    const list = [];
    const add = (section, kind, html, extra = {}) => list.push({ section, kind, html, ...extra });
    add("cover", "cover", coverHTML());
    add("home", "endpaper", portraitHTML());
    const fixed = (section, html) => add(section, "page", html, { fit: fitScale(html) });
    fixed("home", homeHTML());
    fixed("contents", contentsHTML());
    fixed("about", aboutHTML());
    const projectPage = {};
    for (const section of sectionBlocks()) {
        // Each chapter opens on a left-hand page so it reads as a two-page spread
        if (mode === "spread" && list.length % 2 === 0) add(list[list.length - 1].section, "ornament", ornamentHTML(SECTION_LABELS[section.id]));
        paginateSection(section.blocks).forEach((page) => {
            page.projects.forEach((number) => { projectPage[number] = list.length; });
            add(section.id, "page", page.html);
        });
    }
    if (mode === "spread" && list.length % 2 === 0) add("contact", "ornament", ornamentHTML(""));
    fixed("end", colophonHTML());
    if (list.length % 2 === 0) add("end", "endpaper", "");
    add("end", "backcover", backCoverHTML());

    sectionStart = {};
    list.forEach((page, index) => { if (page.kind !== "ornament" && !(page.section in sectionStart)) sectionStart[page.section] = index; });
    list.forEach((page) => {
        page.html = page.html
            .replace(/\{\{SEC:(\w+)\}\}/g, (_, id) => sectionStart[id])
            .replace(/\{\{PRJ:(\d+)\}\}/g, (_, number) => projectPage[number]);
    });
    state.projectPage = projectPage;
    return list;
}

function pageFace(page, index, side) {
    if (page.kind === "cover" || page.kind === "backcover") return `<div class="face-inner kind-${page.kind}">${page.html}</div>`;
    const running = side === "left" ? "Shreeya S" : SECTION_LABELS[page.section];
    const withFurniture = page.kind === "page";
    const corner = state.mode === "single" ? "" : side === "right"
        ? `<button class="corner corner-next" type="button" data-dir="next" aria-label="Next page" tabindex="-1"></button>`
        : `<button class="corner corner-prev" type="button" data-dir="prev" aria-label="Previous page" tabindex="-1"></button>`;
    return `<div class="face-inner kind-${page.kind} section-${page.section}"${page.fit ? ` style="font-size: calc(var(--k) * 15px * ${page.fit})"` : ""}>
        ${withFurniture ? `<div class="running"><span>${esc(running)}</span></div>` : ""}
        <div class="page-body">${page.html}</div>
        ${withFurniture ? `<div class="folio">${index}</div>` : ""}
        ${corner}
    </div>`;
}

/* ---------- Layout ---------- */
const book = $("#book");
let leaves = [];
let sheets = [];

function viewport() {
    const vw = Math.min(document.documentElement.clientWidth || window.innerWidth, window.innerWidth);
    const vh = Math.min(document.documentElement.clientHeight || window.innerHeight, window.visualViewport ? window.visualViewport.height : window.innerHeight);
    return { vw, vh };
}

function computeSize() {
    const { vw, vh } = viewport();
    const desktop = vw >= 940 && vh >= 500;
    const root = document.documentElement.style;
    let pw, ph, k;
    if (desktop) {
        ph = Math.min(vh - 136, 900);
        pw = Math.min(ph * 0.72, (vw - 270) / 2);
        ph = Math.min(ph, pw / 0.62);
        k = Math.max(0.9, Math.min(1.1, pw / 520));
    } else {
        pw = Math.min(vw - 24, 560);
        ph = Math.max(440, vh - 196);
        k = Math.max(0.92, Math.min(1.02, pw / 450));
    }
    root.setProperty("--pw", `${Math.round(pw)}px`);
    root.setProperty("--ph", `${Math.round(ph)}px`);
    root.setProperty("--k", k.toFixed(3));
    state.size = `${Math.round(pw)}x${Math.round(ph)}`;
    document.body.classList.toggle("narrow-pages", pw / k < 450);
    return desktop ? "spread" : "single";
}

function build(mode) {
    state.mode = mode;
    book.className = `book mode-${mode}`;
    pages = buildPageList(mode);
    book.innerHTML = "";
    leaves = [];
    sheets = [];
    if (mode === "spread") {
        book.insertAdjacentHTML("beforeend", `<div class="board board-left"></div><div class="board board-right"></div><div class="stack stack-left"></div><div class="stack stack-right"></div><div class="spine-shadow"></div><div class="ribbon" aria-hidden="true"><span></span></div>`);
        for (let i = 0; i < pages.length; i += 2) {
            const leaf = document.createElement("div");
            leaf.className = "leaf";
            leaf.innerHTML = `<div class="face front ${pages[i].kind === "cover" ? "is-cover" : ""}" data-page="${i}">${pageFace(pages[i], i, "right")}</div>
                <div class="face back ${pages[i + 1].kind === "backcover" ? "is-cover" : ""}" data-page="${i + 1}">${pageFace(pages[i + 1], i + 1, "left")}</div>`;
            book.appendChild(leaf);
            leaves.push(leaf);
        }
    } else {
        pages.forEach((page, index) => {
            const sheet = document.createElement("div");
            sheet.className = `sheet face ${page.kind === "cover" || page.kind === "backcover" ? "is-cover" : ""}`;
            sheet.dataset.page = String(index);
            sheet.innerHTML = pageFace(page, index, "right");
            book.appendChild(sheet);
            sheets.push(sheet);
        });
    }
    restoreInputs();
    applyFilters();
}

/* ---------- State + rendering ---------- */
const totalLeaves = () => leaves.length;
const visiblePages = () => {
    if (state.mode === "single") return [state.page];
    const f = state.flipped, list = [];
    if (f > 0) list.push(2 * f - 1);
    if (f < totalLeaves()) list.push(2 * f);
    return list;
};
const currentPage = () => {
    const visible = visiblePages();
    if (visible.length === 1) return visible[0];
    const [left, right] = visible;
    const useful = (p) => pages[p].kind === "page" && pages[p].section !== "end";
    return useful(left) ? left : useful(right) ? right : left;
};

function leafZ(i) { return i < state.flipped ? 10 + i : 10 + totalLeaves() - i; }

function renderSpread(applyLeaves = true) {
    const n = totalLeaves();
    if (applyLeaves) leaves.forEach((leaf, i) => {
        leaf.classList.add("instant");
        leaf.classList.toggle("flipped", i < state.flipped);
        leaf.style.zIndex = leafZ(i);
    });
    if (applyLeaves) requestAnimationFrame(() => requestAnimationFrame(() => leaves.forEach((leaf) => leaf.classList.remove("instant"))));
    book.classList.toggle("closed-front", state.flipped === 0);
    book.classList.toggle("closed-back", state.flipped === n);
    const layers = (count, dir) => Array.from({ length: count }, (_, k) => `${dir * (k + 1)}px ${k + 1}px 0 ${k % 2 ? "#e2d1bd" : "#f6ecdf"}`).join(",") || "none";
    $(".stack-left", book).style.boxShadow = layers(Math.round((state.flipped / n) * 7), -1);
    $(".stack-right", book).style.boxShadow = layers(Math.round(((n - state.flipped) / n) * 7), 1);
}

function renderSingle(direction) {
    sheets.forEach((sheet, i) => {
        const wasCurrent = sheet.classList.contains("current");
        const isCurrent = i === state.page;
        sheet.classList.remove("turn-out-next", "turn-out-prev", "turn-in-next", "turn-in-prev");
        if (direction && wasCurrent && !isCurrent) {
            sheet.classList.add(direction > 0 ? "turn-out-next" : "turn-out-prev");
            setTimeout(() => sheet.classList.remove("turn-out-next", "turn-out-prev"), 750);
        }
        if (direction && isCurrent && !wasCurrent) sheet.classList.add(direction > 0 ? "turn-in-next" : "turn-in-prev");
        sheet.classList.toggle("current", isCurrent);
    });
}

function updateChrome() {
    const visible = visiblePages();
    $$(".face", book).forEach((face) => {
        const show = visible.includes(Number(face.dataset.page));
        face.inert = !show;
        face.setAttribute("aria-hidden", String(!show));
    });
    const page = currentPage();
    const section = pages[page].section;
    const lastIndex = pages.length - 1;
    const atStart = state.mode === "single" ? state.page === 0 : state.flipped === 0;
    const atEnd = state.mode === "single" ? state.page === lastIndex : state.flipped === totalLeaves();
    $("#prevBtn").disabled = atStart;
    $("#nextBtn").disabled = atEnd;
    const numbered = visible.filter((p) => pages[p].kind === "page");
    let count;
    if (atStart) count = "Cover";
    else if (atEnd) count = "Back cover";
    else if (!numbered.length) count = "Endpapers";
    else count = `Page ${numbered.join("–")} of ${lastIndex - 1}`;
    $("#readerCount").textContent = count;
    $("#readerSection").textContent = atStart ? "Shreeya S · Portfolio" : SECTION_LABELS[section];
    const progress = state.mode === "single" ? state.page / lastIndex : state.flipped / totalLeaves();
    $("#readerProgress").style.width = `${progress * 100}%`;
    $$(".bookmark").forEach((mark) => {
        const active = mark.dataset.goto === section;
        mark.classList.toggle("active", active);
        if (active) mark.setAttribute("aria-current", "page"); else mark.removeAttribute("aria-current");
    });
    document.body.classList.toggle("is-closed", atStart || atEnd);
    if (BOOKMARKS.includes(section) || section === "contents") history.replaceState(null, "", `#${section}`);
    else if (atStart) history.replaceState(null, "", location.pathname + location.search);
}

/* ---------- Navigation ---------- */
const TURN_MS = reduceMotion ? 0 : 1000;

function flipTo(target) {
    const n = totalLeaves();
    target = Math.max(0, Math.min(n, target));
    if (target === state.flipped) return;
    const forward = target > state.flipped;
    const order = [];
    if (forward) for (let i = state.flipped; i < target; i++) order.push(i);
    else for (let i = state.flipped - 1; i >= target; i--) order.push(i);
    const stagger = order.length > 1 ? Math.max(45, 280 / order.length) : 0;
    order.forEach((i, k) => {
        const leaf = leaves[i];
        setTimeout(() => {
            leaf.style.zIndex = String(100 + (forward ? i : n - i));
            leaf.classList.add("turning");
            leaf.classList.toggle("flipped", forward);
            clearTimeout(leaf._turnTimer);
            leaf._turnTimer = setTimeout(() => { leaf.classList.remove("turning"); leaf.style.zIndex = leafZ(i); }, TURN_MS + 40);
        }, reduceMotion ? 0 : k * stagger);
    });
    state.flipped = target;
    renderSpread(false);
    updateChrome();
}

function goToPage(index) {
    index = Math.max(0, Math.min(pages.length - 1, index));
    if (state.mode === "single") {
        if (index === state.page) return;
        const direction = index > state.page ? 1 : -1;
        state.page = index;
        renderSingle(reduceMotion ? 0 : direction);
        updateChrome();
    } else {
        flipTo(Math.ceil(index / 2));
    }
}
const goToSection = (id) => { if (id in sectionStart) goToPage(sectionStart[id]); };
const step = (direction) => (state.mode === "single" ? goToPage(state.page + direction) : flipTo(state.flipped + direction));
const anchorPage = () => (state.mode === "single" ? state.page : state.flipped === 0 ? 0 : 2 * state.flipped - 1);

/* ---------- Filters (same behaviour as the original site) ---------- */
function applyFilters() {
    const skillQ = state.skillQ.toLowerCase().trim();
    let anySkill = false;
    $$(".skill-category", book).forEach((card) => {
        let match = false;
        $$(".skill-tag", card).forEach((tag) => { const ok = tag.dataset.skill.includes(skillQ); tag.hidden = !ok; match = match || ok; });
        card.hidden = !match;
        anySkill = anySkill || match;
    });
    $$(".js-skills-empty", book).forEach((el) => { el.hidden = anySkill; });

    const projQ = state.projQ.toLowerCase().trim();
    let anyProject = false;
    $$(".project-index li", book).forEach((item) => {
        const ok = (state.projFilter === "All" || item.dataset.category === state.projFilter) && item.dataset.search.includes(projQ);
        item.hidden = !ok;
        anyProject = anyProject || ok;
    });
    $$(".js-projects-empty", book).forEach((el) => { el.hidden = anyProject; });
    $$(".filter-button", book).forEach((button) => button.classList.toggle("active", button.dataset.filter === state.projFilter));

    const certQ = state.certQ.toLowerCase().trim();
    let anyCert = false;
    $$(".cert-card", book).forEach((card) => { const ok = card.dataset.search.includes(certQ); card.hidden = !ok; anyCert = anyCert || ok; });
    $$(".js-certs-empty", book).forEach((el) => { el.hidden = anyCert; });
}

function restoreInputs() {
    $$(".js-skill-search", book).forEach((input) => { input.value = state.skillQ; });
    $$(".js-project-search", book).forEach((input) => { input.value = state.projQ; });
    $$(".js-cert-search", book).forEach((input) => { input.value = state.certQ; });
}

/* ---------- Events ---------- */
function bindEvents() {
    document.addEventListener("click", (event) => {
        const go = event.target.closest("[data-goto]");
        if (go) { event.preventDefault(); goToSection(go.dataset.goto); return; }
        const project = event.target.closest("[data-goto-project]");
        if (project) { goToPage(state.projectPage[project.dataset.gotoProject]); return; }
        const corner = event.target.closest(".corner");
        if (corner) { step(corner.dataset.dir === "next" ? 1 : -1); return; }
        const filter = event.target.closest(".filter-button");
        if (filter) { state.projFilter = filter.dataset.filter; applyFilters(); return; }
        if (state.mode === "spread" && event.target.closest(".leaf .is-cover") && !event.target.closest("a, button")) step(state.flipped === 0 ? 1 : -1);
    });

    document.addEventListener("input", (event) => {
        const t = event.target;
        if (t.matches(".js-skill-search")) state.skillQ = t.value;
        else if (t.matches(".js-project-search")) state.projQ = t.value;
        else if (t.matches(".js-cert-search")) state.certQ = t.value;
        else return;
        applyFilters();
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
        if (event.target.closest("input, textarea, select, [contenteditable]")) return;
        if (event.key === "ArrowRight" || event.key === "PageDown") { event.preventDefault(); step(1); }
        else if (event.key === "ArrowLeft" || event.key === "PageUp") { event.preventDefault(); step(-1); }
        else if (event.key === "Home") goToPage(0);
        else if (event.key === "End") goToPage(pages.length - 1);
    });

    let startX = 0, startY = 0, tracking = false;
    const stage = $("#stage");
    stage.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" || event.target.closest("input, textarea, button, a, summary, label")) return;
        tracking = true; startX = event.clientX; startY = event.clientY;
    });
    stage.addEventListener("pointerup", (event) => {
        if (!tracking) return;
        tracking = false;
        const dx = event.clientX - startX, dy = event.clientY - startY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const before = { size: state.size, mode: state.mode };
            const section = pages[currentPage()].section;
            const atStart = anchorPage() === 0;
            const mode = computeSize();
            if (mode === before.mode && state.size === before.size) return;
            build(mode);
            setMode(mode, atStart ? 0 : (sectionStart[section] ?? 0));
        }, 150);
    });
}

function renderBookmarks() {
    $("#bookmarks").innerHTML = BOOKMARKS.map((id, i) => `<button class="bookmark tone-${i % 4}" type="button" data-goto="${id}"><span>${SECTION_LABELS[id]}</span></button>`).join("");
}

function setMode(mode, page) {
    build(mode);
    document.body.dataset.mode = mode;
    if (mode === "single") { state.page = page; renderSingle(0); }
    else { state.flipped = Math.ceil(page / 2); renderSpread(true); }
    updateChrome();
}

async function init() {
    const hash = location.hash.replace("#", "");
    renderBookmarks();
    const mode = computeSize();
    // Paginate with the real fonts so measurements match what is displayed
    if (document.fonts && document.fonts.ready) await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))]);
    setMode(mode, 0);
    bindEvents();
    document.body.classList.add("ready");
    if (hash && hash in sectionStart) setTimeout(() => goToSection(hash), reduceMotion ? 0 : 450);
    setTimeout(() => $("#hint").classList.add("fade"), 6000);
}

init();
