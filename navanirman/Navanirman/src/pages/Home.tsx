import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Target,
  CalendarCheck,
  Cog,
  TrendingUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Users,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Sun,
  Moon,
  ShieldCheck,
  Hammer,
  ArrowLeftRight,
  Building2,
  Layers,
  Settings,
  MonitorPlay,
  Plane,
} from "lucide-react";
import "./Home.css";

/*
  IMAGES
  The three photos and the hero video are in src/assets.
  The Sky Walk / Unipole photos go in public/images/gallery/ (4.jpg, 5.jpg, 6.jpg).
  Until a photo is added, a maroon background shows in its place.
*/
import PoleMenu from "../components/PoleMenu";
import busShelter from "../assets/bus-shelter.jpg";
import digitalScreen from "../assets/digital-screen.jpg";
import footOverBridge from "../assets/foot-over-bridge.jpg";
import gachibowliSkywalk from "../assets/gachibowli-skywalk.png";
import airportUnipole from "../assets/unipole-gachibowli.png";
import hitechSkywalk from "../assets/hitech-skywalk.png";
import logo from "../assets/logo.png";
/* KBR Park parking video – rename the file in src/assets to kbr-park-parking.mp4 */
import OOH_VIDEO from "../assets/nava-nirman-hero-night.mp4";
import KBR_VIDEO from "../assets/Multilevel Rotary Parking by Nava Nirman in association with GHMC at KBR Park - Copy.mp4";

const IMG = {
  busShelter: busShelter,
  digitalScreen: digitalScreen,
  footOverBridge: footOverBridge,
  outdoor: footOverBridge,
  street: busShelter,
  digital: digitalScreen,
  skywalkHitech: hitechSkywalk,
  skywalkGachibowli: gachibowliSkywalk,
  unipoleAirport: airportUnipole,
};

const STATS = [
  { value: 565, suffix: "+", label: "Locations" },
  { value: 14, suffix: "+", label: "Years in OOH" },
  { value: 10, suffix: "M+", label: "People reached" },
];

const MEDIA = [
  {
    title: "Multilevel Car Parking",
    text: "Automated parking that makes the most of limited urban land.",
    img: IMG.outdoor,
    to: "/multilevel-parking", // opens the Multilevel Car Parking page
  },
  {
    title: "Foot Over Bridges",
    text: "Safer, easier pedestrian crossings accross busy roads.",
    img: IMG.street,
    to: "/foot-over-bridges",
  },
  {
    title: "OOH & DOOH Media",
    text: "Static and digital displays across South India and other places.",
    img: IMG.digital,
    to: "/ooh-dooh-media",
  },
];

/* KBR Park multi-level car parking – points shown beside the video */
const KBR_FEATURES = [
  { tag: "72 cars", text: "Vertical rotary system on just 405 sq m" },
  { tag: "RFID", text: "Smart-card entry and exit" },
  { tag: "EV ready", text: "EV charging, CCTV and safety sensors" },
];

/*
  PLAN · BOOK · EXECUTE · OPTIMISE – the "What we do" section.
  Change the words and points here.
*/
const PROCESS = [
  {
    icon: Target,
    word: "Plan",
    title: "We plan around your audience",
    text: "Tell us who you want to reach, where and your budget. We shortlist the sites and formats that fit.",
    points: ["Audience and area mapping", "Site shortlist with photos", "A clear quotation"],
  },
  {
    icon: CalendarCheck,
    word: "Book",
    title: "Lock your sites and dates",
    text: "Confirm the sites you like and we block them for your campaign – directly, with no middlemen.",
    points: ["Real availability", "Confirmed campaign dates", "One point of contact"],
  },
  {
    icon: Cog,
    word: "Execute",
    title: "Our own team makes it happen",
    text: "We print, mount and light your creative on time, and keep every site in shape while it runs.",
    points: ["In-house printing and installation", "Lighting and safety checks", "Dated launch photos"],
  },
  {
    icon: TrendingUp,
    word: "Optimise",
    title: "Get more from every campaign",
    text: "Regular site reports show how your campaign is running, and help plan an even better next one.",
    points: ["Regular site reports", "Upkeep through the campaign", "Ideas for your next run"],
  },
];
const STEP_TIME = 5000; // each step shows for 5 seconds


/*
  OUR WORK – used by the moving strip on the Home page and by the Our Work page.
  Change photos, headings, places and descriptions here.
*/
type WorkItem = {
  img: string;
  title: string;
  place: string;
  text: string;
};

const WORK: WorkItem[] = [
  {
    img: IMG.skywalkGachibowli,
    title: "Sky Walk Branding",
    place: "Gachibowli, Hyderabad",
    text: "Full-length branding on the Gachibowli sky walk, seen by thousands of IT commuters and drivers every day.",
  },
  {
    img: IMG.skywalkHitech,
    title: "Sky Walk Branding",
    place: "Hitech City, Hyderabad",
    text: "High-visibility panels on the Hitech City sky walk, right in the heart of Hyderabad's business district.",
  },
  {
    img: IMG.unipoleAirport,
    title: "Unipole",
    place: "Shamshabad Airport Road",
    text: "Large-format unipole on the airport corridor – the first brand travellers see as they enter the city.",
  },
  {
    img: IMG.footOverBridge,
    title: "Foot Over Bridge Branding",
    place: "Hyderabad",
    text: "Foot over bridges built and maintained by us, with advertising panels facing busy traffic on both sides.",
  },
  {
    img: IMG.busShelter,
    title: "Bus Shelter Advertising",
    place: "Hyderabad",
    text: "Eye-level branding at bus shelters where people wait, walk and shop throughout the day.",
  },
];

/* background: photo on top, maroon gradient underneath as a fallback */
const bg = (url: string) => ({
  backgroundImage: `url("${url}"), linear-gradient(135deg, #6e0a0e, #2a0305)`,
});

/* ======================================================================
   CAR DRAWING (side view) – used in the KBR tower and the bridge scene
   ====================================================================== */
const CAR_BODY =
  "M3 18.5 C3 14.5 5 13.2 9 12.6 L17 11.6 L23.5 5 C25.4 3.2 27.4 2.6 31 2.6 L43 2.6 C46.6 2.6 48.6 3.6 51.2 6.2 L56.4 11.4 C60.2 11.9 62 13.4 62 16.4 L62 19.4 C62 20.4 61.2 21.2 60.2 21.2 L4.6 21.2 C3.7 21.2 3 20.5 3 19.6 Z";
const CAR_GLASS =
  "M25 10.6 L29.6 5.4 C30.2 4.8 30.8 4.6 31.6 4.6 L37.6 4.6 L37.6 10.6 Z M39.6 10.6 L39.6 4.6 L43 4.6 C45.4 4.6 46.8 5.2 48.4 6.8 L52.2 10.6 Z";
const CAR_COLOURS = ["#f4f4f2", "#b9bcc2", "#1f2024", "#b3161c", "#1d4e9e", "#6e0a0e", "#8aac0b", "#5b5f66"];

function CarSide() {
  return (
    <svg className="car-side" viewBox="0 0 64 27" aria-hidden="true">
      <path className="car-body" d={CAR_BODY} />
      <path className="car-glass" d={CAR_GLASS} />
      <rect className="car-light" x="58.6" y="13.6" width="3.2" height="2.4" rx="1" />
      <rect className="car-tail" x="3.2" y="13.6" width="2.6" height="2.6" rx="1" />
      <circle className="car-tyre" cx="15" cy="21" r="5.4" />
      <circle className="car-hub" cx="15" cy="21" r="2.4" />
      <circle className="car-tyre" cx="50" cy="21" r="5.4" />
      <circle className="car-hub" cx="50" cy="21" r="2.4" />
    </svg>
  );
}

/* ======================================================================
   FOOT OVER BRIDGES – text and the messages on the bridge panel
   ====================================================================== */
const FOB_POINTS = [
  { icon: ShieldCheck, text: "Safer, easier pedestrian crossings across busy roads" },
  { icon: ArrowLeftRight, text: "Advertising panels facing traffic on both sides" },
  { icon: Hammer, text: "Built and maintained by our own team" },
];
const FOB_ADS = ["YOUR BRAND HERE", "SEEN FROM BOTH SIDES", "NAVA NIRMAN"];

/* ======================================================================
   OOH & DOOH – hoardings that come towards you on the drive
   ====================================================================== */
const DRIVE_BOARDS = [
  { img: hitechSkywalk, label: "Sky walk · Hitech City" },
  { img: airportUnipole, label: "Unipole · Airport Road" },
  { img: digitalScreen, label: "Digital LED screen" },
  { img: busShelter, label: "Bus shelter" },
  { img: gachibowliSkywalk, label: "Sky walk · Gachibowli" },
  { img: footOverBridge, label: "Foot over bridge" },
];
const OOH_TYPES = ["Unipoles", "Sky walks", "Foot over bridges", "Bus shelters", "Digital LED screens"];

/* ======================================================================
   HERO – 3D ROTARY CAR PARKING (directly below the navbar)
   ====================================================================== */
/* =====================================================================
   HERO SLIDES – text on the left, media on the right. Change it here.
   A new slide shows every 10 seconds.
   ===================================================================== */
const SLIDE_TIME = 10000;
const OOH_VIDEO_START = 3; // seconds – skip the logo intro at the start of the OOH video

/* Foot over bridge video: put your video in src/assets, then replace the
   line below with:  import BRIDGE_VIDEO from "../assets/your-bridge-video.mp4";
   Until then the bridge photo is shown with a slow camera move. */
const BRIDGE_VIDEO: string | null = null;

const HERO_SLIDES = [
  {
    key: "parking",
    tab: "Multilevel Parking",
    kicker: "Multilevel Car Parking",
    title: "Nava Nirman",
    accent: "Associates",
    tag: "Innovative Infrastructure.",
    tagAccent: "Efficient Urban Solutions.",
    text: "Building practical solutions for the evolving needs of modern cities.",
    features: [
      { icon: Building2, label: "Smart Infrastructure" },
      { icon: Layers, label: "Space Optimization" },
      { icon: ShieldCheck, label: "Safety & Reliability" },
      { icon: Settings, label: "Sustainable Solutions" },
    ],
    steps: ["Design", "Build", "Operate", "Maintain"],
    to: "/multilevel-parking",
    cta: "Explore parking",
  },
  {
    key: "bridge",
    tab: "Foot Over Bridges",
    kicker: "Foot Over Bridges",
    title: "Safe Crossings.",
    accent: "Seen From Both Sides.",
    tag: "Safer roads for people.",
    tagAccent: "Bigger reach for brands.",
    text: "We build foot over bridges that help people cross busy roads safely – with brand panels facing traffic in both directions.",
    features: [
      { icon: ShieldCheck, label: "Safe Crossings" },
      { icon: ArrowLeftRight, label: "Both-side Panels" },
      { icon: Hammer, label: "Built In-house" },
      { icon: Settings, label: "Maintained by Us" },
    ],
    steps: ["Design", "Build", "Operate", "Maintain"],
    to: "/foot-over-bridges",
    cta: "Explore bridges",
  },
  {
    key: "ooh",
    tab: "OOH & DOOH Media",
    kicker: "OOH & DOOH Media",
    title: "Your Brand,",
    accent: "Larger Than Life.",
    tag: "On the road",
    tagAccent: "your customers take.",
    text: "Static and digital displays across South India – placed where people live, work and travel.",
    features: [
      { icon: MapPin, label: "565+ Locations" },
      { icon: MonitorPlay, label: "Digital LED Screens" },
      { icon: Layers, label: "Static Hoardings" },
      { icon: Plane, label: "Airport Road" },
    ],
    steps: ["Plan", "Book", "Execute", "Optimise"],
    to: "/ooh-dooh-media",
    cta: "Explore media",
  },
];

/* =====================================================================
   3D SCENE SETTINGS
   ===================================================================== */
const HERO_TOWERS = 7; // rotary parking towers in the row
const HERO_PALLETS = 10; // cars in each tower
const HERO_SPEED = 0.9; // how fast the cars go round (bigger = faster)
const HERO_CAR_COLOURS = [0xf2f2f0, 0xb9bec6, 0x1c1d21, 0x5a5f68, 0x8c1218, 0x1d3f7a, 0xe7e4dc, 0x2b2e33];

/* loop the pallets travel round (a tall "stadium" shape) */
const LOOP_R = 1.55; // radius of the top and bottom curve
const LOOP_H = 13; // straight part
const LOOP_B = 3.75; // height of the bottom curve's centre
const LOOP_LEN = 2 * LOOP_H + 2 * Math.PI * LOOP_R;

function loopPoint(s: number) {
  let t = ((s % LOOP_LEN) + LOOP_LEN) % LOOP_LEN;
  if (t < LOOP_H) return { x: LOOP_R, y: LOOP_B + t }; // up the right side
  t -= LOOP_H;
  if (t < Math.PI * LOOP_R) {
    const a = t / LOOP_R; // over the top
    return { x: LOOP_R * Math.cos(a), y: LOOP_B + LOOP_H + LOOP_R * Math.sin(a) };
  }
  t -= Math.PI * LOOP_R;
  if (t < LOOP_H) return { x: -LOOP_R, y: LOOP_B + LOOP_H - t }; // down the left side
  t -= LOOP_H;
  const a = Math.PI + t / LOOP_R; // round the bottom
  return { x: LOOP_R * Math.cos(a), y: LOOP_B + LOOP_R * Math.sin(a) };
}

/* ---------- car shapes: real car side profiles, pushed out to full width ---------- */
function profile(points: [number, number][], width: number, bevel: number) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 6,
  });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2); // length now runs front-to-back (+z = front)
  g.computeVertexNormals();
  return g;
}

/* ---------- shared materials & shapes (made once) ---------- */
function makeKit() {
  const steel = new THREE.MeshStandardMaterial({ color: 0xb4bec9, metalness: 0.85, roughness: 0.28 });
  const steelDark = new THREE.MeshStandardMaterial({ color: 0x7a8592, metalness: 0.8, roughness: 0.35 });
  const pallet = new THREE.MeshStandardMaterial({ color: 0x4a4f56, metalness: 0.6, roughness: 0.5 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x0e141d,
    metalness: 0.2,
    roughness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  const tyre = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.9 });
  const rim = new THREE.MeshStandardMaterial({ color: 0xd0d4da, metalness: 1, roughness: 0.2 });
  const head = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xfff1c4, emissiveIntensity: 2.2 });
  const tail = new THREE.MeshStandardMaterial({ color: 0xb3161c, emissive: 0xff1f1f, emissiveIntensity: 1.6 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x18191c, roughness: 0.6 });
  const paints = HERO_CAR_COLOURS.map(
    (c) =>
      new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.6, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 })
  );
  return {
    steel,
    steelDark,
    pallet,
    glass,
    tyre,
    rim,
    head,
    tail,
    trim,
    paints,
    // lower body: bumper, bonnet, doors, boot
    body: profile(
      [
        [-2.22, 0.32],
        [-2.28, 0.62],
        [-2.2, 0.9],
        [-1.85, 0.99],
        [1.2, 0.99],
        [2.0, 0.88],
        [2.26, 0.7],
        [2.28, 0.46],
        [2.18, 0.32],
      ],
      1.78,
      0.07
    ),
    // glass house: windscreen, side windows, rear window
    cabin: profile(
      [
        [-1.78, 0.97],
        [-1.12, 1.43],
        [0.3, 1.46],
        [1.18, 0.97],
      ],
      1.56,
      0.06
    ),
    roof: new THREE.BoxGeometry(1.5, 0.05, 1.36),
    sill: new THREE.BoxGeometry(1.82, 0.12, 3.2),
    wheel: new THREE.CylinderGeometry(0.35, 0.35, 0.25, 22).rotateZ(Math.PI / 2),
    hub: new THREE.CylinderGeometry(0.22, 0.22, 0.27, 14).rotateZ(Math.PI / 2),
    lamp: new THREE.BoxGeometry(0.46, 0.12, 0.06),
    grille: new THREE.BoxGeometry(0.9, 0.16, 0.05),
    plate: new THREE.BoxGeometry(2.7, 0.12, 5.2),
    rod: new THREE.CylinderGeometry(0.045, 0.045, 1, 6),
    box: new THREE.BoxGeometry(1, 1, 1),
  };
}
type Kit = ReturnType<typeof makeKit>;

/* soft glow for headlights */
function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  if (x) {
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,248,220,1)");
    g.addColorStop(0.25, "rgba(255,236,180,0.55)");
    g.addColorStop(1, "rgba(255,220,150,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(c);
}

/* a car: origin at the bottom centre, front facing +z */
function makeCar(kit: Kit, colour: number, glow?: THREE.SpriteMaterial) {
  const car = new THREE.Group();
  const paint = kit.paints[colour % kit.paints.length];
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    car.add(m);
    return m;
  };
  add(kit.body, paint, 0, 0, 0);
  add(kit.cabin, kit.glass, 0, 0, 0);
  add(kit.roof, paint, 0, 1.46, -0.38);
  add(kit.sill, kit.trim, 0, 0.36, 0);
  add(kit.grille, kit.trim, 0, 0.56, 2.27);
  for (const x of [-0.82, 0.82])
    for (const z of [-1.4, 1.42]) {
      add(kit.wheel, kit.tyre, x, 0.35, z);
      add(kit.hub, kit.rim, x * 1.02, 0.35, z);
    }
  for (const x of [-0.6, 0.6]) {
    add(kit.lamp, kit.head, x, 0.74, 2.2);
    add(kit.lamp, kit.tail, x, 0.78, -2.22);
    if (glow) {
      const s = new THREE.Sprite(glow);
      s.scale.set(1.3, 1.3, 1);
      s.position.set(x, 0.74, 2.4);
      car.add(s);
    }
  }
  return car;
}

/* a steel beam between two points */
function beam(kit: Kit, a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material) {
  const len = a.distanceTo(b);
  const m = new THREE.Mesh(kit.rod, mat);
  m.scale.set(r / 0.045, len, r / 0.045);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  m.castShadow = true;
  return m;
}

/* one rotary parking tower: steel frame + pallets that go round */
function makeTower(kit: Kit, seed: number) {
  const tower = new THREE.Group();
  const frame = new THREE.Group();
  tower.add(frame);

  const OUT = LOOP_R + 1.0; // outer frame half-width
  const ZF = 2.85; // front / back frame position
  const TOP = LOOP_B + LOOP_H; // where the arch starts

  // outer frame with an arched top, front and back
  for (const z of [-ZF, ZF]) {
    const path = new THREE.CurvePath<THREE.Vector3>();
    path.add(new THREE.LineCurve3(new THREE.Vector3(OUT, 0, z), new THREE.Vector3(OUT, TOP, z)));
    const arc = new THREE.EllipseCurve(0, TOP, OUT, OUT * 1.05, 0, Math.PI, false, 0);
    const pts = arc.getPoints(24).map((p) => new THREE.Vector3(p.x, p.y, z));
    path.add(new THREE.CatmullRomCurve3(pts));
    path.add(new THREE.LineCurve3(new THREE.Vector3(-OUT, TOP, z), new THREE.Vector3(-OUT, 0, z)));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(path, 120, 0.16, 8, false), kit.steel);
    tube.castShadow = true;
    frame.add(tube);

    // inner chain-guide loop
    const loopPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 96; i++) {
      const p = loopPoint((i / 96) * LOOP_LEN);
      loopPts.push(new THREE.Vector3(p.x, p.y, z * 0.93));
    }
    const guide = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loopPts, true), 160, 0.09, 6, true),
      kit.steelDark
    );
    frame.add(guide);

    // horizontal braces across the front / back (kept above car height so cars can drive in)
    for (let y = 3.0; y < TOP; y += 2.6) {
      frame.add(beam(kit, new THREE.Vector3(-OUT, y, z), new THREE.Vector3(OUT, y, z), 0.06, kit.steelDark));
    }
  }

  // side lattice joining front and back frames
  for (const x of [-OUT, OUT]) {
    let flip = false;
    for (let y = 0.2; y < TOP; y += 2.6) {
      const y2 = Math.min(TOP, y + 2.6);
      frame.add(beam(kit, new THREE.Vector3(x, y, -ZF), new THREE.Vector3(x, y, ZF), 0.07, kit.steel));
      frame.add(
        beam(kit, new THREE.Vector3(x, flip ? y : y2, -ZF), new THREE.Vector3(x, flip ? y2 : y, ZF), 0.05, kit.steelDark)
      );
      flip = !flip;
    }
  }
  // top beam over the arch
  frame.add(
    beam(kit, new THREE.Vector3(0, TOP + OUT * 1.05, -ZF), new THREE.Vector3(0, TOP + OUT * 1.05, ZF), 0.12, kit.steel)
  );

  // concrete base
  const base = new THREE.Mesh(kit.box, new THREE.MeshStandardMaterial({ color: 0x9b9890, roughness: 0.9 }));
  base.scale.set(OUT * 2 + 1, 0.08, ZF * 2 + 1.2);
  base.position.y = 0.04;
  base.receiveShadow = true;
  frame.add(base);

  // pallets with cars
  const pallets: THREE.Group[] = [];
  for (let i = 0; i < HERO_PALLETS; i++) {
    const g = new THREE.Group();
    const plate = new THREE.Mesh(kit.plate, kit.pallet);
    plate.position.y = -2.05;
    plate.castShadow = true;
    plate.receiveShadow = true;
    g.add(plate);
    for (const z of [-2.45, 2.45]) {
      g.add(beam(kit, new THREE.Vector3(0, 0, z), new THREE.Vector3(-1.25, -2.0, z), 0.04, kit.steelDark));
      g.add(beam(kit, new THREE.Vector3(0, 0, z), new THREE.Vector3(1.25, -2.0, z), 0.04, kit.steelDark));
    }
    // most pallets carry a car, a few are empty.
    // In the main tower the first platform is kept empty for the arriving car.
    const isMain = seed === MAIN_TOWER;
    if (isMain ? i !== 0 : (i + seed) % 7 !== 3) {
      const car = makeCar(kit, i * 3 + seed * 5);
      car.position.y = -1.99;
      g.add(car);
    }
    g.userData.offset = (isMain ? BOTTOM : 0) + (i / HERO_PALLETS) * LOOP_LEN;
    tower.add(g);
    pallets.push(g);
  }
  return { tower, frame, pallets };
}

/* stripes for the yellow / black kerb */
function kerbTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 16;
  const x = c.getContext("2d");
  if (x) {
    x.fillStyle = "#1c1c1c";
    x.fillRect(0, 0, 128, 16);
    x.fillStyle = "#e8b81e";
    x.fillRect(0, 0, 64, 16);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(60, 1);
  return t;
}

/* road surface with lane lines */
function roadTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const x = c.getContext("2d");
  if (x) {
    x.fillStyle = "#2c2e32";
    x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      x.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`;
      x.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    x.fillStyle = "#e9e6dc";
    x.fillRect(0, 124, 150, 8); // centre dashes
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(16, 1);
  return t;
}

/* =====================================================================
   THE 3D SCENE
   A car comes along the road, turns in and drives onto the empty bottom
   platform of one tower. Then that tower turns a full circle (360°),
   carrying the car up, over the top and back down.
   ===================================================================== */
const MAIN_TOWER = 3; // which tower the car parks in (0 = first)
const TOWER_GAP = 6.6;
const BOTTOM = 2 * LOOP_H + Math.PI * LOOP_R * 1.5; // the lowest point of the loop

type HeroControl = { active: boolean; epoch: number };

function useParkingScene(host: RefObject<HTMLDivElement | null>, ctl: RefObject<HeroControl>) {
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xe9c9a2, 70, 160);
    // soft reflections on the steel and car paint
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 400);
    const target = new THREE.Vector3(13, 10, -2);

    // light: soft sky + warm low sun from the back right (sunset)
    scene.add(new THREE.HemisphereLight(0xdbe7f7, 0x5a4a3a, 1.0));
    const sun = new THREE.DirectionalLight(0xffc98f, 2.6);
    sun.position.set(70, 30, -40);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -45;
    sc.right = 45;
    sc.top = 35;
    sc.bottom = -20;
    sc.near = 10;
    sc.far = 200;
    sun.shadow.bias = -0.0004;
    sun.target.position.set(16, 0, 0);
    scene.add(sun, sun.target);
    const fill = new THREE.DirectionalLight(0xdfe8f5, 1.5);
    fill.position.set(-30, 20, 40);
    scene.add(fill);

    const kit = makeKit();

    // ground, paving, road, kerb, low wall
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(400, 400),
      new THREE.MeshStandardMaterial({ color: 0x6b6a5f, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(260, 11),
      new THREE.MeshStandardMaterial({ map: roadTexture(), roughness: 0.85 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(20, 0.02, 13);
    road.receiveShadow = true;
    scene.add(road);

    const GATE = MAIN_TOWER * TOWER_GAP; // x of the entrance
    const kerbMat = new THREE.MeshStandardMaterial({ map: kerbTexture(), roughness: 0.8 });
    for (const [x1, x2] of [
      [-110, GATE - 2.6],
      [GATE + 2.6, 150],
    ]) {
      const kerb = new THREE.Mesh(new THREE.BoxGeometry(x2 - x1, 0.3, 0.5), kerbMat);
      kerb.position.set((x1 + x2) / 2, 0.15, 7.3);
      scene.add(kerb);
    }

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(260, 0.12, 2.6),
      new THREE.MeshStandardMaterial({ color: 0xa39a8c, roughness: 0.95 })
    );
    path.position.set(20, 0.06, 5.8);
    path.receiveShadow = true;
    scene.add(path);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xbdb6aa, roughness: 0.9 });
    for (const [x1, x2] of [
      [-18, GATE - 2.4],
      [GATE + 2.4, 52],
    ]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(x2 - x1, 0.9, 0.35), wallMat);
      wall.position.set((x1 + x2) / 2, 0.45, 4.4);
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);
      scene.add(beam(kit, new THREE.Vector3(x1, 2.0, 4.4), new THREE.Vector3(x2, 2.0, 4.4), 0.04, kit.steelDark));
      for (let x = x1 + 0.4; x <= x2; x += 1.2) {
        scene.add(beam(kit, new THREE.Vector3(x, 0.9, 4.4), new THREE.Vector3(x, 2.0, 4.4), 0.03, kit.steelDark));
      }
    }

    // street lamps along the footpath
    const pole = new THREE.MeshStandardMaterial({ color: 0x3b3f45, metalness: 0.7, roughness: 0.4 });
    const bulb = new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffe2a0, emissiveIntensity: 2 });
    const glow = new THREE.SpriteMaterial({
      map: glowTexture(),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    });
    for (let x = -14; x <= 52; x += 11) {
      scene.add(beam(kit, new THREE.Vector3(x, 0, 6.4), new THREE.Vector3(x, 6.5, 6.4), 0.09, pole));
      scene.add(beam(kit, new THREE.Vector3(x, 6.5, 6.4), new THREE.Vector3(x, 6.7, 8.0), 0.06, pole));
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.9), bulb);
      head.position.set(x, 6.62, 8.1);
      scene.add(head);
      const g = new THREE.Sprite(glow);
      g.scale.set(2.2, 2.2, 1);
      g.position.set(x, 6.5, 8.1);
      scene.add(g);
    }

    // green verge between the wall and the towers
    const verge = new THREE.Mesh(
      new THREE.BoxGeometry(70, 0.08, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x4f6b32, roughness: 1 })
    );
    verge.position.set(17, 0.04, 2.6);
    verge.receiveShadow = true;
    scene.add(verge);

    // trees
    const leaf = new THREE.MeshStandardMaterial({ color: 0x2f4a24, roughness: 0.95, flatShading: true });
    const leafLight = new THREE.MeshStandardMaterial({ color: 0x4d6b2c, roughness: 0.95, flatShading: true });
    const bark = new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 1 });
    const blob = new THREE.IcosahedronGeometry(1, 1);
    const addTree = (x: number, z: number, s: number) => {
      const t = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.25 * s, 3 * s, 6), bark);
      trunk.position.y = 1.5 * s;
      t.add(trunk);
      for (let i = 0; i < 9; i++) {
        const b = new THREE.Mesh(blob, i % 3 ? leaf : leafLight);
        b.scale.setScalar((1.0 + Math.random() * 0.7) * s);
        b.position.set((Math.random() - 0.5) * 2.6 * s, (3.2 + Math.random() * 2.2) * s, (Math.random() - 0.5) * 2.6 * s);
        b.castShadow = true;
        t.add(b);
      }
      t.position.set(x, 0, z);
      scene.add(t);
    };
    addTree(-8, -1, 1.6);
    addTree(-12, -9, 2);
    addTree(48, 2, 1.5);
    addTree(56, -6, 1.8);
    for (let i = 0; i < 6; i++) addTree(-4 + i * 9, -12 - (i % 2) * 3, 1.5 + (i % 3) * 0.3);

    // the parking towers
    const towers: ReturnType<typeof makeTower>[] = [];
    for (let i = 0; i < HERO_TOWERS; i++) {
      const t = makeTower(kit, i);
      t.tower.position.set(i * TOWER_GAP, 0, 0);
      scene.add(t.tower);
      towers.push(t);
    }

    // traffic on the road
    const traffic: { car: THREE.Group; dir: number; speed: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const dir = i % 2 ? -1 : 1;
      const car = makeCar(kit, i * 2 + 1, glow);
      car.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      car.position.set(-30 + i * 13, 0, dir > 0 ? 16.8 : 10.2);
      scene.add(car);
      traffic.push({ car, dir, speed: 7 + (i % 3) * 1.5 });
    }

    // the car that comes to park
    const parker = makeCar(kit, 4, glow);
    scene.add(parker);
    const route = new THREE.CatmullRomCurve3([
      new THREE.Vector3(GATE - 46, 0, 13.6),
      new THREE.Vector3(GATE - 18, 0, 13.6),
      new THREE.Vector3(GATE - 6, 0, 13.2),
      new THREE.Vector3(GATE - 1.2, 0, 9.6),
      new THREE.Vector3(GATE, 0, 6),
      new THREE.Vector3(GATE, 0.1, 3),
      new THREE.Vector3(GATE, 0.21, 0),
    ]);
    const mainTower = towers[MAIN_TOWER];
    const bay = mainTower.pallets[0]; // the empty platform
    const DRIVE_FROM = 0.4;
    const DRIVE_FOR = 4.6;
    const TURN_FROM = 5.3;
    const TURN_FOR = 4.4;
    const ease = (k: number) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
    let seq = 0; // seconds since this slide started
    let seenEpoch = -1;
    let mainTravel = 0;
    const resetSequence = () => {
      seq = 0;
      mainTravel = 0;
      if (parker.parent !== scene) scene.add(parker);
      parker.position.copy(route.getPointAt(0));
      parker.rotation.set(0, Math.PI / 2, 0);
    };
    resetSequence();

    // size
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // on wide screens leave room for the text on the left
      const wide = w / h > 1.25;
      camera.position.set(wide ? -25 : -34, wide ? 3.2 : 4, wide ? 31 : 52);
      target.set(wide ? 13 : 16, wide ? 10 : 9.5, -2);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // mouse moves the camera a little
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width - 0.5;
      mouse.y = (e.clientY - r.top) / r.height - 0.5;
    };
    window.addEventListener("pointermove", onMove);

    // only draw while the hero is on screen
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const base = camera.position.clone();
    const clock = new THREE.Clock();
    let travelled = 0;
    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const c = ctl.current;
      if (!visible || !c || !c.active) {
        clock.getDelta();
        return;
      }
      if (c.epoch !== seenEpoch) {
        seenEpoch = c.epoch;
        resetSequence();
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      if (!still) travelled += dt * HERO_SPEED * 0.5;
      seq += dt;

      // 1) the car drives in and stops on the empty platform
      if (parker.parent === scene) {
        const k = still ? 1 : Math.min(1, Math.max(0, (seq - DRIVE_FROM) / DRIVE_FOR));
        const u = ease(k);
        parker.position.copy(route.getPointAt(u));
        const dir = route.getTangentAt(Math.min(u, 0.999));
        parker.rotation.y = Math.atan2(dir.x, dir.z);
        if (k >= 1) {
          // now it rides on the platform
          bay.add(parker);
          parker.position.set(0, -1.99, 0);
          parker.rotation.set(0, Math.PI, 0);
        }
      }
      // 2) the tower turns a full circle with the car on board
      if (parker.parent === bay && !still) {
        const k = Math.min(1, Math.max(0, (seq - TURN_FROM) / TURN_FOR));
        mainTravel = ease(k) * LOOP_LEN;
      }

      towers.forEach((tw, i) => {
        // towers rise up one after another when the page opens
        const grow = still ? 1 : Math.min(1, Math.max(0, (t - i * 0.18) / 1.1));
        const e = 1 - Math.pow(1 - grow, 3);
        tw.tower.scale.set(1, Math.max(0.001, e), 1);
        tw.pallets.forEach((p) => {
          const along = i === MAIN_TOWER ? mainTravel : travelled + i * 1.3;
          const pt = loopPoint(p.userData.offset + along);
          p.position.set(pt.x, pt.y, 0);
        });
      });

      traffic.forEach((c) => {
        if (still) return;
        c.car.position.x += c.dir * c.speed * dt;
        if (c.car.position.x > 70) c.car.position.x = -40;
        if (c.car.position.x < -40) c.car.position.x = 70;
      });

      // camera: slow drift + mouse
      const cx = base.x + Math.sin(t * 0.12) * 1.2 + mouse.x * 3;
      const cy = Math.max(2.5, base.y + mouse.y * -1.5);
      camera.position.x += (cx - camera.position.x) * 0.04;
      camera.position.y += (cy - camera.position.y) * 0.04;
      camera.lookAt(target);
      renderer.render(scene, camera);
    };
    // pick up the size the resize set
    base.copy(camera.position);
    const syncBase = new ResizeObserver(() => base.copy(camera.position));
    syncBase.observe(el);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      syncBase.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const m = o.material as THREE.Material | THREE.Material[];
          (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose());
        }
      });
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [host]);
}

/* =====================================================================
   HERO SLIDER – parking (3D) → foot over bridges → OOH & DOOH,
   a new slide every 10 seconds
   ===================================================================== */
function HeroSlider() {
  const [slide, setSlide] = useState(0);
  const stage = useRef<HTMLDivElement | null>(null);
  const ctl = useRef<HeroControl>({ active: true, epoch: 0 });
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  useParkingScene(stage, ctl);

  // next slide every 10 seconds
  useEffect(() => {
    const id = window.setTimeout(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), SLIDE_TIME);
    return () => window.clearTimeout(id);
  }, [slide]);

  // tell the 3D scene and the videos which slide is showing
  useEffect(() => {
    ctl.current.active = slide === 0;
    if (slide === 0) ctl.current.epoch += 1;
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === slide) {
        // the OOH video starts after its logo intro
        v.currentTime = i === 2 ? OOH_VIDEO_START : 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [slide]);

  return (
    <section className="ph-hero" aria-label="Nava Nirman Associates">
      {/* ---------- media on the right ---------- */}
      <div className={`ph-media ${slide === 0 ? "is-on" : ""}`} aria-hidden="true">
        <div className="ph-sky">
          <span className="ph-sun" />
        </div>
        <div className="ph-stage" ref={stage} />
      </div>

      <div className={`ph-media ${slide === 1 ? "is-on" : ""}`} aria-hidden="true">
        {BRIDGE_VIDEO ? (
          <video
            ref={(el) => {
              videos.current[1] = el;
            }}
            src={BRIDGE_VIDEO}
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <img className="ph-pan" src={IMG.footOverBridge} alt="" />
        )}
      </div>

      <div className={`ph-media ${slide === 2 ? "is-on" : ""}`} aria-hidden="true">
        <video
          ref={(el) => {
            videos.current[2] = el;
          }}
          className="ph-video-right"
          src={OOH_VIDEO}
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>

      <div className="ph-shade" aria-hidden="true" />

      {/* ---------- text on the left ---------- */}
      <div className="ph-text">
        {HERO_SLIDES.map((sl, i) => (
          <div key={sl.key} className={`ph-copy ${i === slide ? "is-on" : ""}`} aria-hidden={i !== slide}>
            <span className="ph-kicker">{sl.kicker}</span>
            <h2 className="ph-title">
              {sl.title}
              <span>{sl.accent}</span>
            </h2>
            <p className="ph-tag">
              {sl.tag} <span>{sl.tagAccent}</span>
            </p>
            <p className="ph-sub">{sl.text}</p>

            <ul className="ph-features">
              {sl.features.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <span className="ph-icon">
                    <Icon size={15} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <div className="ph-actions">
              <Link to={sl.to} className="ph-btn ph-btn--gold" tabIndex={i === slide ? 0 : -1}>
                {sl.cta} <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="ph-btn ph-btn--line" tabIndex={i === slide ? 0 : -1}>
                Get a Quote
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- slide tabs with a 10-second timer ---------- */}
      <div className="ph-tabs" role="tablist" aria-label="Hero slides">
        {HERO_SLIDES.map((sl, i) => (
          <button
            key={sl.key}
            type="button"
            role="tab"
            aria-selected={i === slide}
            className={i === slide ? "is-on" : ""}
            onClick={() => setSlide(i)}
          >
            {sl.tab}
            <span className="ph-tab-bar">
              {i === slide && <i key={slide} style={{ animationDuration: `${SLIDE_TIME}ms` }} />}
            </span>
          </button>
        ))}
      </div>

      <h1 className="hm-sr-only">Nava Nirman Associates – multilevel car parking, foot over bridges and outdoor media</h1>
    </section>
  );
}

/*
  KBR PARK SECTION
  Your own video shown on a "control room" monitor, with a live clock,
  REC light and play / sound / full-screen buttons.
  Beside it, a small animated rotary tower shows how the cars move.
*/
function KbrParking() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [now, setNow] = useState(() => new Date());

  // live clock on the monitor
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // play only while the section is on screen (saves data and battery)
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const fullScreen = () => {
    const v = videoRef.current;
    if (v && v.requestFullscreen) void v.requestFullscreen();
  };

  const stamp = now.toLocaleString("en-GB", { hour12: false }).replace(",", "");

  return (
    <section className="kb-section">
      <div className="kb-grid">
        {/* ---------- left: story + rotary tower ---------- */}
        <div className="kb-text">
          <span className="hm-kicker">Our landmark project</span>
          <h2>
            KBR Park <span>Multi-Level Car Parking</span>
          </h2>
          <p>
            Hyderabad's first automated smart rotary car parking, built by Nava Nirman Associates under
            the PPP model with the support of GHMC at KBR Park, Jubilee Hills.
          </p>

          <div className="kb-explain">
            {/* animated rotary tower – cars stay level while the loop turns */}
            <div className="kb-tower" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="kb-car"
                  style={{ animationDelay: `${-i * 2}s`, color: CAR_COLOURS[(i * 3) % CAR_COLOURS.length] }}
                >
                  <CarSide />
                </span>
              ))}
              <span className="kb-tower-base" />
            </div>

            {/* features as parking bays */}
            <ul className="kb-bays">
              {KBR_FEATURES.map((f, i) => (
                <li key={f.tag}>
                  <span className="kb-bay-num">P{i + 1}</span>
                  <span className="kb-bay-text">
                    <strong>{f.tag}</strong>
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Link to="/our-work" className="hm-link hm-link--light">
            View more work <ArrowRight size={16} />
          </Link>
        </div>

        {/* ---------- right: control-room monitor ---------- */}
        <div className="kb-monitor-wrap">
          <div className="kb-monitor">
            <div className="kb-screen">
              <video
                ref={videoRef}
                src={KBR_VIDEO}
                muted
                loop
                playsInline
                preload="metadata"
                onClick={togglePlay}
                aria-label="KBR Park multi-level car parking, Hyderabad"
              />
              <span className="kb-scan" aria-hidden="true" />
              <span className="kb-corner kb-corner--tl" aria-hidden="true" />
              <span className="kb-corner kb-corner--br" aria-hidden="true" />

              <span className="kb-time">{stamp}</span>
              <span className="kb-cam">CAM 01 · KBR PARK, JUBILEE HILLS</span>

              <div className="kb-controls">
                <button onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"}>
                  {playing ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
                  {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <button onClick={fullScreen} aria-label="Full screen">
                  <Maximize2 size={18} />
                </button>
              </div>
            </div>
            {/* Play / Pause button in the middle of the frame */}
            <button
              className={`kb-rec-btn ${playing ? "is-on" : ""}`}
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              {playing ? "PAUSE" : "PLAY"}
            </button>
          </div>
          <div className="kb-stand" aria-hidden="true">
            <span />
            <i />
          </div>
        </div>
      </div>
    </section>
  );
}

/*
  FOOT OVER BRIDGES – a live street scene.
  Traffic flows under the bridge, people walk across it, the brand panel
  changes message, and the scene switches between day and night by itself.
*/
function FootOverBridges() {
  const [night, setNight] = useState(false);
  const [ad, setAd] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setNight((n) => !n), 7000);
    return () => clearTimeout(id);
  }, [night]);

  useEffect(() => {
    const id = setTimeout(() => setAd((a) => (a + 1) % FOB_ADS.length), 2600);
    return () => clearTimeout(id);
  }, [ad]);

  return (
    <section className="fb-section">
      <div className="fb-grid">
        {/* ---------- text ---------- */}
        <div className="fb-text">
          <span className="hm-kicker">Foot over bridges</span>
          <h2>
            Safe crossings. <span>Seen from both sides.</span>
          </h2>
          <p>
            We build foot over bridges that help people cross busy roads safely – and give brands a panel
            that faces traffic in both directions.
          </p>
          <ul className="fb-points">
            {FOB_POINTS.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.text}>
                  <span>
                    <Icon size={20} />
                  </span>
                  {p.text}
                </li>
              );
            })}
          </ul>
          <Link to="/media-formats" className="hm-btn hm-btn--maroon">
            Learn more <ArrowRight size={18} />
          </Link>
        </div>

        {/* ---------- live scene ---------- */}
        <div className={`fb-scene ${night ? "is-night" : ""}`} aria-hidden="true">
          <span className="fb-sky-body" />
          <span className="fb-skyline" />

          {/* street lamps */}
          <span className="fb-lamp fb-lamp--l" />
          <span className="fb-lamp fb-lamp--r" />

          {/* road with traffic in both directions */}
          <div className="fb-road">
            <span className="fb-lane-line" />
            {Array.from({ length: 3 }).map((_, i) => (
              <span
                key={`far${i}`}
                className="fb-car fb-car--far"
                style={{ animationDelay: `${-i * 2.6}s`, color: CAR_COLOURS[(i * 5 + 2) % CAR_COLOURS.length] }}
              >
                <CarSide />
              </span>
            ))}
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={`near${i}`}
                className="fb-car fb-car--near"
                style={{ animationDelay: `${-i * 2.1}s`, color: CAR_COLOURS[(i * 3 + 1) % CAR_COLOURS.length] }}
              >
                <CarSide />
              </span>
            ))}
          </div>

          {/* the bridge */}
          <span className="fb-tower fb-tower--l" />
          <span className="fb-tower fb-tower--r" />
          <div className="fb-deck">
            <span className="fb-rail" />
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={`fb-walker fb-walker--${i}`}>
                <i />
              </span>
            ))}
            <div className="fb-panel">
              <span key={ad}>{FOB_ADS[ad]}</span>
            </div>
          </div>

          <button className="fb-switch" onClick={() => setNight((n) => !n)} tabIndex={-1}>
            {night ? <Moon size={16} /> : <Sun size={16} />}
            {night ? "Night" : "Day"}
          </button>
        </div>
      </div>
    </section>
  );
}

/*
  OOH & DOOH – a drive-by view through a car windscreen.
  Your hoardings come towards you down the road and pass by, on both sides.
*/
function DriveBy() {
  return (
    <section className="dv-section">
      <div className="dv-grid">
        {/* ---------- windscreen ---------- */}
        <div className="dv-screen" aria-hidden="true">
          <div className="dv-stage">
            <span className="dv-sun" />
            <span className="dv-city" />
            <div className="dv-ground" />
            {DRIVE_BOARDS.map((b, i) => (
              <div
                key={b.label}
                className="dv-board"
                style={{ "--side": i % 2 ? 1 : -1, animationDelay: `${-i * 1.6}s` } as CSSProperties}
              >
                <div className="dv-board-in">
                  <span className="dv-frame">
                    <img src={b.img} alt="" draggable={false} />
                  </span>
                  <span className="dv-legs">
                    <i />
                    <i />
                  </span>
                  <em>{b.label}</em>
                </div>
              </div>
            ))}
          </div>
          {/* car windscreen frame, mirror and dashboard */}
          <span className="dv-frame-glass" />
          <span className="dv-mirror" />
          <div className="dv-dash">
            <span className="dv-dash-live">
              <i /> Live drive · Hyderabad
            </span>
            <span className="dv-dash-speed">
              <b>565+</b> locations
            </span>
          </div>
        </div>

        {/* ---------- text ---------- */}
        <div className="dv-text">
          <span className="hm-kicker">OOH &amp; DOOH media</span>
          <h2>
            Your brand, on the road <span>your customers take.</span>
          </h2>
          <p>Static and digital displays across South India and other places – placed where people live, work and travel.</p>
          <div className="dv-chips">
            {OOH_TYPES.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Link to="/media-formats" className="hm-btn hm-btn--green">
            Explore media formats <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/*
  WHAT WE DO – a 3D cube visitors can drag to spin.
  Its four sides are Plan, Book, Execute and Optimise, and the logo is on top.
  It turns to the next side by itself every 5 seconds (it only stops while
  someone is dragging it) and snaps to the nearest side when you let go.
*/
function StepCube() {
  const [angle, setAngle] = useState(0); // how far the cube has turned (degrees)
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x: 0, start: 0, lastX: 0, lastT: 0, speed: 0 });

  // which side is facing the visitor
  const active = ((Math.round(-angle / 90) % PROCESS.length) + PROCESS.length) % PROCESS.length;
  const step = PROCESS[active];

  // turn to the next side on its own
  useEffect(() => {
    if (dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setAngle((a) => Math.round(a / 90) * 90 - 90), STEP_TIME);
    return () => clearTimeout(id);
  }, [angle, dragging]);

  // turn the shortest way to side i
  const goTo = (i: number) =>
    setAngle((a) => {
      const now = Math.round(a / 90);
      let diff = (-i - now) % 4;
      if (diff > 2) diff -= 4;
      if (diff < -2) diff += 4;
      return (now + diff) * 90;
    });

  const onDown = (e: ReactPointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, start: angle, lastX: e.clientX, lastT: performance.now(), speed: 0 };
    setDragging(true);
  };
  const onMove = (e: ReactPointerEvent) => {
    if (!dragging) return;
    const d = drag.current;
    const now = performance.now();
    d.speed = (e.clientX - d.lastX) / Math.max(now - d.lastT, 1);
    d.lastX = e.clientX;
    d.lastT = now;
    setAngle(d.start + (e.clientX - d.x) * 0.45);
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    // a quick flick carries the cube a little further, then it snaps to a side
    setAngle((a) => Math.round((a + drag.current.speed * 160) / 90) * 90);
  };

  return (
    <section className="cb-section">
      <div className="cb-grid">
        {/* ---------- the cube ---------- */}
        <div
          className={`cb-stage ${dragging ? "is-dragging" : ""}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          role="img"
          aria-label={`3D cube showing ${step.word}`}
        >
          <span className="cb-ring" aria-hidden="true" />
          <div className="cb-cube" style={{ "--angle": `${angle}deg` } as CSSProperties}>
            {PROCESS.map((p, f) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.word}
                  className={`cb-face cb-face--${f} ${f === active ? "is-front" : ""}`}
                  style={{ "--f": f } as CSSProperties}
                >
                  <Icon className="cb-face-icon" strokeWidth={2} />
                  <strong>{p.word}</strong>
                  <em>{p.title}</em>
                </div>
              );
            })}
            <div className="cb-face cb-face--top">
              <img src={logo} alt="" draggable={false} />
            </div>
            <div className="cb-face cb-face--bottom" />
          </div>
          <span className="cb-shadow" aria-hidden="true" />
          <span className="cb-hint">
            <MoveHorizontal size={16} /> Drag to spin
          </span>
        </div>

        {/* ---------- details ---------- */}
        <div className="cb-info">
          <span className="hm-kicker">What we do</span>
          <h2>
            Plan. Book. Execute. <span>Optimise.</span>
          </h2>

          <div className="cb-tabs" role="tablist" aria-label="What we do">
            {PROCESS.map((p, i) => (
              <button
                key={p.word}
                role="tab"
                aria-selected={i === active}
                className={i === active ? "is-active" : ""}
                onClick={() => goTo(i)}
              >
                {p.word}
              </button>
            ))}
          </div>

          <div className="cb-detail" key={step.word}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <ul>
              {step.points.map((pt) => (
                <li key={pt}>
                  <CheckCircle2 size={18} /> {pt}
                </li>
              ))}
            </ul>
          </div>

          <Link to="/contact" className="cb-cta">
            Start your campaign <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/*
  OUR WORK – a 3D "coverflow" gallery.
  The project in front is big and straight; the others angle away in 3D.
  Moves on by itself every 4 seconds, and can also be swiped / dragged,
  clicked, or moved with the arrow buttons.
*/
const WORK_TIME = 4000;

function OurWork() {
  const [active, setActive] = useState(0);
  const dragX = useRef<number | null>(null);
  const n = WORK.length;

  const next = () => setActive((a) => (a + 1) % n);
  const prev = () => setActive((a) => (a - 1 + n) % n);

  // always moves on by itself; after a click or swipe the timer simply starts again
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(next, WORK_TIME);
    return () => clearTimeout(id);
  }, [active]);

  // position of each card compared with the front one: -2, -1, 0, 1, 2 ...
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const item = WORK[active];

  return (
    <section className="wk-section">
      <div className="hm-head">
        <span className="hm-kicker">Our work</span>
        <h2>
          Sites we built, branded <span>and keep shining.</span>
        </h2>
      </div>

      {/* ---------- 3D gallery ---------- */}
      <div
        className="wk-stage"
        onPointerDown={(e) => (dragX.current = e.clientX)}
        onPointerUp={(e) => {
          if (dragX.current === null) return;
          const dx = e.clientX - dragX.current;
          dragX.current = null;
          if (dx < -50) next();
          if (dx > 50) prev();
        }}
        onPointerCancel={() => (dragX.current = null)}
      >
        {WORK.map((w, i) => {
          const d = offsetOf(i);
          const abs = Math.abs(d);
          return (
            <button
              key={i}
              type="button"
              className={`wk-card ${d === 0 ? "is-front" : ""}`}
              style={
                {
                  "--d": d,
                  "--abs": abs,
                  zIndex: 10 - abs,
                  opacity: abs > 2 ? 0 : 1,
                  pointerEvents: abs > 2 ? "none" : "auto",
                } as CSSProperties
              }
              onClick={() => (d === 0 ? undefined : setActive(i))}
              aria-label={`${w.title}, ${w.place}`}
              tabIndex={abs > 2 ? -1 : 0}
            >
              <img src={w.img} alt="" draggable={false} />
              <span className="wk-card-tag">
                <MapPin size={13} /> {w.place}
              </span>
            </button>
          );
        })}
      </div>

      {/* ---------- caption + controls ---------- */}
      <div className="wk-bar">
        <button type="button" className="wk-arrow" onClick={prev} aria-label="Previous project">
          <ChevronLeft size={22} />
        </button>

        <div className="wk-caption" key={active}>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </div>

        <button type="button" className="wk-arrow" onClick={next} aria-label="Next project">
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="wk-dots">
        {WORK.map((w, i) => (
          <button
            key={i}
            type="button"
            className={i === active ? "is-active" : ""}
            onClick={() => setActive(i)}
            aria-label={`Show ${w.title}, ${w.place}`}
          >
            {i === active && (
              <span
                key={active}
                style={{ animationDuration: `${WORK_TIME}ms` }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="wk-more">
        <Link to="/our-work" className="wk-btn">
          More about our work <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

/* Counts a number up from 0 when it scrolls into view */
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* Gently fades sections in as you scroll.
   Also watches for sections added later, so nothing ever stays hidden. */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // older browsers: just show everything
    if (!("IntersectionObserver" in window)) {
      root.querySelectorAll(".hm-reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    const watch = () =>
      root.querySelectorAll(".hm-reveal:not(.is-visible)").forEach((el) => io.observe(el));
    watch();

    // pick up any section that appears after the page has loaded
    const mo = new MutationObserver(watch);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return ref;
}

export default function Home() {
  const pageRef = useReveal();

  return (
    <div className="hm-page" ref={pageRef}>
      {/* ============ HERO SLIDER (below the navbar) ============ */}
      <HeroSlider />

      {/* ============ STATS ============ */}
      <section className="hm-stats-wrap">
        <div className="hm-stats">
          {STATS.map((s) => (
            <div className="hm-stat" key={s.label}>
              <strong>
                <CountUp to={s.value} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ MEDIA CATEGORIES ============ */}
      <section className="hm-section">
        <div className="hm-head hm-reveal">
          <span className="hm-kicker">Our Media</span>
          <h2>Our Key Services</h2>
        </div>
        <div className="hm-media">
          {MEDIA.map((m, i) => (
            <Link
              to={m.to}
              className="hm-media-card hm-reveal"
              key={m.title}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="hm-media-img" style={bg(m.img)} />
              <div className="hm-media-body">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <span className="hm-link">
                  Learn more <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ KBR PARK MULTI-LEVEL CAR PARKING – your own video ============ */}
      <KbrParking />

      {/* ============ FOOT OVER BRIDGES ============ */}
      <FootOverBridges />

      {/* ============ OOH & DOOH MEDIA ============ */}
      <DriveBy />

      {/* ============ PLAN · BOOK · EXECUTE · OPTIMISE ============ */}
      <StepCube />

      {/* ============ OUR WORK ============ */}
      <OurWork />

      {/* ============ CTA ============ */}
      <section className="hm-cta hm-reveal">
        <span className="hm-cta-icon">
          <Users size={28} />
        </span>
        <div className="hm-cta-text">
          <h2>Find a team that specializes in reaching your audience.</h2>
          <p>
            Our account managers work one-on-one with you to make sure your
            campaigns run smoothly.
          </p>
        </div>
        <Link to="/contact" className="hm-btn hm-btn--maroon">
          Contact Us <ArrowRight size={18} />
        </Link>
      </section>
      <PoleMenu />
    </div>
  );
}

/* ======================================================================
   OUR WORK PAGE  (route: /our-work)
   ====================================================================== */
/* Our Work page – every site with its photo, heading and description */
export function OurWorkPage() {
  const [active, setActive] = useState<number | null>(null);

  // start at the top of the page when it opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // close the large photo with the Esc key
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const item = active === null ? null : WORK[active];

  return (
    <div className="ow-page">
      {/* ===== Page heading ===== */}
      <header className="ow-hero">
        <span className="ow-kicker">What we done</span>
        <h1>Our Recent Projects<span>.</span></h1>
      </header>

      {/* ===== All sites ===== */}
      <section className="ow-list">
        {WORK.map((w, i) => (
          <article className="ow-item" key={i}>
            <button
              type="button"
              className="ow-item-img"
              onClick={() => setActive(i)}
              aria-label={`View larger photo: ${w.title}, ${w.place}`}
            >
              <img src={w.img} alt={`${w.title}, ${w.place}`} loading="lazy" />
              <span className="ow-hover-card">
                <strong>{w.title}</strong>
                <span>{w.text}</span>
              </span>
            </button>
          </article>
        ))}
      </section>

      {/* ===== Call to action ===== */}
      <section className="ow-cta">
        <div>
          <h2>Want your brand on one of these sites?</h2>
          <p>Tell us your city, budget and dates – we'll send you options and a quote.</p>
        </div>
        <Link to="/contact" className="ow-btn">
          Get a Quote <ArrowRight size={18} />
        </Link>
      </section>

      {/* ===== Large photo when an image is clicked ===== */}
      {item && (
        <div className="ow-lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="ow-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="ow-lightbox-close" onClick={() => setActive(null)} aria-label="Close">
              <X size={22} />
            </button>
            <img src={item.img} alt={`${item.title}, ${item.place}`} />
            <div className="ow-lightbox-text">
              <span className="ow-place">
                <MapPin size={14} /> {item.place}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}