// ============================================================================
// RENDER — semua visual digambar prosedural di canvas (tanpa asset image).
// ============================================================================
const C = {
    bg: "#05070f",
    floor: "#0a0e1a",
    grid: "rgba(255,255,255,0.035)",
    gridStrong: "rgba(129,140,248,0.10)",
    wall: "#161d2e",
    wallTop: "rgba(255,255,255,0.10)",
    text: "#e2e8f0",
    dim: "#94a3b8",
};

const font = (weight, size) => `${weight} ${size}px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif`;
const mono = (weight, size) => `${weight} ${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

export function roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
}

function wrap(ctx, text, maxW, maxLines = 3) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = "";
    for (const word of words) {
        const test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > maxW && line) {
            lines.push(line);
            line = word;
            if (lines.length === maxLines) break;
        } else line = test;
    }
    if (lines.length < maxLines && line) lines.push(line);
    if (lines.length === maxLines && line && lines[maxLines - 1] !== line) {
        let last = lines[maxLines - 1];
        while (ctx.measureText(last + "…").width > maxW && last.length > 1) last = last.slice(0, -1);
        lines[maxLines - 1] = last + "…";
    }
    return lines;
}

const pseudo = (i) => {
    const x = Math.sin(i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
};

function inView(s, x, y, w, h, pad = 60) {
    return (
        x + w > s.view.x - pad &&
        x < s.view.x + s.view.w + pad &&
        y + h > s.view.y - pad &&
        y < s.view.y + s.view.h + pad
    );
}

// ------------------------------------------------------------------ layers

function drawFloor(ctx, s) {
    ctx.fillStyle = C.floor;
    ctx.fillRect(s.world.x, s.world.y, s.world.w, s.world.h);

    const vx0 = Math.max(s.view.x, s.world.x);
    const vy0 = Math.max(s.view.y, s.world.y);
    const vx1 = Math.min(s.view.x + s.view.w, s.world.x + s.world.w);
    const vy1 = Math.min(s.view.y + s.view.h, s.world.y + s.world.h);

    const step = 64;
    const x0 = Math.floor(vx0 / step) * step;
    const y0 = Math.floor(vy0 / step) * step;
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = x0; x < vx1 + step; x += step) {
        ctx.moveTo(x, vy0);
        ctx.lineTo(x, vy1);
    }
    for (let y = y0; y < vy1 + step; y += step) {
        ctx.moveTo(vx0, y);
        ctx.lineTo(vx1, y);
    }
    ctx.stroke();

    const big = 320;
    ctx.strokeStyle = C.gridStrong;
    ctx.beginPath();
    for (let x = Math.floor(vx0 / big) * big; x < vx1 + big; x += big) {
        ctx.moveTo(x, vy0);
        ctx.lineTo(x, vy1);
    }
    for (let y = Math.floor(vy0 / big) * big; y < vy1 + big; y += big) {
        ctx.moveTo(vx0, y);
        ctx.lineTo(vx1, y);
    }
    ctx.stroke();
}

function drawAreas(ctx, s) {
    for (const a of s.world.areas) {
        if (!inView(s, a.x, a.y, a.w, a.h)) continue;

        roundRect(ctx, a.x, a.y, a.w, a.h, 22);
        ctx.fillStyle = a.color;
        ctx.fill();

        const g = ctx.createLinearGradient(a.x, a.y, a.x, a.y + 140);
        g.addColorStop(0, hexA(a.accent, 0.14));
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fill();

        ctx.strokeStyle = hexA(a.accent, 0.35);
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = hexA(a.accent, 0.9);
        ctx.font = font(800, 34);
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(a.label, a.x + 26, a.y + 50);

        ctx.fillStyle = C.dim;
        ctx.font = font(500, 14);
        ctx.fillText(a.sub, a.x + 27, a.y + 72);

        ctx.strokeStyle = hexA(a.accent, 0.35);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(a.x + 26, a.y + 86);
        ctx.lineTo(a.x + 130, a.y + 86);
        ctx.stroke();

        if (a.id === "experience") drawRoad(ctx, a, s);
    }
}

function drawRoad(ctx, a, s) {
    const roadY = a.y + a.h - 96;
    ctx.fillStyle = "#0b1310";
    ctx.fillRect(a.x + 40, roadY, a.w - 80, 76);
    ctx.strokeStyle = "rgba(52,211,153,0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(a.x + 40, roadY, a.w - 80, 76);

    ctx.strokeStyle = "rgba(250,204,21,0.55)";
    ctx.lineWidth = 4;
    ctx.setLineDash([26, 22]);
    ctx.lineDashOffset = -((s.time * 40) % 48);
    ctx.beginPath();
    ctx.moveTo(a.x + 54, roadY + 38);
    ctx.lineTo(a.x + a.w - 54, roadY + 38);
    ctx.stroke();
    ctx.setLineDash([]);
}

function drawWalls(ctx, s) {
    for (const w of s.world.walls) {
        if (!inView(s, w.x, w.y, w.w, w.h)) continue;
        ctx.fillStyle = C.wall;
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.fillStyle = C.wallTop;
        if (w.w > w.h) ctx.fillRect(w.x, w.y, w.w, 2);
        else ctx.fillRect(w.x, w.y, 2, w.h);
    }
}

function hexA(hex, a) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// ----------------------------------------------------------------- objects

function label(ctx, text, cx, y, color = C.text, size = 15, weight = 700) {
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = font(weight, size);
    ctx.fillStyle = "rgba(2,6,23,0.75)";
    const w = Math.min(ctx.measureText(text).width + 16, 210);
    roundRect(ctx, cx - w / 2, y - 6, w, size + 14, 8);
    ctx.fill();
    ctx.fillStyle = color;
    let t = text;
    while (ctx.measureText(t).width > w - 12 && t.length > 3) t = t.slice(0, -2);
    ctx.fillText(t + (t !== text ? "…" : ""), cx, y);
}

function drawTerminal(ctx, o, s, accent) {
    const { x, y, w, h } = o;
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h + 6, w * 0.4, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // stand
    ctx.fillStyle = "#0d1526";
    roundRect(ctx, x + w * 0.32, y + h * 0.62, w * 0.36, h * 0.38, 6);
    ctx.fill();
    ctx.fillStyle = "#111c31";
    roundRect(ctx, x + w * 0.16, y + h * 0.9, w * 0.68, 12, 6);
    ctx.fill();

    // monitor
    roundRect(ctx, x + 6, y, w - 12, h * 0.66, 10);
    ctx.fillStyle = "#060b16";
    ctx.fill();
    ctx.strokeStyle = hexA(accent, 0.55);
    ctx.lineWidth = 2;
    ctx.stroke();

    // code lines
    const lines = 5;
    for (let i = 0; i < lines; i++) {
        const seed = pseudo((o.x + i * 7) % 997);
        const wave = 0.5 + 0.5 * Math.sin(s.time * 1.6 + i + o.x * 0.01);
        const bw = (w - 42) * (0.3 + seed * 0.55) * (0.75 + wave * 0.25);
        ctx.fillStyle = hexA(accent, i % 2 === 0 ? 0.75 : 0.4);
        ctx.fillRect(x + 20, y + 14 + i * 11, Math.max(8, bw), 5);
    }

    // status led
    ctx.fillStyle = s.time % 2 < 1 ? "#22c55e" : "#0f766e";
    ctx.beginPath();
    ctx.arc(x + w - 16, y + 12, 3.5, 0, Math.PI * 2);
    ctx.fill();

    label(ctx, o.label, x + w / 2, y + h + 8, C.text, 14, 700);
}

function drawBuilding(ctx, o, s, accent) {
    const { x, y, w, h } = o;
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, "#161b2e");
    g.addColorStop(1, "#0c1020");
    roundRect(ctx, x, y, w, h, 10);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = hexA(accent, 0.45);
    ctx.lineWidth = 2;
    ctx.stroke();

    // windows
    const cols = 3;
    const rows = 4;
    const pw = 26;
    const ph = 20;
    const gx = (w - cols * pw) / (cols + 1);
    const gy = (h - rows * ph) / (rows + 1);
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const idx = r * cols + c + Math.floor(o.x);
            const lit = pseudo(idx) > 0.42;
            const flick = lit && !s.reduceMotion && pseudo(idx + Math.floor(s.time * 1.5)) > 0.9;
            ctx.fillStyle = lit
                ? flick
                    ? hexA(accent, 0.9)
                    : hexA(accent, 0.35)
                : "rgba(255,255,255,0.05)";
            ctx.fillRect(x + gx + c * (pw + gx), y + 18 + r * (ph + gy), pw, ph);
        }
    }

    // portal door
    const dw = 54;
    const dh = 44;
    roundRect(ctx, x + w / 2 - dw / 2, y + h - dh, dw, dh, 8);
    ctx.fillStyle = hexA(accent, 0.18);
    ctx.fill();
    ctx.strokeStyle = hexA(accent, 0.8);
    ctx.lineWidth = 2;
    ctx.stroke();
    if (!s.reduceMotion) {
        const pulse = 0.35 + 0.35 * Math.sin(s.time * 3 + o.x);
        ctx.fillStyle = hexA(accent, pulse);
        ctx.fillRect(x + w / 2 - dw / 2 + 6, y + h - dh + 8, dw - 12, 3);
    }

    // roof antenna
    ctx.strokeStyle = hexA(accent, 0.7);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w - 24, y);
    ctx.lineTo(x + w - 24, y - 14);
    ctx.stroke();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(x + w - 24, y - 16, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = font(700, 13);
    ctx.fillStyle = "#dbe4ff";
    const lines = wrap(ctx, o.label, w + 24, 2);
    lines.forEach((ln, i) => ctx.fillText(ln, x + w / 2, y + h + 8 + i * 15));
}

function drawCheckpoint(ctx, o, s, accent) {
    const { x, y, w, h } = o;
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    roundRect(ctx, x, y + h - 26, w, 26, 8);
    ctx.fill();

    roundRect(ctx, x + 8, y, w - 16, h - 30, 12);
    ctx.fillStyle = "#0b1a17";
    ctx.fill();
    ctx.strokeStyle = hexA(accent, 0.6);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = accent;
    ctx.font = font(800, 34);
    ctx.textBaseline = "top";
    ctx.fillText(o.label, x + w / 2, y + 18);

    ctx.font = font(500, 12);
    ctx.fillStyle = C.dim;
    const lines = wrap(ctx, o.payload?.experience?.company || "", w - 40, 2);
    lines.forEach((ln, i) => ctx.fillText(ln, x + w / 2, y + 62 + i * 15));

    if (!s.reduceMotion) {
        ctx.fillStyle = hexA(accent, 0.25 + 0.2 * Math.sin(s.time * 2.5));
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h - 44, 8, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawConsole(ctx, o, s, accent) {
    const { x, y, w, h } = o;
    // desk
    ctx.fillStyle = "#111a2e";
    roundRect(ctx, x, y + h - 44, w, 44, 8);
    ctx.fill();
    // monitor
    roundRect(ctx, x + 22, y, w - 44, h - 54, 10);
    ctx.fillStyle = "#070c18";
    ctx.fill();
    ctx.strokeStyle = hexA(accent, 0.55);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = font(800, 26);
    ctx.fillStyle = hexA(accent, 0.9);
    ctx.fillText("▲", x + w / 2, y + (h - 54) / 2);
    ctx.font = font(500, 11);
    ctx.fillStyle = C.dim;
    ctx.fillText("KNOWLEDGE", x + w / 2, y + (h - 54) / 2 + 24);

    label(ctx, o.label, x + w / 2, y + h + 6, C.text, 13, 700);
}

function drawFrame(ctx, o, s, accent) {
    const { x, y, w, h } = o;
    roundRect(ctx, x, y, w, h, 12);
    ctx.fillStyle = "#150e22";
    ctx.fill();
    ctx.strokeStyle = hexA(accent, 0.55);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = font(700, 11);
    ctx.fillStyle = hexA(accent, 0.95);
    ctx.fillText(String(o.payload?.achievement?.kind || "AWARD").toUpperCase(), x + 12, y + 12);

    ctx.font = font(700, 14);
    ctx.fillStyle = C.text;
    wrap(ctx, o.label, w - 24, 2).forEach((ln, i) => ctx.fillText(ln, x + 12, y + 34 + i * 17));

    ctx.font = font(500, 11);
    ctx.fillStyle = C.dim;
    ctx.fillText(String(o.payload?.achievement?.period || ""), x + 12, y + h - 26);

    if (!s.reduceMotion) {
        ctx.fillStyle = hexA(accent, 0.12 + 0.1 * Math.sin(s.time * 2 + o.x));
        ctx.fillRect(x + 2, y + h - 6, w - 4, 4);
    }
}

function drawRack(ctx, o, s) {
    const { x, y, w, h } = o;
    roundRect(ctx, x, y, w, h, 8);
    ctx.fillStyle = "#0b111d";
    ctx.fill();
    ctx.strokeStyle = "rgba(148,163,184,0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
        ctx.fillStyle = "rgba(148,163,184,0.14)";
        ctx.fillRect(x + 10, y + 14 + i * 18, w - 20, 12);
        const on = pseudo(i + Math.floor(s.time * 3) + o.x) > 0.55;
        ctx.fillStyle = on ? "#22c55e" : "#1e3a8a";
        ctx.fillRect(x + w - 22, y + 18 + i * 18, 7, 5);
    }
}

function drawPortal(ctx, o, s) {
    const { x, y, w, h } = o;
    ctx.strokeStyle = "rgba(129,140,248,0.75)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h, w / 2 - 4, Math.PI, 0);
    ctx.lineTo(x + w - 4, y + h);
    ctx.stroke();
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    const p = s.reduceMotion ? 0.5 : 0.5 + 0.5 * Math.sin(s.time * 2);
    grad.addColorStop(0, `rgba(129,140,248,${0.05 + p * 0.12})`);
    grad.addColorStop(1, "rgba(244,114,182,0.14)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h, w / 2 - 6, Math.PI, 0);
    ctx.lineTo(x + w - 6, y + h);
    ctx.closePath();
    ctx.fill();
    label(ctx, o.label, x + w / 2, y + h + 8, "#c7d2fe", 13, 700);
}

function drawSign(ctx, o, s) {
    const { x, y, w, h } = o;
    roundRect(ctx, x, y, w, h, 16);
    ctx.fillStyle = "rgba(8,12,26,0.92)";
    ctx.fill();
    ctx.strokeStyle = s.reduceMotion
        ? "rgba(129,140,248,0.6)"
        : `rgba(129,140,248,${0.45 + 0.25 * Math.sin(s.time * 1.6)})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = font(800, 30);
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText(o.payload.title, x + w / 2, y + h / 2 - 16);
    ctx.font = font(600, 17);
    ctx.fillStyle = "#a5b4fc";
    ctx.fillText(o.payload.subtitle, x + w / 2, y + h / 2 + 22);
}

function drawNpc(ctx, o, s) {
    const { x, y, w, h } = o;
    const bob = s.reduceMotion ? 0 : Math.sin(s.time * 3 + o.x) * 3;
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h + 4, w * 0.4, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // body
    roundRect(ctx, x + 6, y + 30 + bob, w - 12, h - 34, 10);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.strokeStyle = "rgba(148,163,184,0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // head
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 22 + bob, 16, 0, Math.PI * 2);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(x + w / 2 - 9, y + 18 + bob, 6, 5);
    ctx.fillRect(x + w / 2 + 3, y + 18 + bob, 6, 5);

    // antenna
    ctx.strokeStyle = "rgba(148,163,184,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y + 6 + bob);
    ctx.lineTo(x + w / 2, y - 6 + bob);
    ctx.stroke();
    ctx.fillStyle = s.reduceMotion ? "#38bdf8" : (s.time % 1 < 0.5 ? "#38bdf8" : "#0c4a6e");
    ctx.beginPath();
    ctx.arc(x + w / 2, y - 9 + bob, 4, 0, Math.PI * 2);
    ctx.fill();

    label(ctx, o.name, x + w / 2, y - 40 + bob, "#bae6fd", 14, 700);
}

function drawObject(ctx, o, s) {
    if (!inView(s, o.x, o.y, o.w, o.h)) return;
    const accent = o.accent || "#818cf8";
    switch (o.kind) {
        case "terminal": drawTerminal(ctx, o, s, accent); break;
        case "building": drawBuilding(ctx, o, s, accent); break;
        case "checkpoint": drawCheckpoint(ctx, o, s, accent); break;
        case "console": drawConsole(ctx, o, s, accent); break;
        case "frame": drawFrame(ctx, o, s, accent); break;
        case "rack": drawRack(ctx, o, s); break;
        case "portal": drawPortal(ctx, o, s); break;
        case "sign": drawSign(ctx, o, s); break;
        case "npc": drawNpc(ctx, o, s); break;
        default: break;
    }

    if (o === s.nearby || o === s.hover) {
        const pulse = s.reduceMotion ? 0.6 : 0.45 + 0.35 * Math.sin(s.time * 4);
        ctx.strokeStyle = hexA(o.accent || "#818cf8", pulse);
        ctx.lineWidth = 3;
        roundRect(ctx, o.x - 7, o.y - 7, o.w + 14, o.h + 14, 14);
        ctx.stroke();

        if (o === s.nearby) {
            const t = `[E] ${o.action}`;
            ctx.font = mono(700, 15);
            const tw = ctx.measureText(t).width + 22;
            const cx = o.x + o.w / 2;
            const ty = o.y - 44;
            roundRect(ctx, cx - tw / 2, ty, tw, 28, 8);
            ctx.fillStyle = "rgba(2,6,23,0.92)";
            ctx.fill();
            ctx.strokeStyle = hexA(o.accent || "#818cf8", 0.7);
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.fillStyle = "#e2e8f0";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(t, cx, ty + 15);
        }
    }
}

function drawPlayer(ctx, s) {
    const p = s.player;
    const moving = p.moving;
    const phase = p.walkPhase;
    const bob = s.reduceMotion || !moving ? 0 : Math.sin(phase * 2) * 2;

    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 16, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // ground glow
    ctx.fillStyle = "rgba(129,140,248,0.18)";
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 14, 22, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // legs
    const swing = moving && !s.reduceMotion ? Math.sin(phase * 8) * 5 : 0;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(p.x - 8, p.y + 4, 6, 12 + swing * 0.5);
    ctx.fillRect(p.x + 2, p.y + 4, 6, 12 - swing * 0.5);

    // body
    roundRect(ctx, p.x - 11, p.y - 8 + bob, 22, 20, 7);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.strokeStyle = "#818cf8";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(p.x - 11, p.y + 2 + bob, 22, 3);

    // head
    ctx.beginPath();
    ctx.arc(p.x, p.y - 18 + bob, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#e2e8f0";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // visor (menunjukkan arah hadap)
    const dx = p.dir.x * 4;
    const dy = p.dir.y * 3;
    ctx.fillStyle = "#6366f1";
    ctx.beginPath();
    ctx.arc(p.x + dx, p.y - 19 + bob + dy, 3.6, 0, Math.PI * 2);
    ctx.fill();
}

function drawDecor(ctx, s) {
    for (const d of s.world.decor) drawObject(ctx, d, s);
}

// --------------------------------------------------------------- main draw

export function drawScene(ctx, s) {
    ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, s.width, s.height);

    ctx.save();
    ctx.scale(s.zoom, s.zoom);
    ctx.translate(-s.cam.x + s.shake.x, -s.cam.y + s.shake.y);

    drawFloor(ctx, s);
    drawAreas(ctx, s);
    drawDecor(ctx, s);
    drawWalls(ctx, s);

    for (const o of s.world.objects) drawObject(ctx, o, s);

    drawPlayer(ctx, s);
    ctx.restore();

    // vignette
    const g = ctx.createRadialGradient(
        s.width / 2, s.height / 2, Math.min(s.width, s.height) * 0.35,
        s.width / 2, s.height / 2, Math.max(s.width, s.height) * 0.75
    );
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s.width, s.height);
}
