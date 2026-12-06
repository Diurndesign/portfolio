// La scène three.js de la carte Gdunan (chargée à la demande par
// carte-3d.js). Seules les pièces de three utilisées sont importées : Vite
// n'embarque qu'elles.
import {
  WebGLRenderer, SRGBColorSpace, ACESFilmicToneMapping, Scene, PerspectiveCamera,
  LoadingManager, TextureLoader, MeshStandardMaterial, Vector2, Mesh, BoxGeometry,
  Group, AmbientLight, DirectionalLight, SpotLight, Object3D, MathUtils, ColorManagement,
} from "three";

const THREE = {
  WebGLRenderer, SRGBColorSpace, ACESFilmicToneMapping, Scene, PerspectiveCamera,
  LoadingManager, TextureLoader, MeshStandardMaterial, Vector2, Mesh, BoxGeometry,
  Group, AmbientLight, DirectionalLight, SpotLight, Object3D, MathUtils,
};

// Teinte du papier : la photo de la vraie carte (gd-4) est plus sombre et
// légèrement bleutée que la texture seule.
const PAPIER = 0x387eba;
const TRANCHE = 0x0d1215;

// --- Courbes (mêmes formes que la maquette) ---------------------------
const ease = {
  linear: (t) => t,
  out2: (t) => 1 - (1 - t) ** 3,
  inOut3: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
  out3: (t) => 1 - (1 - t) ** 4,
  expoInOut: (t) =>
    t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2,
  sineInOut: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
};

// Une petite file d'interpolations, avancée à chaque image.
function tweener() {
  let list = [];
  return {
    // at et dur en secondes, à partir de t0
    add(obj, to, at, dur, fn, t0) {
      list.push({ obj, to, at: t0 + at * 1000, dur: dur * 1000, fn, from: null });
    },
    // interpolation qui remplace les précédentes sur les mêmes clés
    to(obj, to, dur, fn, now) {
      list = list.filter((tw) => tw.obj !== obj || !Object.keys(to).some((k) => k in tw.to));
      list.push({ obj, to, at: now, dur: dur * 1000, fn, from: null });
    },
    step(now) {
      for (const tw of list) {
        if (now < tw.at) continue;
        if (!tw.from) tw.from = Object.fromEntries(Object.keys(tw.to).map((k) => [k, tw.obj[k]]));
        const k = tw.fn(Math.min(1, (now - tw.at) / tw.dur));
        for (const key in tw.to) tw.obj[key] = tw.from[key] + (tw.to[key] - tw.from[key]) * k;
        if (now >= tw.at + tw.dur) tw.done = true;
      }
      list = list.filter((tw) => !tw.done);
      return list.length;
    },
  };
}

export function start(fig) {
  // Couleurs lues telles quelles, comme dans la maquette validée (three r128) ;
  // les versions récentes les convertissent et la lumière virait au brun.
  ColorManagement.enabled = false;
  const base = fig.getAttribute("data-carte-3d").replace(/\/$/, "");
  const canvas = document.createElement("canvas");
  canvas.className = "carte-3d__gl";
  canvas.setAttribute("aria-hidden", "true");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(26, 1, 1, 2000);
  const W = 55, H = 85, T = 0.4; // millimètres : 55 × 85, 300 g ≈ 0,4 mm

  const manager = new THREE.LoadingManager();
  const loader = new THREE.TextureLoader(manager);
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const tex = (name, srgb) => {
    const t = loader.load(`${base}/${name}`);
    t.anisotropy = aniso;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const paper = new THREE.MeshStandardMaterial({
    color: PAPIER,
    map: tex("albedo.webp", true),
    roughnessMap: tex("rough.webp"),
    roughness: 1,
    metalness: 0,
    normalMap: tex("normal.webp"),
    normalScale: new THREE.Vector2(1.15, 1.15),
  });
  // Tranches et verso : papier noir uni, sans texture
  const edge = new THREE.MeshStandardMaterial({ color: TRANCHE, roughness: 0.95, metalness: 0 });
  const card = new THREE.Mesh(new THREE.BoxGeometry(W, H, T), [edge, edge, edge, edge, paper, edge]);
  const rig = new THREE.Group();
  rig.add(card);
  scene.add(rig);

  // Lumières (intensités converties depuis la maquette, faite avec three r128)
  const PI = Math.PI;
  scene.add(new THREE.AmbientLight(0x8a96a8, 0.16 * PI));
  const rim = new THREE.DirectionalLight(0xa9b8cc, 0.22 * PI);
  rim.position.set(30, 80, -60);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffffff, 0.1 * PI);
  fill.position.set(-20, 10, 80);
  scene.add(fill);
  const LAMP = 3.2 * PI * 0.85;
  const lamp = new THREE.SpotLight(0xffe7c4, 0, 0, 0.85, 1, 0);
  const aim = new THREE.Object3D();
  scene.add(aim);
  lamp.target = aim;
  scene.add(lamp);

  // État de la scène ; REST = la carte au repos, lumière en haut à gauche
  const REST = { ry: 0.14, rx: -0.14, rz: -0.035, lx: -38, ly: 58, lz: 40 };
  const S = { ry: -1.38, rx: 0.12, rz: 0.06, lx: -70, ly: -40, lz: 30, li: 0 };
  const user = { ry: 0, rx: 0 };
  const tw = tweener();
  // liveAt : moment où l'arrivée se termine ; la respiration part de là, en douceur
  let live = false, played = false, visible = false, raf = 0, liveAt = 0;
  // host : là où la carte est dessinée (la figure, ou la vue en grand)
  let host = fig, grand = false;

  function size() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    let dist, y = 0;
    if (grand) {
      // en grand, le cadrage de la maquette : sur un écran en hauteur, la
      // carte remonte pour laisser la place au texte en bas
      const portrait = w / h < 1;
      dist = Math.max(H / (portrait ? 0.5 : 0.72) / 2 / tan, W / (w < 900 ? 0.62 : 0.5) / 2 / tan / cam.aspect);
      if (portrait) y = -14;
    } else {
      // dans la page, la carte occupe environ 64 % de la hauteur, comme sur la photo voisine
      dist = Math.max(H / 0.64 / 2 / tan, W / 0.5 / 2 / tan / cam.aspect);
    }
    cam.position.set(0, y, dist);
    cam.lookAt(0, y, 0);
    cam.updateProjectionMatrix();
    if (!raf) draw(performance.now());
  }

  function draw(now) {
    // la carte « respire » une fois l'arrivée jouée : l'amplitude monte en
    // 1,5 s et les sinus partent de zéro, pour qu'il n'y ait aucun saut
    const t = live ? (now - liveAt) / 1000 : 0;
    const b = live ? ease.sineInOut(Math.min(1, t / 1.5)) : 0;
    rig.rotation.set(
      S.rx + user.rx + Math.sin(t * 0.6) * 0.025 * b,
      S.ry + user.ry + Math.sin(t * 0.45) * 0.04 * b,
      S.rz
    );
    rig.position.y = Math.sin(t * 0.8) * 0.6 * b;
    lamp.position.set(S.lx, S.ly, S.lz);
    lamp.intensity = S.li;
    aim.position.set(S.lx * 0.35, S.ly * 0.35, 0);
    renderer.render(scene, cam);
  }

  function loop(now) {
    tw.step(now);
    draw(now);
    raf = visible || grand ? requestAnimationFrame(loop) : 0;
  }
  const run = () => {
    if (!raf && (visible || grand)) raf = requestAnimationFrame(loop);
  };

  // L'arrivée : une seule fois, quand la figure est à l'écran (ou à
  // l'ouverture en grand, si elle n'a pas encore été jouée)
  function play() {
    if (played) return;
    played = true;
    const now = performance.now();
    fig.classList.add("is-3d");
    canvas.classList.add("is-on");
    tw.add(S, { li: LAMP }, 0.1, 1.4, ease.out2, now);
    tw.add(S, { ry: -0.38, rx: -0.22, rz: 0.02 }, 0.2, 2.6, ease.expoInOut, now);
    tw.add(S, { lx: -40, ly: -30, lz: 20 }, 1.1, 1.1, ease.sineInOut, now);
    tw.add(S, { lx: -4, ly: 24, lz: 13 }, 2.2, 1.2, ease.sineInOut, now);
    tw.add(S, { lx: 36, ly: 44, lz: 20 }, 3.4, 1.1, ease.sineInOut, now);
    tw.add(S, { ry: REST.ry, rx: REST.rx, rz: REST.rz }, 2.9, 2.2, ease.inOut3, now);
    tw.add(S, { lx: REST.lx, ly: REST.ly, lz: REST.lz }, 4.5, 1.8, ease.inOut3, now);
    setTimeout(() => {
      liveAt = performance.now();
      live = true;
    }, 6300);
    run();
  }

  let ready = false;
  const maybePlay = () => ready && (visible || grand) && play();
  manager.onLoad = () => {
    ready = true;
    host.appendChild(canvas);
    size();
    maybePlay();
  };

  new ResizeObserver(size).observe(fig);
  addEventListener("resize", () => grand && size());
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        maybePlay();
        run();
      }
    },
    { threshold: 0.35 }
  ).observe(fig);

  // Vue en grand (modules/carte-3d.js) : la même carte change de place
  fig.addEventListener("carte3d:ouvrir", (e) => {
    host = e.detail.scene;
    grand = true;
    fig.classList.add("is-3d-loin");
    if (ready) host.appendChild(canvas);
    size();
    maybePlay();
    run();
  });
  fig.addEventListener("carte3d:fermer", () => {
    host = fig;
    grand = false;
    fig.classList.remove("is-3d-loin");
    if (ready) fig.appendChild(canvas);
    size();
  });

  // La souris tient la lampe ; glisser fait tourner la carte (le verso
  // reste caché : ±60° au plus, avec l'inclinaison de la souris). Un clic
  // sans glisser, dans la page, ouvre la carte en grand.
  let drag = null, press = null;
  const clamp = (v, a) => Math.max(-a, Math.min(a, v));
  canvas.addEventListener("pointerdown", (e) => {
    press = { x: e.clientX, y: e.clientY, t: performance.now() };
    if (!live) return;
    drag = { x: e.clientX, y: e.clientY, ry: user.ry, rx: user.rx };
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add("is-drag");
  });
  const stop = () => {
    drag = null;
    canvas.classList.remove("is-drag");
  };
  canvas.addEventListener("pointerup", (e) => {
    stop();
    const clic = press && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 6 && performance.now() - press.t < 500;
    press = null;
    if (clic && !grand) fig.dispatchEvent(new CustomEvent("carte3d:clic"));
  });
  canvas.addEventListener("pointercancel", () => {
    press = null;
    stop();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!live) return;
    const now = performance.now();
    if (drag) {
      user.ry = clamp(drag.ry + (e.clientX - drag.x) * 0.012, 0.9);
      user.rx = clamp(drag.rx + (e.clientY - drag.y) * 0.006, 0.6);
      run();
      return;
    }
    if (e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    tw.to(S, { lx: (px - 0.5) * 90, ly: (0.5 - py) * 120, lz: 22 + Math.hypot(px - 0.5, py - 0.5) * 34 }, 0.9, ease.out3, now);
    tw.to(user, { ry: (px - 0.5) * 0.45, rx: (py - 0.5) * 0.3 }, 1.2, ease.out3, now);
    run();
  });
}
