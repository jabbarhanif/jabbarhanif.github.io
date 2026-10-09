// ============================================================================
// SINGLE SOURCE OF TRUTH — portfolio Hanif Jabbar Ilmi Sumitra
// Normal Mode DAN Game Mode membaca file ini. Ubah di sini saja.
// ============================================================================

export const profile = {
    brand: "HANIF.DEV",
    initials: "jbr",
    name: "Hanif Jabbar Ilmi Sumitra",
    title: "Creative Software Developer",
    tagline: "Explore my work, experience and ideas.",
    seoDescription:
        "Creative Software Developer specializing in Web, Mobile, Game, and Interactive 3D experiences.",
    location: "Surabaya, Indonesia",
    since: 2021,
    email: "jabb.jbr@gmail.com",
    phone: "+62 812-3246-1759",
};

// Teks **bold** akan dirender sebagai <strong> (Normal) dan panel info (Game).
export const about = {
    heading: "Profil",
    paragraphs: [
        "Berfokus pada **Game & Web interaktif** dengan pengalaman sejak 2021. Terampil dengan **C#**, **Unity3D**, **ReactJS**, **Flutter**, **Laravel**, dan **teknologi modern lainnya**. Cepat membuat prototipe, suka bereksperimen dengan UI & animasi realtime, serta sering memimpin tim dalam project interaktif — termasuk pembuatan game event untuk klien besar seperti Danone. Orientasi pada inovasi, kecepatan, dan efisiensi, serta berkomitmen menghadirkan pengalaman pengguna yang ramah dan responsif.",
    ],
    cta: [
        { label: "Lihat Karya", href: "#projects" },
        { label: "Hubungi Kami", href: "#contact" },
    ],
    terminal: [
        "HANIF JABBAR ILMI SUMITRA",
        "Creative Software Developer — sejak 2021.",
        "Fokus: Game & Web interaktif (C#, Unity3D, ReactJS, Flutter, Laravel).",
        "Sering memimpin tim project interaktif, termasuk game event untuk klien besar seperti Danone.",
        "Orientasi: inovasi, kecepatan, efisiensi, dan UI yang responsif.",
    ],
};

// Diurutkan dari data asli portfolio (teknologi pada project + daftar tech About).
export const skills = [
    { name: "C#", group: "Languages", match: [] },
    { name: "JavaScript", group: "Languages", match: ["Jquery"] },
    { name: "PHP", group: "Languages", match: [] },
    { name: "Python", group: "Languages", match: [] },

    { name: "Laravel", group: "Frameworks & Libraries", match: ["Laravel11", "Laravel12"] },
    { name: "React", group: "Frameworks & Libraries", match: ["React"] },
    { name: "CodeIgniter", group: "Frameworks & Libraries", match: ["Ci3", "Ci4"] },
    { name: "jQuery", group: "Frameworks & Libraries", match: ["Jquery"] },
    { name: "Tailwind CSS", group: "Frameworks & Libraries", match: ["Tailwind"] },
    { name: "Three.js", group: "Frameworks & Libraries", match: ["Threejs"] },

    { name: "Flutter", group: "Mobile & Game", match: ["Flutter"] },
    { name: "Unity3D", group: "Mobile & Game", match: ["Unity3D"] },
    { name: "Blendy Dome VJ", group: "Mobile & Game", match: ["Blendy Dome VJ"] },

    { name: "MySQL", group: "Data & Backend", match: ["MySQL"] },
    { name: "Swagger", group: "Data & Backend", match: ["Swagger"] },

    { name: "Git", group: "Tools & Platforms", match: ["GithubPages"] },
    { name: "GitHub Pages", group: "Tools & Platforms", match: ["GithubPages"] },
    { name: "Linux (Ubuntu VPS)", group: "Tools & Platforms", match: ["VPS Ubuntu"] },
    { name: "WordPress", group: "Tools & Platforms", match: ["Wordpress"] },
    { name: "Arduino", group: "Tools & Platforms", match: [] },
];

export const projects = [
    {
        title: "Web Portfolio",
        bio: "Web untuk meningkatkan kredibilitas & branding personal.",
        tgl: "💻",
        desc: "Perkenalan singkat tentang diri dan bidang keahlian, ringkasan pengalaman kerja atau proyek yang pernah dikerjakan, galeri hasil karya website, aplikasi, atau desain, serta penjelasan singkat mengenai peran dan teknologi yang digunakan. Selain itu juga menampilkan keterampilan utama yang saya kuasai, informasi kontak yang mudah diakses, serta tautan ke media sosial profesional atau repositori kode. Semua bagian ini disusun untuk menunjukkan kemampuan secara nyata sekaligus memperkuat personal branding.",
        tech: ["React", "Threejs", "Tailwind", "GithubPages"],
        href: "https://jabbarhanif.github.io/",
        preview: { type: "website", src: "https://jabbarhanif.github.io/" },
    },
    {
        title: "STIKUS PHOTOBOOTH SKETCHBOOK",
        bio: "Event vaksin jakarta Neo Soho Mall.",
        tgl: "may 2022",
        desc: "Permainan ini seperti permainan Osmo monster di iPad. Namun, yang membedakan adalah Osmo Monster berbasis 3D namun Sketchbook Photobooth Stickus berbasis 2D.",
        tech: ["Unity3D", "C#", "Ci3", "MySQL"],
        href: "",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
    {
        title: "AL-QUR'AN SCIENCE GAME",
        bio: "SMPN 22 Surabaya.",
        tgl: "Mar - May 2023",
        desc: "Fitur dari aplikasi ini adalah pengenalan Al Qur'an dan sains yang memiliki banyak kesamaan. Dan di mana guru dan siswa dapat berinteraksi dalam permainan untuk menambah keseruan dalam belajar dan mengajar.",
        tech: ["Unity3D", "C#", "Ci3", "MySQL"],
        href: "",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
    {
        title: "PLANETARIUM MUSEUM AL LOKA JALA",
        bio: "Maintenance - Game Tata Surya Dom Museum Loka Jala",
        tgl: "Aug 2024",
        desc: "Game edukasi Planet dan bintang-bintang di langit untuk pengunjung museum yang diadakan oleh Angkatan Laut. Edukasi cara membaca arah angin melalui bintang-bintang.",
        tech: ["Unity3D", "C#", "Blendy Dome VJ"],
        href: "https://www.youtube.com/watch?v=ZvV76o1iJi8",
        preview: { type: "youtube", src: "https://www.youtube.com/watch?v=ZvV76o1iJi8" },
    },
    {
        title: "WEB ADMIN AND SERVER PT",
        bio: "Maintenance - System perusahaan pintu",
        tgl: "Feb - Okt 2024",
        desc: "Fitur dari aplikasi ini adalah administrasi, finance, sales, absensi gps, HRD, inventori, logistic, Accounting, report.",
        tech: ["Ci3", "Jquery", "VPS Ubuntu", "Wordpress", "MySQL"],
        href: "https://anghauz.com/",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
    {
        title: "COMPANY PROFILE",
        bio: "PT Sumber Tirta Hakiki Indonesia",
        tgl: "Okt 2024",
        desc: "Web resmi perusahaan cabang Sumber Tirta Hakiki di indonesia. Website ini berperan untuk memperkenalkan identitas, produk atau layanan, serta kredibilitas perusahaan kepada publik. Selain sebagai sarana promosi, juga menjadi media informasi bagi calon klien, resep masakan dan menampilkan kontak resmi.",
        tech: ["React", "Laravel11", "Tailwind", "MySQL"],
        href: "https://sthindonesia.com/",
        preview: { type: "website", src: "https://resep.sthindonesia.com/" },
    },
    {
        title: "COMPANY PROFILE",
        bio: "PT Mahad Berkah Semesta",
        tgl: "Jul - Aug 2025",
        desc: "Web resmi perusahaan. Website ini berperan untuk memperkenalkan identitas, visi misi, produk atau layanan, serta kredibilitas perusahaan kepada publik. Selain sebagai sarana promosi, media informasi bagi calon klien, investor, maupun mitra bisnis untuk mengetahui lebih jauh tentang reputasi dan keunggulan perusahaan, menampilkan kontak resmi dan dapat menjadi pintu masuk untuk peluang kerja sama.",
        tech: ["React", "Laravel12", "Tailwind", "MySQL"],
        href: "https://mahadberkahsemesta.com/",
        preview: { type: "website", src: "https://mahadberkahsemesta.com/" },
    },
    {
        title: "WEB E-COMMERCE AND SYSTEM INTERAKTIF",
        bio: "Ifybo Fashion Interaktif – Web E-Commerce & QR System",
        tgl: "Des 2024",
        desc: "Sebuah platform e-commerce modern yang menggabungkan fashion dengan teknologi interaktif melalui QR code dinamis. Website ini dirancang responsif, user-friendly, dan dilengkapi sistem autentikasi produk untuk menciptakan pengalaman berbelanja yang unik, aman, dan personal.",
        tech: ["React", "Laravel12", "Tailwind", "MySQL"],
        href: "https://ifybo.com/",
        preview: { type: "website", src: "https://ifybo.com/" },
    },
    {
        title: "COMPANY PROFILE",
        bio: "PT Logika Boolean Kreatif",
        tgl: "Aug 2025",
        desc: "Web resmi perusahaan. Website ini berperan untuk memperkenalkan identitas, produk atau layanan, serta kredibilitas perusahaan kepada publik. Selain sebagai sarana promosi, media informasi bagi calon klien, investor, maupun mitra bisnis untuk mengetahui lebih jauh tentang reputasi dan keunggulan perusahaan, menampilkan kontak resmi dan dapat menjadi pintu masuk untuk peluang kerja sama.",
        tech: ["React", "Laravel12", "Tailwind", "Threejs", "MySQL"],
        href: "https://logicboolean.com/",
        preview: { type: "website", src: "https://logicboolean.com/" },
    },
    {
        title: "COMMUNITY PROFILE",
        bio: "Gicbo Community",
        tgl: "Des 2024",
        desc: "GICBO adalah komunitas cerdas yang menyediakan layanan bimbel, kursus musik, pelatihan IT, pengembangan agama, hingga solusi digital dan jasa pengiriman barang. Website ini dibangun untuk memperkenalkan identitas komunitas, mempromosikan layanan yang ditawarkan, serta menjadi pusat informasi dan pintu masuk bagi masyarakat, klien, maupun mitra bisnis. GICBO hadir sebagai ekosistem lengkap yang mendukung pengembangan diri dan peluang usaha dalam satu platform.",
        tech: ["React", "Laravel12", "Tailwind", "MySQL"],
        href: "https://gicbo.com/",
        preview: { type: "website", src: "https://gicbo.com/" },
    },
    {
        title: "WEB ADMIN, SALES & INVENTORY",
        bio: "CV Mitra Jaya Abadi",
        tgl: "Nov 2021 Feb 2022",
        desc: "Aplikasi ini berfokus pada monitoring penjualan, dimana bagian sales/marketing dapat melakukan pemesanan pembelian dari jarak jauh tanpa perlu khawatir stok di gudang sedang kosong atau tidak.",
        tech: ["Ci3", "Jquery", "MySQL"],
        href: "",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
    {
        title: "LEADERSHIP PSYCHOLOGY GAME",
        bio: "Thesis Project or Final College Assignment",
        tgl: "Jun - Nov 2022",
        desc: "Keunggulan aplikasi ini adalah dapat mengidentifikasi gaya kepemimpinan otoriter dan demokratis, mengembangkan sumber daya manusia desa, dan mengembangkan sumber daya alam desa.",
        tech: ["Unity3D", "C#", "Ci4", "MySQL"],
        href: "",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
    {
        title: "J&T EXPRESS DELIVERY GAME",
        bio: "Anonymous Order Project (J&T)",
        tgl: "Des 2023 - Jun 2024",
        desc: "Fitur permainan adalah alur cerita permainan pengiriman berdasarkan cara kerja J&T Express.",
        tech: ["Unity3D", "C#", "Ci4", "MySQL"],
        href: "https://jbrboolean.itch.io/kurir",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
    {
        title: "DUMMY KOLEKSI FRONT END",
        bio: "Front end Authentikasi Flutter.",
        tgl: "💻",
        desc: "Project dummy front end menggunakan flutter dengan fitur authentikasi. Login (- Email: jabb.boolean@gmail.com - Password: password - Role: superadmin - Email: dev.logicboolean@gmail.com - Password: password - Role: staff_outlet).",
        tech: ["Flutter", "Dummy"],
        href: "https://flutterkopio.gicbo.com/",
        preview: { type: "website", src: "https://flutterkopio.gicbo.com/" },
    },
    {
        title: "DUMMY KOLEKSI API",
        bio: "Back end API Swagger.",
        tgl: "💻",
        desc: "Project dummy back end menggunakan Laravel 11 dan Swagger. Login (- Email: jabb.boolean@gmail.com - Password: password - Role: superadmin - Email: dev.logicboolean@gmail.com - Password: password - Role: staff_outlet).",
        tech: ["Laravel12", "Swagger", "Dummy"],
        href: "https://apikopio.gicbo.com/",
        preview: { type: "website", src: "https://apikopio.gicbo.com/" },
    },
    {
        title: "PIRATE FIGHTING GAME",
        bio: "Anonymous Order Project",
        tgl: "Des 2023 - Jun 2024",
        desc: "Game ini menampilkan pertarungan bajak laut melawan zombi untuk mendapatkan harta karun tersembunyi.",
        tech: ["Unity3D", "C#", "Ci4", "MySQL"],
        href: "",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
    {
        title: "WII-MOTE CONSOLE FIGHTING GAME",
        bio: "Internship Project",
        tgl: "Feb - Mar 2021",
        desc: "Fitur aplikasinya adalah pertarungan dengan menggunakan pengendali perangkat wii-mote dimana arah pukulan karakter permainan berdasarkan gerakan pemain yang menggunakan perangkat wii-mote.",
        tech: ["Unity3D", "C#", "Ci3", "MySQL"],
        href: "",
        preview: { type: "image", src: "/img/projects/preview.png" },
    },
];

export const experience = [
    {
        role: "Azaga Creative Technology | Jl. Tambaksari II no. 4, Surabaya",
        company: "Software House",
        period: "May 2021 - Now",
        year: "2021",
        description: [
            "Creative Innovation: Mengidentifikasi, meneliti, dan mengembangkan teknologi baru, teknologi yang masih dalam tahap prototipe, serta teknologi yang sudah ada.",
            "Fullstack Development and Website Maintenance: Bertanggung jawab untuk mengembangkan aplikasi permainan acara berbasis full-stack untuk Danone, serta sistem administrasi dan inventaris, yang mencakup desain front-end hingga implementasi back-end.",
            "Technical Support and Code Development: Memberikan dukungan teknis dan berkontribusi pada pengembangan kode di berbagai proyek, memastikan integrasi yang efektif dan solusi optimal yang disesuaikan dengan kebutuhan pengguna.",
        ],
    },
    {
        role: "Matahari Dept. Store Surabaya | Tunjungan Mall, Royal Mall, Cito Mall",
        company: "Retail",
        period: "Okt 2012 - Des 2020",
        year: "2012",
        description: [
            "SALES (2012 - 2020) – Menjual produk sepatu merk Fladeo.",
        ],
    },
];

// Sumber: metadata website (S.Kom, UNTAG Surabaya) + project berlabel
// "Internship Project" dan "Thesis Project or Final College Assignment".
export const education = [
    {
        id: "internship",
        period: "Feb - Mar 2021",
        institution: "Internship — Industry Practice",
        title: "Wii-mote Console Fighting Game",
        desc: "Proyek internship: membangun game pertarungan yang dikendalikan gerakan perangkat wii-mote. Tercatat pada daftar project portfolio.",
    },
    {
        id: "thesis",
        period: "Jun - Nov 2022",
        institution: "Thesis / Final College Assignment",
        title: "Leadership Psychology Game",
        desc: "Tugas akhir kuliah: game identifikasi gaya kepemimpinan otoriter & demokratis, serta pengembangan SDM dan sumber daya alam desa.",
    },
    {
        id: "degree",
        period: "S.Kom",
        institution: "Universitas 17 Agustus 1945 Surabaya (UNTAG)",
        title: "S.Kom — Sarjana Komputer",
        desc: "Hanif Jabbar Ilmi Sumitra, S.Kom — Universitas 17 Agustus 1945 Surabaya (tercantum pada metadata resmi website ini).",
    },
];

// Galeri pencapaian berbasis fakta portfolio: klien, produk live, dan publikasi.
export const achievements = [
    {
        id: "danone",
        kind: "Client",
        title: "Danone",
        period: "Event Game",
        desc: "Membuat aplikasi permainan acara (event game) berbasis full-stack untuk klien besar Danone — disebutkan pada bagian Profil & Experience.",
    },
    {
        id: "jnt",
        kind: "Client",
        title: "J&T Express Delivery Game",
        period: "Des 2023 - Jun 2024",
        desc: "Game alur cerita pengiriman berdasarkan cara kerja J&T Express, dipublikasikan di itch.io.",
        href: "https://jbrboolean.itch.io/kurir",
    },
    {
        id: "lokajala",
        kind: "Client",
        title: "Museum AL Loka Jala",
        period: "Aug 2024",
        desc: "Game Tata Surya untuk dom museum yang diadakan oleh Angkatan Laut, dipublikasikan sebagai video demo.",
        href: "https://www.youtube.com/watch?v=ZvV76o1iJi8",
    },
    {
        id: "stikus",
        kind: "Event",
        title: "STIKUS Photobooth",
        period: "May 2022",
        desc: "Sketchbook Photobooth berbasis 2D untuk event vaksin di Neo Soho Mall Jakarta.",
    },
    {
        id: "smpn22",
        kind: "Education",
        title: "SMPN 22 Surabaya",
        period: "Mar - May 2023",
        desc: "Al-Qur'an Science Game untuk interaksi guru dan siswa dalam belajar dan mengajar.",
    },
    {
        id: "live-sites",
        kind: "Product",
        title: "6 Produk Live",
        period: "2024 - 2025",
        desc: "ifybo.com, logicboolean.com, gicbo.com, sthindonesia.com, mahadberkahsemesta.com, anghauz.com — berjalan di production.",
    },
    {
        id: "itch",
        kind: "Publish",
        title: "Publikasi di itch.io",
        period: "jbrboolean.itch.io",
        desc: "Karya game dipublikasikan ke publik melalui platform itch.io.",
        href: "https://jbrboolean.itch.io/kurir",
    },
    {
        id: "portfolio",
        kind: "Product",
        title: "jabbarhanif.github.io",
        period: "Live",
        desc: "Portfolio interaktif ini sendiri — React, Three.js, Tailwind CSS, hosting GitHub Pages.",
        href: "https://jabbarhanif.github.io/",
    },
];

export const contacts = [
    { id: "whatsapp", label: "WhatsApp", value: "+62 812-3246-1759", href: "https://wa.me/6281232461759" },
    { id: "email", label: "Email", value: "jabb.jbr@gmail.com", href: "mailto:jabb.jbr@gmail.com" },
    { id: "github", label: "GitHub", value: "@jabbarhanif", href: "https://github.com/jabbarhanif" },
];

export const socials = [
    { id: "github", label: "GitHub", href: "https://github.com/jabbarhanif" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/jabbar-08aab3261" },
    { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/6281232461759" },
];

export const nav = [
    { label: "Profil", href: "#profil" },
    { label: "Contact", href: "#contact" },
    { label: "Project", href: "#projects" },
    { label: "Experience", href: "#experience" },
];

export const portfolioData = {
    profile,
    about,
    skills,
    projects,
    experience,
    education,
    achievements,
    contacts,
    socials,
    nav,
};

// ---------------------------------------------------------------- utilities

/** "**bold** text" -> [{t, b}] agar bisa dirender di React maupun canvas. */
export function rich(text) {
    return String(text)
        .split(/\*\*(.+?)\*\*/g)
        .map((chunk, i) => ({ t: chunk, b: i % 2 === 1 }))
        .filter((p) => p.t.length > 0);
}

const norm = (s) => String(s).toLowerCase().replace(/\s+/g, "");

/** Project yang menggunakan skill tertentu (berbasis data asli `tech`). */
export function projectsUsing(skill) {
    const tokens = [skill.name, ...(skill.match || [])].map(norm);
    return projects.filter((p) => p.tech.some((t) => tokens.includes(norm(t))));
}

/** Embed URL YouTube untuk preview. */
export function toEmbedUrl(url) {
    try {
        const u = new URL(url);
        if (u.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
        if (u.searchParams.get("v")) return `https://www.youtube.com/embed/${u.searchParams.get("v")}`;
        if (u.pathname.startsWith("/shorts/")) return `https://www.youtube.com/embed/${u.pathname.split("/")[2]}`;
        if (u.pathname.startsWith("/embed/")) return url;
        return url;
    } catch {
        return url;
    }
}
