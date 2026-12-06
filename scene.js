/* 3D background: noise-displaced gradient orb, orbit rings, floating wireframes and a particle field.
   Palette follows the site's colour system: magenta / violet / cyan (analogous cool run) + amber (complement). */
(function () {
    const canvas = document.getElementById("bg3d");
    if (!canvas || !window.THREE) { document.documentElement.classList.add("no-webgl"); return; }

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (error) {
        document.documentElement.classList.add("no-webgl");
        return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PALETTE = { magenta: 0xff3d9a, violet: 0x8b5cf6, cyan: 0x22d3ee, amber: 0xffb020 };

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    /* ---------- Orb ---------- */
    const noise = `
    vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
    vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
    vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
    float snoise(vec3 v){
      const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
      vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
      vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
      vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
      i=mod289(i);
      vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
      float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
      vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
      vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
      vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
      vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
      vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
      vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
      vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
      p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
      vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
      return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
    }`;

    const orbUniforms = {
        uTime: { value: 0 },
        uAmp: { value: 0.32 },
        uHover: { value: 0 },
        uC1: { value: new THREE.Color(PALETTE.magenta) },
        uC2: { value: new THREE.Color(PALETTE.violet) },
        uC3: { value: new THREE.Color(PALETTE.cyan) },
        uC4: { value: new THREE.Color(PALETTE.amber) }
    };

    const orbMaterial = new THREE.ShaderMaterial({
        uniforms: orbUniforms,
        vertexShader: `
        uniform float uTime; uniform float uAmp; uniform float uHover;
        varying vec3 vNormal; varying vec3 vView; varying float vDisp; varying vec3 vPos;
        ${noise}
        void main(){
          float n = snoise(normal * 1.15 + vec3(uTime * 0.22));
          float n2 = snoise(normal * 3.0 - vec3(uTime * 0.35)) * 0.35;
          float d = (n + n2) * (uAmp + uHover * 0.18);
          vec3 pos = position + normal * d;
          vDisp = d; vPos = pos;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
        fragmentShader: `
        uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4; uniform float uTime;
        varying vec3 vNormal; varying vec3 vView; varying float vDisp; varying vec3 vPos;
        void main(){
          float t = clamp(vPos.y * 0.32 + 0.5 + vDisp * 0.9, 0.0, 1.0);
          vec3 col = mix(uC3, uC2, smoothstep(0.0, 0.55, t));
          col = mix(col, uC1, smoothstep(0.45, 1.0, t));
          float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
          col += uC4 * smoothstep(0.22, 0.42, vDisp) * 0.55;
          col = mix(col * 0.85, vec3(1.0, 0.92, 1.0), fres * 0.55);
          gl_FragColor = vec4(col, 1.0);
        }`
    });

    const world = new THREE.Group();
    scene.add(world);

    const orbGroup = new THREE.Group();
    world.add(orbGroup);

    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 40), orbMaterial);
    orbGroup.add(orb);

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 12, 220), new THREE.MeshBasicMaterial({ color: PALETTE.amber, transparent: true, opacity: 0.85 }));
    ringA.rotation.x = Math.PI * 0.42;
    ringA.rotation.y = 0.25;
    orbGroup.add(ringA);

    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.008, 12, 220), new THREE.MeshBasicMaterial({ color: PALETTE.cyan, transparent: true, opacity: 0.55 }));
    ringB.rotation.x = Math.PI * 0.6;
    ringB.rotation.y = -0.5;
    orbGroup.add(ringB);

    const satellites = [PALETTE.magenta, PALETTE.cyan, PALETTE.amber].map((color, index) => {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.075 + index * 0.02, 20, 20), new THREE.MeshBasicMaterial({ color }));
        orbGroup.add(mesh);
        return { mesh, radius: 2.05 + index * 0.22, speed: 0.55 - index * 0.12, offset: index * 2.1, tilt: 0.35 + index * 0.3 };
    });

    /* ---------- Floating wireframes ---------- */
    const shapeDefs = [
        [new THREE.OctahedronGeometry(0.55, 0), PALETTE.cyan, [-7.6, 2.4, -6]],
        [new THREE.TorusKnotGeometry(0.42, 0.13, 90, 10), PALETTE.magenta, [7.6, -3.2, -6]],
        [new THREE.IcosahedronGeometry(0.6, 0), PALETTE.amber, [-7.6, -5.5, -6]],
        [new THREE.TetrahedronGeometry(0.6, 0), PALETTE.violet, [7.6, -8.5, -6]],
        [new THREE.DodecahedronGeometry(0.55, 0), PALETTE.cyan, [-7.6, -11.0, -6]],
        [new THREE.TorusGeometry(0.5, 0.16, 12, 40), PALETTE.amber, [7.6, -13.5, -6]],
        [new THREE.OctahedronGeometry(0.5, 0), PALETTE.magenta, [-7.6, -16.5, -6]],
        [new THREE.IcosahedronGeometry(0.55, 0), PALETTE.violet, [7.6, -19.5, -6]]
    ];
    const shapes = shapeDefs.map(([geometry, color, position], index) => {
        const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.32 }));
        mesh.position.set(...position);
        world.add(mesh);
        return { mesh, baseX: position[0], baseY: position[1], spin: 0.2 + (index % 3) * 0.12, phase: index * 1.3 };
    });

    /* ---------- Particles ---------- */
    const COUNT = window.innerWidth < 700 ? 900 : 1800;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const palette = [PALETTE.magenta, PALETTE.violet, PALETTE.cyan, PALETTE.amber].map((hex) => new THREE.Color(hex));
    const weights = [0.32, 0.3, 0.28, 0.1]; // 60-30-10-ish distribution, amber as the sparing accent
    for (let i = 0; i < COUNT; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 1] = 4 - Math.random() * 30;
        positions[i * 3 + 2] = -2 - Math.random() * 12;
        let r = Math.random(), pick = 0;
        while (pick < weights.length - 1 && r > weights[pick]) { r -= weights[pick]; pick++; }
        const c = palette[pick];
        colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
        size: 0.05, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
    }));
    world.add(particles);

    /* ---------- Layout helpers ---------- */
    const heroVisual = document.getElementById("heroVisual");
    let width = 0, height = 0, viewH = 0, viewW = 0, mobile = false;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        mobile = width < 900;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        viewW = viewH * camera.aspect;
        const scale = mobile ? Math.min(0.62, width / 640) : Math.min(1, height / 900);
        orbGroup.scale.setScalar(scale);
    }

    function orbTargetFromLayout() {
        if (!heroVisual) return { x: 0, y: 0 };
        const rect = heroVisual.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        return { x: (cx / width - 0.5) * viewW, y: -(cy / height - 0.5) * viewH };
    }

    /* ---------- Interaction ---------- */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener("pointermove", (event) => {
        pointer.tx = (event.clientX / width - 0.5) * 2;
        pointer.ty = (event.clientY / height - 0.5) * 2;
    }, { passive: true });

    let hoverTarget = 0;
    document.addEventListener("pointerover", (event) => {
        hoverTarget = event.target.closest(".button, .project-card, .float-chip") ? 1 : 0;
    });

    window.addEventListener("resize", () => { resize(); if (reduceMotion) render(0); });
    resize();

    /* ---------- Loop ---------- */
    const clock = new THREE.Clock();
    let running = true;
    document.addEventListener("visibilitychange", () => {
        running = !document.hidden;
        if (running && !reduceMotion) { clock.getDelta(); requestAnimationFrame(loop); }
    });

    function render(time) {
        const scrollY = window.scrollY || 0;
        const scrollWorld = (scrollY / height) * viewH;

        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        orbUniforms.uTime.value = time;
        orbUniforms.uHover.value += (hoverTarget - orbUniforms.uHover.value) * 0.05;

        const target = orbTargetFromLayout();
        orbGroup.position.x += (target.x - orbGroup.position.x) * 0.12;
        orbGroup.position.y = target.y;
        orb.rotation.y = time * 0.12 + pointer.x * 0.6;
        orb.rotation.x = pointer.y * 0.4;
        ringA.rotation.z = time * 0.25;
        ringB.rotation.z = -time * 0.18;
        orbGroup.rotation.y = pointer.x * 0.25;
        orbGroup.rotation.x = pointer.y * 0.15;

        satellites.forEach((s) => {
            const a = time * s.speed + s.offset;
            s.mesh.position.set(Math.cos(a) * s.radius, Math.sin(a) * s.radius * Math.sin(s.tilt), Math.sin(a) * s.radius * Math.cos(s.tilt));
        });

        // Background layers move slower than the page for depth (parallax)
        shapes.forEach((s) => {
            s.mesh.rotation.x = time * s.spin + s.phase;
            s.mesh.rotation.y = time * s.spin * 0.8;
            s.mesh.position.x = (mobile ? 0.62 : 1) * s.baseX;
            s.mesh.position.y = s.baseY + scrollWorld * 0.55 + Math.sin(time * 0.8 + s.phase) * 0.18;
        });
        particles.position.y = scrollWorld * 0.35;
        particles.rotation.y = time * 0.015 + pointer.x * 0.05;

        camera.position.x += (pointer.x * 0.35 - camera.position.x) * 0.04;
        camera.position.y += (-pointer.y * 0.25 - camera.position.y) * 0.04;
        camera.lookAt(0, camera.position.y * 0.5, 0);

        renderer.render(scene, camera);
    }

    function loop() {
        if (!running) return;
        render(clock.getElapsedTime());
        requestAnimationFrame(loop);
    }

    if (reduceMotion) {
        render(0);
        window.addEventListener("scroll", () => render(0), { passive: true });
    } else {
        requestAnimationFrame(loop);
    }
    document.documentElement.classList.add("webgl-ready");
})();
