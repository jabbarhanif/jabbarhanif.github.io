// ============================================================================
// WORLD — layout dunia, objek interaktif, NPC, dinding.
// Semua isi dunia dibangun dari data portfolio (single source of truth).
// ============================================================================
import {
    skills,
    projects,
    experience,
    education,
    achievements,
    contacts,
    profile,
} from "../../data/portfolio";

export const WORLD = { w: 3400, h: 2300 };
export const PLAYER_R = 16;
const WALL_T = 16;

/** Area dunia. `doors` = celah dinding (sisi, offset dari tengah, lebar). */
export const AREAS = [
    {
        id: "home",
        label: "SPAWN / HOME",
        sub: "HANIF'S DIGITAL WORLD",
        x: 1200, y: 760, w: 900, h: 640,
        color: "#101a33", accent: "#818cf8",
        travel: { x: 1650, y: 1300 },
        doors: [
            { side: "n", at: 50, size: 170 },
            { side: "s", at: 0, size: 170 },
            { side: "w", at: 70, size: 170 },
            { side: "e", at: -70, size: 170 },
        ],
        quest: null,
    },
    {
        id: "skills",
        label: "SKILL LAB",
        sub: "TECHNOLOGY TERMINALS",
        x: 120, y: 560, w: 980, h: 900,
        color: "#0c1f2b", accent: "#22d3ee",
        travel: { x: 610, y: 640 },
        doors: [
            { side: "e", at: -70, size: 170 },
            { side: "s", at: 70, size: 170 },
        ],
        quest: "skills",
    },
    {
        id: "projects",
        label: "PROJECT CITY",
        sub: "17 BUILDS DEPLOYED",
        x: 2360, y: 260, w: 940, h: 1300,
        color: "#141a35", accent: "#60a5fa",
        travel: { x: 2480, y: 1050 },
        doors: [
            { side: "w", at: 170, size: 170 },
            { side: "s", at: -140, size: 170 },
        ],
        quest: "projects",
    },
    {
        id: "experience",
        label: "EXPERIENCE ROAD",
        sub: "TIMELINE CHECKPOINTS",
        x: 1060, y: 1640, w: 1240, h: 360,
        color: "#101d1a", accent: "#34d399",
        travel: { x: 1350, y: 1840 },
        doors: [
            { side: "n", at: 0, size: 170 },
            { side: "w", at: 0, size: 170 },
            { side: "e", at: 90, size: 170 },
        ],
        quest: "experience",
    },
    {
        id: "education",
        label: "EDUCATION ZONE",
        sub: "KNOWLEDGE CENTER",
        x: 120, y: 1560, w: 840, h: 520,
        color: "#1b1630", accent: "#a78bfa",
        travel: { x: 540, y: 1960 },
        doors: [
            { side: "n", at: 70, size: 170 },
            { side: "e", at: 0, size: 170 },
        ],
        quest: "education",
    },
    {
        id: "achievements",
        label: "ACHIEVEMENT ROOM",
        sub: "DIGITAL GALLERY",
        x: 1300, y: 80, w: 820, h: 580,
        color: "#0e1e3a", accent: "#38bdf8",
        travel: { x: 1450, y: 170 },
        doors: [{ side: "s", at: 50, size: 170 }],
        quest: "achievements",
    },
    {
        id: "contact",
        label: "CONTACT STATION",
        sub: "COMMUNICATION CENTER",
        x: 2620, y: 1760, w: 700, h: 440,
        color: "#0d1b2e", accent: "#22d3ee",
        travel: { x: 2820, y: 1900 },
        doors: [
            { side: "n", at: -140, size: 170 },
            { side: "w", at: -30, size: 170 },
        ],
        quest: "contact",
    },
];

export const SPAWN = { x: 1650, y: 1300 };

const NPCS = [
    {
        id: "npc-dev",
        kind: "npc",
        name: "Developer Bot",
        x: 1710, y: 1140, w: 56, h: 74,
        area: "home",
        action: "TALK",
        lines: [
            "Welcome to Hanif's Digital World.",
            "Everything you see here represents part of Hanif's experience.",
            "Open the [ABOUT HANIF] terminal to read who Hanif is.",
        ],
        options: [
            { label: "Buka About", type: "about" },
            { label: "Ke Skill Lab", type: "travel", to: "skills" },
        ],
    },
    {
        id: "npc-guide",
        kind: "npc",
        name: "Guide Bot",
        x: 2170, y: 1150, w: 56, h: 74,
        area: "home",
        action: "TALK",
        lines: [
            "Want to see what Hanif has built? Visit Project City.",
            "Rumor: terminal lama tersembunyi di sudut barat laut dunia ini.",
            "Semua informasi juga tersedia di mode portfolio biasa.",
        ],
        options: [
            { label: "Ke Project City", type: "travel", to: "projects" },
            { label: "Ke Contact", type: "travel", to: "contact" },
        ],
    },
];

function obj(o) {
    return { solid: true, action: "VIEW", ...o };
}

/** Bangun seluruh objek interaktif dari data portfolio. */
function buildObjects() {
    const list = [];

    // ---- HOME -------------------------------------------------------------
    list.push(
        obj({
            id: "welcome",
            kind: "sign",
            label: profile.name,
            x: 1330, y: 820, w: 640, h: 116,
            area: "home",
            action: "READ",
            payload: {
                type: "sign",
                title: profile.name,
                subtitle: profile.title,
                lines: [
                    profile.tagline,
                    "Dunia ini adalah cara alternatif untuk menjelajahi portfolio — isi datanya sama persis dengan mode normal.",
                ],
            },
        }),
        obj({
            id: "about",
            kind: "terminal",
            label: "ABOUT HANIF",
            x: 1400, y: 1150, w: 150, h: 112,
            area: "home",
            action: "ABOUT HANIF",
            quest: "about",
            payload: { type: "about" },
        }),
        obj({
            id: "dev-terminal",
            kind: "terminal",
            label: "DEV TERMINAL",
            x: 1880, y: 1150, w: 150, h: 112,
            area: "home",
            action: "OPEN TERMINAL",
            quest: "terminal",
            accent: "#4ade80",
            payload: { type: "terminal" },
        })
    );

    // ---- SKILL LAB --------------------------------------------------------
    const skillCols = 4;
    skills.forEach((s, i) => {
        const col = i % skillCols;
        const row = Math.floor(i / skillCols);
        list.push(
            obj({
                id: `skill-${i}`,
                kind: "terminal",
                label: s.name,
                x: 250 + col * 200,
                y: 730 + row * 140,
                w: 150, h: 104,
                area: "skills",
                action: "VIEW SKILL",
                quest: "skills",
                accent: "#22d3ee",
                payload: { type: "skill", skill: s },
            })
        );
    });

    // ---- PROJECT CITY -----------------------------------------------------
    const pCols = 4;
    projects.forEach((p, i) => {
        const col = i % pCols;
        const row = Math.floor(i / pCols);
        list.push(
            obj({
                id: `project-${i}`,
                kind: "building",
                label: p.title,
                x: 2440 + col * 215,
                y: 340 + row * 250,
                w: 170, h: 180,
                area: "projects",
                action: "VIEW PROJECT",
                quest: "projects",
                payload: { type: "project", project: p, index: i },
            })
        );
    });

    // ---- EXPERIENCE ROAD --------------------------------------------------
    const expXs = [1430, 1900];
    experience.forEach((e, i) => {
        list.push(
            obj({
                id: `exp-${i}`,
                kind: "checkpoint",
                label: e.year || e.period,
                x: expXs[i] ?? 1430 + i * 470,
                y: 1700, w: 190, h: 190,
                area: "experience",
                action: "VIEW EXPERIENCE",
                quest: "experience",
                accent: "#34d399",
                payload: { type: "experience", experience: e },
            })
        );
    });

    // ---- EDUCATION ZONE ---------------------------------------------------
    education.forEach((e, i) => {
        list.push(
            obj({
                id: `edu-${i}`,
                kind: "console",
                label: e.title,
                x: 230 + i * 240,
                y: 1760, w: 190, h: 160,
                area: "education",
                action: "VIEW EDUCATION",
                quest: "education",
                accent: "#a78bfa",
                payload: { type: "education", education: e },
            })
        );
    });

    // ---- ACHIEVEMENT ROOM -------------------------------------------------
    achievements.forEach((a, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        list.push(
            obj({
                id: `ach-${i}`,
                kind: "frame",
                label: a.title,
                x: 1370 + col * 190,
                y: 250 + row * 200,
                w: 160, h: 150,
                area: "achievements",
                action: "VIEW ACHIEVEMENT",
                quest: "achievements",
                accent: "#38bdf8",
                payload: { type: "achievement", achievement: a },
            })
        );
    });

    // ---- CONTACT STATION --------------------------------------------------
    contacts.forEach((c, i) => {
        list.push(
            obj({
                id: `contact-${c.id}`,
                kind: "terminal",
                label: c.label,
                x: 2680 + i * 165,
                y: 1960, w: 140, h: 110,
                area: "contact",
                action: "CONTACT",
                quest: "contact",
                accent: "#22d3ee",
                payload: { type: "contact", contact: c },
            })
        );
    });

    // ---- EASTER EGG: terminal tersembunyi ---------------------------------
    list.push(
        obj({
            id: "hidden-terminal",
            kind: "terminal",
            label: "???",
            x: 300, y: 300, w: 150, h: 112,
            area: null,
            action: "OPEN",
            accent: "#facc15",
            hidden: true,
            payload: { type: "easter" },
        })
    );

    return list.concat(NPCS);
}

/** Dinding tiap area, dengan celah untuk pintu. */
function buildWalls(areas) {
    const walls = [];
    for (const a of areas) {
        const sides = {
            n: { x: a.x, y: a.y - WALL_T, w: a.w, h: WALL_T },
            s: { x: a.x, y: a.y + a.h, w: a.w, h: WALL_T },
            w: { x: a.x - WALL_T, y: a.y, w: WALL_T, h: a.h },
            e: { x: a.x + a.w, y: a.y, w: WALL_T, h: a.h },
        };
        const doors = a.doors || [];
        for (const key of Object.keys(sides)) {
            const base = sides[key];
            const horizontal = key === "n" || key === "s";
            const gaps = doors
                .filter((d) => d.side === key)
                .map((d) => {
                    const center = horizontal
                        ? a.x + a.w / 2 + d.at
                        : a.y + a.h / 2 + d.at;
                    return { from: center - d.size / 2, to: center + d.size / 2 };
                })
                .sort((p, q) => p.from - q.from);

            if (horizontal) {
                let cursor = base.x;
                for (const g of gaps) {
                    const from = Math.max(cursor, g.from);
                    const to = Math.min(base.x + base.w, g.to);
                    if (from > cursor) walls.push({ x: cursor, y: base.y, w: from - cursor, h: base.h });
                    cursor = Math.max(cursor, to);
                }
                if (cursor < base.x + base.w)
                    walls.push({ x: cursor, y: base.y, w: base.x + base.w - cursor, h: base.h });
            } else {
                let cursor = base.y;
                for (const g of gaps) {
                    const from = Math.max(cursor, g.from);
                    const to = Math.min(base.y + base.h, g.to);
                    if (from > cursor) walls.push({ x: base.x, y: cursor, w: base.w, h: from - cursor });
                    cursor = Math.max(cursor, to);
                }
                if (cursor < base.y + base.h)
                    walls.push({ x: base.x, y: cursor, w: base.w, h: base.y + base.h - cursor });
            }
        }
    }
    return walls;
}

const SOLID_DECOR = [
    { id: "rack-1", kind: "rack", x: 2400, y: 1620, w: 90, h: 150, label: "SERVER RACK", solid: true },
    { id: "rack-2", kind: "rack", x: 2510, y: 1620, w: 90, h: 150, label: "SERVER RACK", solid: true },
    { id: "rack-3", kind: "rack", x: 2170, y: 700, w: 90, h: 150, label: "SERVER RACK", solid: true },
    { id: "portal-1", kind: "portal", x: 640, y: 280, w: 130, h: 150, label: "ZONE PORTAL", solid: true },
];

function worldBorder() {
    return [
        { x: -WALL_T, y: -WALL_T, w: WORLD.w + WALL_T * 2, h: WALL_T },
        { x: -WALL_T, y: WORLD.h, w: WORLD.w + WALL_T * 2, h: WALL_T },
        { x: -WALL_T, y: 0, w: WALL_T, h: WORLD.h },
        { x: WORLD.w, y: 0, w: WALL_T, h: WORLD.h },
    ];
}

export function buildWorld() {
    const objects = buildObjects();
    const walls = [...buildWalls(AREAS), ...worldBorder()];
    const solids = [
        ...walls,
        ...objects.filter((o) => o.solid && o.kind !== "npc").map((o) => ({ x: o.x, y: o.y, w: o.w, h: o.h })),
    ];
    return { x: 0, y: 0, w: WORLD.w, h: WORLD.h, areas: AREAS, objects, walls, solids, decor: SOLID_DECOR };
}

export function areaAt(x, y) {
    for (const a of AREAS) {
        if (x >= a.x && x <= a.x + a.w && y >= a.y && y <= a.y + a.h) return a.id;
    }
    return null;
}

export const QUEST_OBJECTIVES = [
    { id: "about", label: "Discover About Me" },
    { id: "skills", label: "Visit Skill Lab" },
    { id: "projects", label: "Explore Projects" },
    { id: "experience", label: "View Experience" },
    { id: "education", label: "Visit Education" },
    { id: "achievements", label: "Find Achievements" },
    { id: "contact", label: "Reach Contact Station" },
    { id: "terminal", label: "Open Developer Terminal" },
];
