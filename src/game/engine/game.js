// ============================================================================
// GAME ENGINE — loop, input, collision, kamera, interaksi (Canvas 2D).
// ============================================================================
import { buildWorld, areaAt, WORLD, PLAYER_R, SPAWN } from "./world";
import { drawScene } from "./render";

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function circleVsSolids(px, py, r, solids) {
    for (const s of solids) {
        const cx = clamp(px, s.x, s.x + s.w);
        const cy = clamp(py, s.y, s.y + s.h);
        const dx = px - cx;
        const dy = py - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 >= r * r) continue;

        if (d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const push = r - d;
            px += (dx / d) * push;
            py += (dy / d) * push;
        } else {
            // pusat ada di dalam kotak → dorong ke sisi terdekat
            const left = px - s.x;
            const right = s.x + s.w - px;
            const top = py - s.y;
            const bottom = s.y + s.h - py;
            const m = Math.min(left, right, top, bottom);
            if (m === left) px = s.x - r;
            else if (m === right) px = s.x + s.w + r;
            else if (m === top) py = s.y - r;
            else py = s.y + s.h + r;
        }
    }
    return { x: px, y: py };
}

export class GameEngine {
    constructor(canvas, { onState, onInteract, reduceMotion = false } = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d", { alpha: false });
        this.onState = onState;
        this.onInteract = onInteract;
        this.reduceMotion = reduceMotion;

        this.world = buildWorld();
        this.player = {
            x: SPAWN.x, y: SPAWN.y, dir: { x: 0, y: 1 },
            moving: false, walkPhase: 0,
        };
        this.keys = new Set();
        this.joy = { x: 0, y: 0 };
        this.cam = { x: 0, y: 0 };
        this.zoom = 1;
        this.width = 1;
        this.height = 1;
        this.dpr = 1;
        this.time = 0;
        this.paused = false;
        this.nearby = null;
        this.hover = null;
        this.area = null;
        this.running = false;
        this.lastTs = 0;
        this.emitAcc = 0;

        this._bindPointer();
    }

    // ------------------------------------------------------------- lifecycle
    resize() {
        const rect = this.canvas.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.width = w;
        this.height = h;
        this.canvas.width = Math.round(w * this.dpr);
        this.canvas.height = Math.round(h * this.dpr);
        this.zoom = clamp(Math.min(w / 1150, h / 720), 0.62, 1.25);
        this.snapCamera();
    }

    start() {
        if (this.running) return;
        this.running = true;
        this.lastTs = performance.now();
        const loop = (ts) => {
            if (!this.running) return;
            const dt = Math.min(0.05, Math.max(0, (ts - this.lastTs) / 1000));
            this.lastTs = ts;
            this.update(dt);
            this.render();
            this.raf = requestAnimationFrame(loop);
        };
        this.raf = requestAnimationFrame(loop);
    }

    stop() {
        this.running = false;
        if (this.raf) cancelAnimationFrame(this.raf);
    }

    destroy() {
        this.stop();
        this.canvas.removeEventListener("pointerdown", this._onDown);
        this.canvas.removeEventListener("pointermove", this._onMove);
        window.removeEventListener("resize", this._onResize);
    }

    // ----------------------------------------------------------------- input
    setKey(code, down) {
        if (down) this.keys.add(code);
        else this.keys.delete(code);
    }

    clearInput() {
        this.keys.clear();
        this.joy = { x: 0, y: 0 };
        this.player.moving = false;
    }

    setJoystick(v) {
        this.joy = v;
    }

    setPaused(p) {
        this.paused = p;
        if (p) this.clearInput();
    }

    _bindPointer() {
        this._onResize = () => this.resize();
        window.addEventListener("resize", this._onResize);

        this._onMove = (e) => {
            const p = this._toWorld(e);
            this.hover = this.hitTest(p.x, p.y);
            this.canvas.style.cursor = this.hover ? "pointer" : "default";
        };
        this._onDown = (e) => {
            const p = this._toWorld(e);
            const hit = this.hitTest(p.x, p.y);
            if (hit) {
                e.preventDefault();
                this.onInteract?.(hit);
            }
        };
        this.canvas.addEventListener("pointermove", this._onMove, { passive: true });
        this.canvas.addEventListener("pointerdown", this._onDown);
    }

    _toWorld(e) {
        const rect = this.canvas.getBoundingClientRect();
        const sx = (e.clientX - rect.left) / this.zoom;
        const sy = (e.clientY - rect.top) / this.zoom;
        return { x: sx + this.cam.x, y: sy + this.cam.y };
    }

    hitTest(x, y) {
        let best = null;
        let bestD = Infinity;
        for (const o of this.world.objects) {
            const pad = 26;
            if (x < o.x - pad || x > o.x + o.w + pad || y < o.y - pad || y > o.y + o.h + pad) continue;
            const dx = o.x + o.w / 2 - this.player.x;
            const dy = o.y + o.h / 2 - this.player.y;
            const d = dx * dx + dy * dy;
            if (d < bestD) {
                bestD = d;
                best = o;
            }
        }
        // hanya boleh diklik saat masih dekat (agar tidak "teleport" interaksi)
        // 460px agar tetap mudah disentuh jari di layar ponsel kecil.
        if (best && bestD > 460 * 460) return null;
        return best;
    }

    // ------------------------------------------------------------- interaksi
    findNearby() {
        // 92px: jari ponsel butuh radius sedikit lebih besar dari mouse.
        const range = 92;
        let best = null;
        let bestD = Infinity;
        for (const o of this.world.objects) {
            const cx = clamp(this.player.x, o.x, o.x + o.w);
            const cy = clamp(this.player.y, o.y, o.y + o.h);
            const dx = this.player.x - cx;
            const dy = this.player.y - cy;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d <= range && d < bestD) {
                bestD = d;
                best = o;
            }
        }
        return best;
    }

    interact() {
        const target = this.nearby || this.findNearby();
        if (target) this.onInteract?.(target);
        return target;
    }

    teleport(x, y) {
        this.player.x = x;
        this.player.y = y;
        this.player.dir = { x: 0, y: 1 };
        this.snapCamera();
        this.emit(true);
    }

    travelTo(areaId) {
        const a = this.world.areas.find((v) => v.id === areaId);
        if (!a) return;
        this.teleport(a.travel.x, a.travel.y);
    }

    snapCamera() {
        const vw = this.width / this.zoom;
        const vh = this.height / this.zoom;
        this.cam.x = vw >= WORLD.w ? (WORLD.w - vw) / 2 : clamp(this.player.x - vw / 2, 0, WORLD.w - vw);
        this.cam.y = vh >= WORLD.h ? (WORLD.h - vh) / 2 : clamp(this.player.y - vh / 2, 0, WORLD.h - vh);
    }

    // ---------------------------------------------------------------- update
    update(dt) {
        if (!this.paused) this.time += dt;

        let mx = 0;
        let my = 0;
        if (!this.paused) {
            const k = this.keys;
            if (k.has("KeyW") || k.has("ArrowUp")) my -= 1;
            if (k.has("KeyS") || k.has("ArrowDown")) my += 1;
            if (k.has("KeyA") || k.has("ArrowLeft")) mx -= 1;
            if (k.has("KeyD") || k.has("ArrowRight")) mx += 1;
            mx += this.joy.x;
            my += this.joy.y;
        }

        const len = Math.hypot(mx, my);
        if (len > 0.01) {
            mx /= Math.max(1, len);
            my /= Math.max(1, len);
            const speed = 215;
            const nx = this.player.x + mx * speed * dt;
            const ny = this.player.y + my * speed * dt;
            const res = circleVsSolids(nx, ny, PLAYER_R, this.world.solids);
            this.player.x = clamp(res.x, PLAYER_R, WORLD.w - PLAYER_R);
            this.player.y = clamp(res.y, PLAYER_R, WORLD.h - PLAYER_R);
            if (Math.hypot(mx, my) > 0.15) this.player.dir = { x: mx, y: my };
            this.player.moving = true;
            this.player.walkPhase += dt * (1.4 + Math.min(1.4, len));
        } else {
            this.player.moving = false;
        }

        // kamera mengikuti
        const vw = this.width / this.zoom;
        const vh = this.height / this.zoom;
        const tx = vw >= WORLD.w ? (WORLD.w - vw) / 2 : clamp(this.player.x - vw / 2, 0, WORLD.w - vw);
        const ty = vh >= WORLD.h ? (WORLD.h - vh) / 2 : clamp(this.player.y - vh / 2, 0, WORLD.h - vh);
        const k = this.paused ? 1 : Math.min(1, dt * 9);
        this.cam.x += (tx - this.cam.x) * k;
        this.cam.y += (ty - this.cam.y) * k;

        const near = this.findNearby();
        const area = areaAt(this.player.x, this.player.y);
        this.nearby = near;

        this.emitAcc += dt;
        if (this.emitAcc > 0.12 || near !== this._lastNear || area !== this._lastArea) {
            this.emit(near !== this._lastNear || area !== this._lastArea);
            this._lastNear = near;
            this._lastArea = area;
            this.emitAcc = 0;
        }
    }

    emit() {
        this.onState?.({
            nearby: this.nearby,
            area: this.area = areaAt(this.player.x, this.player.y),
            x: this.player.x,
            y: this.player.y,
        });
    }

    // ---------------------------------------------------------------- render
    render() {
        const viewW = this.width / this.zoom;
        const viewH = this.height / this.zoom;
        drawScene(this.ctx, {
            world: this.world,
            player: this.player,
            cam: this.cam,
            time: this.time,
            zoom: this.zoom,
            dpr: this.dpr,
            width: this.width,
            height: this.height,
            reduceMotion: this.reduceMotion,
            nearby: this.nearby,
            hover: this.hover,
            shake: { x: 0, y: 0 },
            view: { x: this.cam.x, y: this.cam.y, w: viewW, h: viewH },
        });
    }
}
