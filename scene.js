/* Quiet 3D background: floating wireframe shapes and soft particles in mocha and burgundy. */
(function () {
    const canvas = document.getElementById("bg3d");
    if (!canvas || !window.THREE) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (error) { return; }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MOCHA = 0xa47864, BURGUNDY = 0x7a1f35;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 10;

    const defs = [
        [new THREE.IcosahedronGeometry(0.9, 0), MOCHA, -7.5, 1.5],
        [new THREE.TorusKnotGeometry(0.6, 0.18, 90, 10), BURGUNDY, 7.6, -1.5],
        [new THREE.OctahedronGeometry(0.8, 0), BURGUNDY, -7.8, -6],
        [new THREE.DodecahedronGeometry(0.8, 0), MOCHA, 7.4, -10],
        [new THREE.TorusGeometry(0.7, 0.22, 12, 40), MOCHA, -7.2, -14],
        [new THREE.TetrahedronGeometry(0.9, 0), BURGUNDY, 7.8, -18.5],
        [new THREE.IcosahedronGeometry(0.8, 0), BURGUNDY, -7.6, -23],
        [new THREE.OctahedronGeometry(0.75, 0), MOCHA, 7.3, -27.5]
    ];
    const shapes = defs.map(([geometry, color, x, y], i) => {
        const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.22 }));
        mesh.position.set(x, y, -2);
        scene.add(mesh);
        return { mesh, x, y, spin: 0.15 + (i % 3) * 0.08, phase: i * 1.7 };
    });

    const count = window.innerWidth < 700 ? 160 : 320;
    const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    const cMocha = new THREE.Color(MOCHA), cBurgundy = new THREE.Color(BURGUNDY);
    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 1] = 6 - Math.random() * 40;
        positions[i * 3 + 2] = -1 - Math.random() * 8;
        const c = Math.random() < 0.7 ? cMocha : cBurgundy;
        colors.set([c.r, c.g, c.b], i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(geometry, new THREE.PointsMaterial({ size: 0.06, vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false }));
    scene.add(particles);

    let width = 0, height = 0, viewH = 0, narrow = false;
    function resize() {
        width = window.innerWidth; height = window.innerHeight; narrow = width < 900;
        renderer.setSize(width, height, false);
        camera.aspect = width / height; camera.updateProjectionMatrix();
        viewH = 2 * Math.tan(THREE.MathUtils.degToRad(22.5)) * camera.position.z;
    }
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener("pointermove", (e) => { pointer.tx = e.clientX / width - 0.5; pointer.ty = e.clientY / height - 0.5; }, { passive: true });
    window.addEventListener("resize", () => { resize(); if (reduceMotion) render(0); });
    resize();

    function render(t) {
        const scroll = (window.scrollY / height) * viewH;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        shapes.forEach((s) => {
            s.mesh.rotation.x = t * s.spin + s.phase;
            s.mesh.rotation.y = t * s.spin * 0.7;
            s.mesh.position.x = s.x * (narrow ? 0.75 : 1) + pointer.x * 0.6;
            s.mesh.position.y = s.y + scroll * 0.6 + Math.sin(t * 0.7 + s.phase) * 0.2 - pointer.y * 0.4;
        });
        particles.position.y = scroll * 0.4;
        particles.rotation.y = pointer.x * 0.08;
        renderer.render(scene, camera);
    }
    if (reduceMotion) { render(0); window.addEventListener("scroll", () => render(0), { passive: true }); return; }
    const clock = new THREE.Clock();
    let running = true;
    document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(loop); });
    function loop() { if (!running) return; render(clock.getElapsedTime()); requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
})();
