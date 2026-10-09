import { buildWorld } from "./src/game/engine/world.js";
import { drawScene } from "./src/game/engine/render.js";

let bad = 0;
const note = (m) => { bad++; console.log("  ✗ " + m); };
const ok = (m) => console.log("  ✓ " + m);

function makeCtx(label) {
    const calls = { fillRect: [], fillText: [], moveTo: [] };
    const grad = { addColorStop() {} };
    const check = (name, args) => {
        for (const a of args) {
            if (typeof a === "number" && !Number.isFinite(a)) {
                note(`${label}.${name}() arg NaN/Infinity: ${args.join(", ")}`);
                return;
            }
            if (typeof a === "string" && (a.includes("NaN") || a.includes("Infinity"))) {
                note(`${label}.${name}() string with NaN: "${a}"`);
                return;
            }
        }
    };
    const handler = {
        get(_t, prop) {
            if (prop === "canvas") return { width: 1280, height: 720 };
            if (prop === "measureText") return (txt) => ({ width: String(txt).length * 7 });
            if (prop === "createLinearGradient" || prop === "createRadialGradient") return () => grad;
            if (prop === "createPattern") return () => null;
            if (prop === "getImageData") return () => ({ data: new Uint8ClampedArray(4), width: 1, height: 1 });
            if (prop === "getTransform") return () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
            if (typeof prop === "symbol") return undefined;
            return (...args) => {
                if (prop === "fillRect" || prop === "strokeRect") calls.fillRect.push(args);
                if (prop === "fillText") calls.fillText.push(args);
                if (prop === "moveTo") calls.moveTo.push(args);
                if (typeof prop === "string") check(prop, args);
                return undefined;
            };
        },
        set(_t, prop, value) {
            if (typeof value === "string" && (value.includes("NaN") || value.includes("Infinity"))) {
                note(`${label} set ${String(prop)} = "${value}"`);
            }
            return true;
        },
    };
    return { proxy: new Proxy({}, handler), calls };
}

const world = buildWorld();
console.log(`world: ${world.areas.length} areas, ${world.objects.length} objects, ${world.walls.length} walls`);

const W = 1280;
const H = 720;
const mk = (over = {}) => ({
    world,
    player: { x: 1650, y: 1300, dir: { x: 0, y: 1 }, moving: false, walkPhase: 0 },
    cam: { x: 1010, y: 940 },
    time: 1.2,
    zoom: 1,
    dpr: 1,
    width: W,
    height: H,
    reduceMotion: false,
    nearby: world.objects[0],
    hover: null,
    shake: { x: 0, y: 0 },
    view: { x: 1010, y: 940, w: W, h: H },
    ...over,
});

const scenarios = [
    ["spawn (pusat dunia)", mk()],
    ["pojok kiri atas", mk({ cam: { x: 0, y: 0 }, view: { x: 0, y: 0, w: W, h: H }, player: { x: 20, y: 20, dir: { x: -1, y: 0 }, moving: true, walkPhase: 2.1 } })],
    ["pojok kanan bawah", mk({ cam: { x: 3400 - W, y: 2300 - H }, view: { x: 3400 - W, y: 2300 - H, w: W, h: H }, player: { x: 3380, y: 2280, dir: { x: 1, y: -1 }, moving: true, walkPhase: 0.7 } })],
    ["di luar dunia (kamera negatif)", mk({ cam: { x: -300, y: -200 }, view: { x: -300, y: -200, w: W, h: H }, player: { x: -50, y: -50, dir: { x: 0, y: -1 }, moving: false, walkPhase: 0 } })],
    ["zoom 0.62", mk({ zoom: 0.62, view: { x: 0, y: 0, w: W / 0.62, h: H / 0.62 }, cam: { x: 0, y: 0 }, view2: null })],
    ["zoom 1.25 + hover objek", mk({ zoom: 1.25, view: { x: 600, y: 600, w: W / 1.25, h: H / 1.25 }, cam: { x: 600, y: 600 }, hover: world.objects[3], nearby: null })],
    ["reduceMotion", mk({ reduceMotion: true, time: 0 })],
];

for (const [name, s] of scenarios) {
    const { proxy, calls } = makeCtx(name);
    try {
        drawScene(proxy, s);
    } catch (err) {
        note(`drawScene melempar error (${name}): ${err.stack.split("\n")[0]}`);
        continue;
    }
    const floor = calls.fillRect.find((a) => a[0] === 0 && a[1] === 0 && a[2] === 3400 && a[3] === 2300);
    if (!floor) note(`${name}: fillRect lantai dunia tidak ditemukan`);
    else ok(`${name}: OK (${calls.fillRect.length} fillRect, ${calls.fillText.length} label, ${calls.moveTo.length} path)`);
}

// pastikan semua objek bisa digambar sendirian (di view dekat masing-masing)
for (const o of world.objects) {
    const s = mk({
        player: { x: o.x, y: o.y + 40, dir: { x: 0, y: 1 }, moving: false, walkPhase: 0 },
        cam: { x: o.x - W / 2, y: o.y - H / 2 },
        view: { x: o.x - W / 2, y: o.y - H / 2, w: W, h: H },
        nearby: o,
    });
    const { proxy } = makeCtx(`objek ${o.kind}`);
    try {
        drawScene(proxy, s);
    } catch (err) {
        note(`objek ${o.kind}@${o.x},${o.y} error: ${err.message}`);
    }
}
ok(`${world.objects.length} objek digambar tanpa error`);

console.log(bad === 0 ? "RENDER CHECK OK" : `RENDER CHECK GAGAL: ${bad}`);
process.exit(bad === 0 ? 0 : 1);
