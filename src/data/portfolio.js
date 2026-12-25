// ============================================================================
// SINGLE SOURCE OF TRUTH — portfolio Hanif Jabbar Ilmi Sumitra
// Normal Mode DAN Game Mode membaca file ini. Ubah di sini saja.
// ============================================================================

export const profile = {
  brand: 'HANIF.DEV',
  initials: 'jbr',
  name: 'Hanif Jabbar Ilmi Sumitra',
  title: 'Creative Software Developer',
  tagline: 'Saya membuat game, website, dan pengalaman 3D interaktif.',
  seoDescription:
    'Portofolio Hanif Jabbar Ilmi Sumitra, pengembang game, website, dan pengalaman 3D interaktif di Surabaya.',
  location: 'Surabaya, Indonesia',
  since: 2021,
  email: 'jabb.jbr@gmail.com',
  phone: '+62 817-900-600-8',
};

// Teks **bold** akan dirender sebagai <strong> (Normal) dan panel info (Game).
export const about = {
  heading: 'Profil',
  paragraphs: [
    'Saya mengerjakan game dan web interaktif sejak 2021. Beberapa proyek yang pernah saya tangani mencakup game event untuk Danone, game edukasi, sistem administrasi, dan website perusahaan. Teknologi yang sering saya gunakan antara lain **C#**, **Unity**, **React**, **Flutter**, dan **Laravel**.',
  ],
  cta: [
    { label: 'Lihat Karya', href: '#projects' },
    { label: 'Hubungi Saya', href: '#contact' },
  ],
  terminal: [
    'HANIF JABBAR ILMI SUMITRA',
    'Creative Software Developer — sejak 2021.',
    'Fokus: Game & Web interaktif (C#, Unity3D, ReactJS, Flutter, Laravel).',
    'Sering memimpin tim project interaktif, termasuk game event untuk klien besar seperti Danone.',
    'Orientasi: inovasi, kecepatan, efisiensi, dan UI yang responsif.',
  ],
};

// Diurutkan dari data asli portfolio (teknologi pada project + daftar tech About).
export const skills = [
  { name: 'C#', group: 'Bahasa Pemrograman', match: [] },
  { name: 'JavaScript', group: 'Bahasa Pemrograman', match: ['Jquery'] },
  { name: 'PHP', group: 'Bahasa Pemrograman', match: [] },
  { name: 'Python', group: 'Bahasa Pemrograman', match: [] },

  { name: 'Laravel', group: 'Framework & Library', match: ['Laravel11', 'Laravel12'] },
  { name: 'React', group: 'Framework & Library', match: ['React'] },
  { name: 'CodeIgniter', group: 'Framework & Library', match: ['Ci3', 'Ci4'] },
  { name: 'jQuery', group: 'Framework & Library', match: ['Jquery'] },
  { name: 'Tailwind CSS', group: 'Framework & Library', match: ['Tailwind'] },
  { name: 'Three.js', group: 'Framework & Library', match: ['Threejs'] },

  { name: 'Flutter', group: 'Mobile & Game', match: ['Flutter'] },
  { name: 'Unity3D', group: 'Mobile & Game', match: ['Unity3D'] },
  { name: 'Blendy Dome VJ', group: 'Mobile & Game', match: ['Blendy Dome VJ'] },

  { name: 'MySQL', group: 'Data & Backend', match: ['MySQL'] },
  { name: 'Swagger', group: 'Data & Backend', match: ['Swagger'] },

  { name: 'Git', group: 'Tools & Platform', match: ['GithubPages'] },
  { name: 'GitHub Pages', group: 'Tools & Platform', match: ['GithubPages'] },
  { name: 'Linux (Ubuntu VPS)', group: 'Tools & Platform', match: ['VPS Ubuntu'] },
  { name: 'WordPress', group: 'Tools & Platform', match: ['Wordpress'] },
  { name: 'Arduino', group: 'Tools & Platform', match: [] },
];

export const projects = [
  {
    title: 'Web Portfolio',
    bio: 'Portofolio pribadi berisi proyek, pengalaman kerja, dan keahlian saya.',
    tgl: '💻',
    desc: 'Saya membangun halaman ini dengan React, Three.js, dan Tailwind CSS. Isinya merangkum proyek, pengalaman kerja, pendidikan, keahlian, dan cara menghubungi saya.',
    tech: ['React', 'Threejs', 'Tailwind', 'GithubPages'],
    href: 'https://jabbarhanif.github.io/',
    preview: { type: 'website', src: 'https://jabbarhanif.github.io/' },
  },
  {
    title: 'STIKUS PHOTOBOOTH SKETCHBOOK',
    bio: 'Photo booth untuk acara vaksinasi di Neo Soho Mall, Jakarta.',
    tgl: 'Mei 2022',
    desc: 'Game photo booth 2D bergaya sketchbook untuk acara vaksinasi di Neo Soho Mall, Jakarta. Pengunjung bisa berinteraksi dengan gambar dan membawa pulang hasilnya.',
    tech: ['Unity3D', 'C#', 'Ci3', 'MySQL'],
    href: '',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
  {
    title: "AL-QUR'AN SCIENCE GAME",
    bio: 'SMPN 22 Surabaya.',
    tgl: 'Mar–Mei 2023',
    desc: "Game pembelajaran untuk SMPN 22 Surabaya yang mengajak guru dan siswa mengenal hubungan antara Al-Qur'an dan sains lewat permainan.",
    tech: ['Unity3D', 'C#', 'Ci3', 'MySQL'],
    href: '',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
  {
    title: 'PLANETARIUM MUSEUM AL LOKA JALA',
    bio: 'Pemeliharaan game tata surya untuk Museum AL Loka Jala.',
    tgl: 'Agu 2024',
    desc: 'Game edukasi tentang tata surya dan cara membaca arah angin melalui posisi bintang, untuk pengunjung Museum AL Loka Jala.',
    tech: ['Unity3D', 'C#', 'Blendy Dome VJ'],
    href: 'https://www.youtube.com/watch?v=ZvV76o1iJi8',
    preview: { type: 'youtube', src: 'https://www.youtube.com/watch?v=ZvV76o1iJi8' },
  },
  {
    title: 'WEB ADMIN AND SERVER PT',
    bio: 'Pemeliharaan sistem administrasi perusahaan pintu.',
    tgl: 'Feb - Okt 2024',
    desc: 'Sistem perusahaan untuk administrasi, keuangan, penjualan, absensi GPS, HR, inventaris, logistik, akuntansi, dan laporan.',
    tech: ['Ci3', 'Jquery', 'VPS Ubuntu', 'Wordpress', 'MySQL'],
    href: 'https://anghauz.com/',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
  {
    title: 'COMPANY PROFILE',
    bio: 'PT Sumber Tirta Hakiki Indonesia',
    tgl: 'Okt 2024',
    desc: 'Website perusahaan yang memuat informasi PT Sumber Tirta Hakiki Indonesia, resep, dan kontak resmi.',
    tech: ['React', 'Laravel11', 'Tailwind', 'MySQL'],
    href: 'https://sthindonesia.com/',
    preview: { type: 'website', src: 'https://resep.sthindonesia.com/' },
  },
  {
    title: 'COMPANY PROFILE',
    bio: 'PT Mahad Berkah Semesta',
    tgl: 'Jul–Agu 2025',
    desc: 'Website profil PT Mahad Berkah Semesta yang memuat visi, layanan, dan informasi perusahaan bagi calon klien serta mitra.',
    tech: ['React', 'Laravel12', 'Tailwind', 'MySQL'],
    href: 'https://mahadberkahsemesta.com/',
    preview: { type: 'website', src: 'https://mahadberkahsemesta.com/' },
  },
  {
    title: 'WEB E-COMMERCE AND SYSTEM INTERAKTIF',
    bio: 'Ifybo Fashion Interaktif – Web E-Commerce & QR System',
    tgl: 'Des 2024',
    desc: 'Toko fashion dengan sistem QR untuk memeriksa keaslian produk. Proyek ini menggabungkan katalog belanja dan autentikasi produk.',
    tech: ['React', 'Laravel12', 'Tailwind', 'MySQL'],
    href: 'https://ifybo.com/',
    preview: { type: 'website', src: 'https://ifybo.com/' },
  },
  {
    title: 'COMPANY PROFILE',
    bio: 'PT Logika Boolean Kreatif',
    tgl: 'Agu 2025',
    desc: 'Website profil PT Logika Boolean Kreatif yang saya kembangkan dengan React, Laravel, Three.js, dan MySQL.',
    tech: ['React', 'Laravel12', 'Tailwind', 'Threejs', 'MySQL'],
    href: 'https://logicboolean.com/',
    preview: { type: 'website', src: 'https://logicboolean.com/' },
  },
  {
    title: 'COMMUNITY PROFILE',
    bio: 'Gicbo Community',
    tgl: 'Des 2024',
    desc: 'Website GICBO memuat layanan bimbingan belajar, kursus musik, pelatihan IT, kegiatan keagamaan, layanan digital, dan jasa pengiriman.',
    tech: ['React', 'Laravel12', 'Tailwind', 'MySQL'],
    href: 'https://gicbo.com/',
    preview: { type: 'website', src: 'https://gicbo.com/' },
  },
  {
    title: 'WEB ADMIN, SALES & INVENTORY',
    bio: 'CV Mitra Jaya Abadi',
    tgl: 'Nov 2021 Feb 2022',
    desc: 'Sistem pemantauan stok dan pemesanan jarak jauh untuk tim sales, sehingga ketersediaan barang di gudang bisa dicek sebelum pesanan dibuat.',
    tech: ['Ci3', 'Jquery', 'MySQL'],
    href: '',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
  {
    title: 'LEADERSHIP PSYCHOLOGY GAME',
    bio: 'Tugas akhir kuliah.',
    tgl: 'Jun - Nov 2022',
    desc: 'Game tugas akhir untuk mengidentifikasi gaya kepemimpinan otoriter dan demokratis, sekaligus mengangkat potensi sumber daya manusia dan alam desa.',
    tech: ['Unity3D', 'C#', 'Ci4', 'MySQL'],
    href: '',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
  {
    title: 'J&T EXPRESS DELIVERY GAME',
    bio: 'Game pesanan untuk J&T Express.',
    tgl: 'Des 2023 - Jun 2024',
    desc: 'Game tentang perjalanan kurir J&T Express, dengan alur cerita yang mengambil proses pengiriman sebagai latarnya.',
    tech: ['Unity3D', 'C#', 'Ci4', 'MySQL'],
    href: 'https://jbrboolean.itch.io/kurir',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
  {
    title: 'DUMMY KOLEKSI FRONT END',
    bio: 'Front end Authentikasi Flutter.',
    tgl: '💻',
    desc: 'Demo frontend Flutter untuk alur autentikasi dengan dua peran pengguna: superadmin dan staf outlet.',
    tech: ['Flutter', 'Dummy'],
    href: 'https://flutterkopio.gicbo.com/',
    preview: { type: 'website', src: 'https://flutterkopio.gicbo.com/' },
  },
  {
    title: 'DUMMY KOLEKSI API',
    bio: 'Back end API Swagger.',
    tgl: '💻',
    desc: 'Demo API Laravel dengan dokumentasi Swagger dan contoh alur autentikasi untuk peran superadmin serta staf outlet.',
    tech: ['Laravel12', 'Swagger', 'Dummy'],
    href: 'https://apikopio.gicbo.com/',
    preview: { type: 'website', src: 'https://apikopio.gicbo.com/' },
  },
  {
    title: 'PIRATE FIGHTING GAME',
    bio: 'Proyek game pesanan klien.',
    tgl: 'Des 2023 - Jun 2024',
    desc: 'Game pertarungan bajak laut melawan zombi dalam perjalanan mencari harta karun.',
    tech: ['Unity3D', 'C#', 'Ci4', 'MySQL'],
    href: '',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
  {
    title: 'WII-MOTE CONSOLE FIGHTING GAME',
    bio: 'Internship Project',
    tgl: 'Feb - Mar 2021',
    desc: 'Game pertarungan yang memakai Wii Remote. Arah pukulan karakter mengikuti gerakan pemain.',
    tech: ['Unity3D', 'C#', 'Ci3', 'MySQL'],
    href: '',
    preview: { type: 'image', src: '/img/projects/preview.png' },
  },
];

export const experience = [
  {
    role: 'Azaga Creative Technology | Jl. Tambaksari II no. 4, Surabaya',
    company: 'Software House',
    period: 'Mei 2021–sekarang',
    year: '2021',
    description: [
      'Membuat prototipe dan mengembangkan fitur untuk game serta aplikasi interaktif.',
      'Mengembangkan game event full-stack untuk Danone dan menangani pemeliharaan sistem administrasi serta inventaris.',
      'Memberi dukungan teknis dan mengembangkan fitur sesuai kebutuhan tiap proyek.',
    ],
  },
  {
    role: 'Matahari Dept. Store Surabaya | Tunjungan Mall, Royal Mall, Cito Mall',
    company: 'Retail',
    period: 'Okt 2012 - Des 2020',
    year: '2012',
    description: [
      'Menjual produk sepatu Fladeo di beberapa gerai Matahari Department Store di Surabaya.',
    ],
  },
];

// Sumber: metadata website (S.Kom, UNTAG Surabaya) + project berlabel
// "Internship Project" dan "Thesis Project or Final College Assignment".
export const education = [
  {
    id: 'internship',
    period: 'Feb–Mar 2021',
    institution: 'Magang',
    title: 'Wii-mote Console Fighting Game',
    desc: 'Proyek magang berupa game pertarungan yang dikendalikan dengan gerakan Wii Remote.',
  },
  {
    id: 'thesis',
    period: 'Jun–Nov 2022',
    institution: 'Tugas Akhir',
    title: 'Leadership Psychology Game',
    desc: 'Game untuk mengenali gaya kepemimpinan otoriter dan demokratis serta potensi sumber daya desa.',
  },
  {
    id: 'degree',
    period: 'S.Kom',
    institution: 'Universitas 17 Agustus 1945 Surabaya (UNTAG)',
    title: 'S.Kom — Sarjana Komputer',
    desc: 'Lulus dengan gelar Sarjana Komputer dari Universitas 17 Agustus 1945 Surabaya.',
  },
];

// Galeri pencapaian berbasis fakta portfolio: klien, produk live, dan publikasi.
export const achievements = [
  {
    id: 'danone',
    kind: 'Klien',
    title: 'Danone',
    period: 'Event Game',
    desc: 'Mengembangkan game event full-stack untuk Danone sebagai bagian dari pekerjaan di Azaga Creative Technology.',
  },
  {
    id: 'jnt',
    kind: 'Klien',
    title: 'J&T Express Delivery Game',
    period: 'Des 2023 - Jun 2024',
    desc: 'Game kurir dengan cerita seputar proses pengiriman J&T Express. Demo tersedia di itch.io.',
    href: 'https://jbrboolean.itch.io/kurir',
  },
  {
    id: 'lokajala',
    kind: 'Klien',
    title: 'Museum AL Loka Jala',
    period: 'Agu 2024',
    desc: 'Game edukasi tata surya untuk Museum AL Loka Jala. Cuplikan permainan tersedia di YouTube.',
    href: 'https://www.youtube.com/watch?v=ZvV76o1iJi8',
  },
  {
    id: 'stikus',
    kind: 'Acara',
    title: 'STIKUS Photobooth',
    period: 'Mei 2022',
    desc: 'Game photo booth 2D bergaya sketchbook untuk acara vaksinasi di Neo Soho Mall, Jakarta.',
  },
  {
    id: 'smpn22',
    kind: 'Pendidikan',
    title: 'SMPN 22 Surabaya',
    period: 'Mar–Mei 2023',
    desc: "Game pembelajaran yang mengajak guru dan siswa mengenal hubungan Al-Qur'an dan sains.",
  },
  {
    id: 'live-sites',
    kind: 'Produk',
    title: '6 Produk Live',
    period: '2024 - 2025',
    desc: 'Enam situs yang pernah saya kerjakan dan saat ini aktif: ifybo.com, logicboolean.com, gicbo.com, sthindonesia.com, mahadberkahsemesta.com, dan anghauz.com.',
  },
  {
    id: 'itch',
    kind: 'Publikasi',
    title: 'Publikasi di itch.io',
    period: 'jbrboolean.itch.io',
    desc: 'Game J&T Express Delivery tersedia untuk dimainkan melalui itch.io.',
    href: 'https://jbrboolean.itch.io/kurir',
  },
  {
    id: 'portfolio',
    kind: 'Produk',
    title: 'jabbarhanif.github.io',
    period: 'Live',
    desc: 'Portofolio ini saya bangun dengan React, Three.js, dan Tailwind CSS, lalu saya publikasikan melalui GitHub Pages.',
    href: 'https://jabbarhanif.github.io/',
  },
];

export const contacts = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+62 817-900-600-8',
    href: 'https://wa.me/628179006008',
  },
  { id: 'email', label: 'Email', value: 'jabb.jbr@gmail.com', href: 'mailto:jabb.jbr@gmail.com' },
  { id: 'github', label: 'GitHub', value: '@jabbarhanif', href: 'https://github.com/jabbarhanif' },
];

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/jabbarhanif' },
  // { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jabbar-08aab3261' },
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/628179006008' },
];

export const nav = [
  { label: 'Profil', href: '#profil' },
  { label: 'Kontak', href: '#contact' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Pengalaman', href: '#experience' },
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

const norm = (s) => String(s).toLowerCase().replace(/\s+/g, '');

/** Project yang menggunakan skill tertentu (berbasis data asli `tech`). */
export function projectsUsing(skill) {
  const tokens = [skill.name, ...(skill.match || [])].map(norm);
  return projects.filter((p) => p.tech.some((t) => tokens.includes(norm(t))));
}

/** Embed URL YouTube untuk preview. */
export function toEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be'))
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    if (u.searchParams.get('v')) return `https://www.youtube.com/embed/${u.searchParams.get('v')}`;
    if (u.pathname.startsWith('/shorts/'))
      return `https://www.youtube.com/embed/${u.pathname.split('/')[2]}`;
    if (u.pathname.startsWith('/embed/')) return url;
    return url;
  } catch {
    return url;
  }
}
