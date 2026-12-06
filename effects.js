/* Visual effects layered on top of the existing site: scroll reveals, card tilt, portrait parallax, counters. */
(function () {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cardSelector = ".skill-category, .project-card, .leadership-card, .cert-card, .experience-card";

    function setupReveals() {
        if (reduceMotion || !("IntersectionObserver" in window)) return;
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }), { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
        // Cards rendered by script.js arrive already visible; re-arm those below the fold so they animate in.
        document.querySelectorAll(".skills-grid, .experience-list, .projects-grid, .leadership-grid, .certifications-grid").forEach((grid) => {
            [...grid.children].forEach((card, index) => {
                if (card.getBoundingClientRect().top < window.innerHeight * 0.9) return;
                card.classList.remove("visible");
                card.style.setProperty("--stagger", `${(index % 3) * 0.08}s`);
                observer.observe(card);
            });
        });
    }

    function bindTilt(root = document) {
        if (!finePointer || reduceMotion) return;
        root.querySelectorAll(cardSelector).forEach((card) => {
            if (card.dataset.tilt) return;
            card.dataset.tilt = "1";
            card.classList.add("tilt-card");
            const max = card.classList.contains("experience-card") ? 2.5 : 5;
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height;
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

    function watchRerenders() {
        // Search and filters re-render the grids; give new cards the tilt effect too.
        const observer = new MutationObserver(() => bindTilt());
        document.querySelectorAll("#skillsGrid, #projectsGrid, #certificationsGrid").forEach((grid) => observer.observe(grid, { childList: true }));
    }

    function setupPortrait() {
        const stage = document.getElementById("portraitStage");
        const visual = document.querySelector(".hero-visual");
        if (!stage || !visual || !finePointer || reduceMotion) return;
        visual.addEventListener("pointermove", (event) => {
            const rect = visual.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5, y = (event.clientY - rect.top) / rect.height - 0.5;
            stage.style.setProperty("--py", `${x * 14}deg`);
            stage.style.setProperty("--px", `${-y * 10}deg`);
        });
        visual.addEventListener("pointerleave", () => { stage.style.setProperty("--px", "0deg"); stage.style.setProperty("--py", "0deg"); });
    }

    function setupCounters() {
        const counters = document.querySelectorAll(".facts strong");
        if (reduceMotion || !counters.length) return;
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target, target = parseInt(el.textContent, 10);
            observer.unobserve(el);
            if (!target) return;
            const start = performance.now();
            (function step(now) {
                const t = Math.min((now - start) / 1300, 1);
                el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
                if (t < 1) requestAnimationFrame(step);
            })(start);
        }), { threshold: 0.6 });
        counters.forEach((counter) => observer.observe(counter));
    }

    function setupHeader() {
        const header = document.querySelector(".site-header");
        const update = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
        window.addEventListener("scroll", update, { passive: true });
        update();
    }

    document.addEventListener("DOMContentLoaded", () => {
        setupReveals();
        bindTilt();
        watchRerenders();
        setupPortrait();
        setupCounters();
        setupHeader();
    });
})();
