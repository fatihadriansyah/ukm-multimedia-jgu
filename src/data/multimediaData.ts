// =============================================================================
// DATA UTAMA WEBSITE UKM MULTIMEDIA JGU — BARAMEDIA
// =============================================================================
// Seluruh konten teks, nama pengurus, kegiatan, dan path gambar dikumpulkan
// di file ini agar mudah diperbarui tanpa harus mengedit komponen UI.
//
// Cari komentar "TODO:" untuk mengganti teks atau foto placeholder dengan aset asli.
// =============================================================================

export type DepartmentKey = "BPH" | "Fotografi" | "Videografi" | "MnD" | "Pers";

export interface BrandInfo {
  name: string;
  shortName: string;
  university: string;
  cabinetName: string;
  cabinetFull: string;
  tagline: string;
  hashtag: string;
  logoPath: string;
  heroGroupImage: string;
  instagramHandle: string;
  instagramUrl: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  location: string;
  establishedYear: string;
  marqueeItems: string[];
}

export interface VisionMissionData {
  visionLabel: string;
  visionText: string;
  visionNote: string;
  missionLabel: string;
  missions: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface LogoPhilosophyItem {
  id: "ribbon-m" | "play-icon" | "blue-color";
  index: string;
  title: string;
  subtitle: string;
  description: string;
  hotspotPosition: {
    x: number; // persentase dari kiri (0–100)
    y: number; // persentase dari atas (0–100)
  };
  keywords: string[];
}

export interface DepartmentItem {
  id: Exclude<DepartmentKey, "BPH">;
  name: string;
  shortLabel: string;
  leadSummary: string;
  description: string;
  focusAreas: string[];
  image: string;
  leaders: {
    role: string;
    name: string;
  }[];
}

export interface MemberItem {
  id: string;
  nickname: string;
  role: string;
  division: DepartmentKey;
  divisionLabel: string;
  photo: string;
  tagline: string;
  accentTone: "cyan" | "blue" | "deep" | "sky";
}

export interface ActivityItem {
  id: string;
  title: string;
  date: string;
  year: string;
  category: string;
  location: string;
  summary: string;
  description: string;
  coverImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  layout: "featured" | "tall" | "wide" | "compact";
  credits: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface RosterMemberItem {
  id: string;
  nickname: string;
  department: DepartmentKey;
  departmentLabel: string;
  photo?: string; // Opsional — jika kosong akan tampil monogram inisial yang rapi
  role?: string;
}

// -----------------------------------------------------------------------------
// 1. IDENTITAS BRAND & NAVIGASI
// -----------------------------------------------------------------------------
export const brandInfo: BrandInfo = {
  name: "UKM Multimedia JGU",
  shortName: "Multimedia JGU",
  university: "Jakarta Global University",
  cabinetName: "BARAMEDIA",
  cabinetFull: "Barisan Terdepan Multimedia",
  tagline: "STRAIGHT TO THE BLUE",
  hashtag: "#BARAMEDIA",
  // Logo resmi UKM Multimedia JGU (huruf M pita 3D + ikon play biru)
  logoPath: "/images/logo-multimedia.png",
  // Foto bersama seluruh anggota UKM Multimedia JGU
  heroGroupImage: "/images/hero-baramedia.webp",
  instagramHandle: "@multimediajgu",
  instagramUrl: "https://instagram.com/multimediajgu",
  // Nomor Humas UKM Multimedia JGU untuk ajakan bergabung (WhatsApp)
  whatsappDisplay: "+62 851-4354-6986",
  whatsappNumber: "6285143546986",
  whatsappMessage:
    "Halo Humas UKM Multimedia JGU! Saya tertarik untuk bergabung dan ingin tahu informasi pendaftaran anggota baru BARAMEDIA.",
  // TODO: Ganti dengan email & lokasi sekretariat asli
  email: "ukmmultimedia@jgu.ac.id",
  location: "Jakarta Global University, Grand Depok City, Depok",
  establishedYear: "2024",
  marqueeItems: [
    "BARAMEDIA",
    "FOTOGRAFI",
    "VIDEOGRAFI",
    "MEDIA & DESAIN",
    "PERS",
    "STRAIGHT TO THE BLUE",
  ],
};

export const navItems: NavItem[] = [
  { label: "Tentang", href: "/#visi-misi" },
  { label: "Departemen", href: "/#departemen" },
  { label: "Pengurus", href: "/#pengurus" },
  { label: "Kegiatan", href: "/#kegiatan" },
];

// -----------------------------------------------------------------------------
// 2. VISI & MISI (PLACEHOLDER)
// -----------------------------------------------------------------------------
export const visionMissionData: VisionMissionData = {
  visionLabel: "Visi",
  // TODO: Ganti dengan teks Visi resmi UKM Multimedia JGU
  visionText:
    "Menjadikan UKM Multimedia JGU sebagai ruang kreatif terdepan yang melahirkan karya visual, jurnalistik, dan digital berkarakter serta berdampak bagi sivitas akademika.",
  visionNote:
    "TODO: Teks visi ini merupakan placeholder sementara. Perbarui sesuai dokumen AD/ART atau visi kabinet BARAMEDIA.",
  missionLabel: "Misi",
  // TODO: Ganti dengan butir Misi resmi UKM Multimedia JGU
  missions: [
    {
      id: "m1",
      title: "Membangun ekosistem belajar kreatif",
      description:
        "Menyelenggarakan pelatihan rutin fotografi, videografi, desain visual, dan kepenulisan yang ramah bagi anggota baru maupun lanjutan.",
    },
    {
      id: "m2",
      title: "Mendokumentasikan dinamika kampus",
      description:
        "Menjadi mitra dokumentasi dan publikasi yang sigap, rapi, dan terpercaya bagi kegiatan akademik serta kemahasiswaan di Jakarta Global University.",
    },
    {
      id: "m3",
      title: "Mendorong kolaborasi lintas departemen",
      description:
        "Menyatukan kekuatan empat departemen dalam produksi konten yang konsisten, segar, dan siap bersaing di ruang digital.",
    },
    {
      id: "m4",
      title: "Menumbuhkan solidaritas dan tanggung jawab",
      description:
        "Merawat budaya kerja yang terbuka, suportif, serta peduli pada lingkungan sekitar melalui program sosial dan pengabdian.",
    },
  ],
};

// -----------------------------------------------------------------------------
// 3. FILOSOFI LOGO (INTERAKTIF — 3 ELEMEN UTAMA)
// -----------------------------------------------------------------------------
export const logoPhilosophyData: LogoPhilosophyItem[] = [
  {
    id: "ribbon-m",
    index: "01",
    title: "Bentuk Pita \"M\"",
    subtitle: "Inisial & Alur Kreativitas",
    // TODO: Ganti dengan filosofi resmi bentuk pita "M"
    description:
      "Lekukan pita tiga dimensi yang membentuk huruf M melambangkan identitas Multimedia sekaligus alur gagasan yang luwes, dinamis, dan terus bergerak maju mengikuti perkembangan zaman.",
    hotspotPosition: { x: 30, y: 40 },
    keywords: ["Identitas", "Dinamis", "Berkelanjutan"],
  },
  {
    id: "play-icon",
    index: "02",
    title: "Ikon Play",
    subtitle: "Energi Eksekusi & Media",
    // TODO: Ganti dengan filosofi resmi ikon Play
    description:
      "Segitiga Play yang menyatu langsung pada ujung huruf M merepresentasikan keberanian untuk mulai berkarya, semangat memproduksi media audio-visual, dan aksi nyata di setiap proyek.",
    hotspotPosition: { x: 71, y: 55 },
    keywords: ["Aksi Nyata", "Audio-Visual", "Inisiatif"],
  },
  {
    id: "blue-color",
    index: "03",
    title: "Gradasi Warna Biru",
    subtitle: "Kepercayaan & Kedalaman",
    // TODO: Ganti dengan filosofi resmi warna biru logo
    description:
      "Perpaduan cyan terang menuju biru tua mencerminkan profesionalisme, ketenangan berpikir, dan ketajaman fokus — selaras dengan semangat #STRAIGHT TO THE BLUE.",
    hotspotPosition: { x: 48, y: 74 },
    keywords: ["Profesional", "Fokus", "Straight to the Blue"],
  },
];

// -----------------------------------------------------------------------------
// 4. DEPARTEMEN (4 DEPARTEMEN)
// -----------------------------------------------------------------------------
export const departmentsData: DepartmentItem[] = [
  {
    id: "Fotografi",
    name: "Fotografi",
    shortLabel: "Dept. Fotografi",
    leadSummary: "Kadiv: Fatih • Wakadiv: Iqmal",
    // TODO: Ganti dengan deskripsi asli Departemen Fotografi
    description:
      "Mengabadikan momen kampus, potret ekspresi, hingga eksplorasi visual jalanan dengan komposisi dan cerita cahaya yang kuat.",
    focusAreas: ["Liputan Event", "Hunting Tematik", "Editing & Kurasi"],
    // Foto asli Departemen Fotografi (dari Fotografi.ARW)
    image: "/images/dept-fotografi.webp",
    leaders: [
      { role: "Kadiv", name: "Fatih" },
      { role: "Wakadiv", name: "Iqmal" },
    ],
  },
  {
    id: "Videografi",
    name: "Videografi",
    shortLabel: "Dept. Videografi",
    leadSummary: "Kadiv: Reno • Wakadiv: Farhan",
    // TODO: Ganti dengan deskripsi asli Departemen Videografi
    description:
      "Merangkai gambar bergerak, suara, dan ritme penyuntingan menjadi aftermovie, dokumenter singkat, serta konten sinematik kampus.",
    focusAreas: ["Aftermovie", "Sinematografi", "Color Grading"],
    // Foto asli Departemen Videografi (dari Videografi.ARW)
    image: "/images/dept-videografi.webp",
    leaders: [
      { role: "Kadiv", name: "Reno" },
      { role: "Wakadiv", name: "Farhan" },
    ],
  },
  {
    id: "MnD",
    name: "Media & Desain",
    shortLabel: "Dept. MnD",
    leadSummary: "Kadiv: Fauzan",
    // TODO: Ganti dengan deskripsi asli Departemen Media & Desain
    description:
      "Membangun wajah visual UKM Multimedia JGU melalui poster, sistem tipografi, konten feed Instagram, dan identitas acara.",
    focusAreas: ["Desain Grafis", "Arah Visual Feed", "Branding Event"],
    // Foto asli Departemen Media & Desain (dari MND.ARW)
    image: "/images/dept-mnd.webp",
    leaders: [{ role: "Kadiv", name: "Fauzan" }],
  },
  {
    id: "Pers",
    name: "Pers",
    shortLabel: "Dept. Pers",
    leadSummary: "Kadiv: Adinda • Wakadiv: Elishanova",
    // TODO: Ganti dengan deskripsi asli Departemen Pers
    description:
      "Mengawal informasi yang akurat, hangat, dan mudah dicerna melalui liputan berita kampus, wawancara, dan penulisan naskah kreatif.",
    focusAreas: ["Liputan Berita", "Copywriting", "Wawancara"],
    // Foto asli Departemen Pers (dari Pers.ARW)
    image: "/images/dept-pers.webp",
    leaders: [
      { role: "Kadiv", name: "Adinda" },
      { role: "Wakadiv", name: "Elishanova" },
    ],
  },
];

// -----------------------------------------------------------------------------
// 5. STRUKTUR KEPENGURUSAN (FILTERABLE)
// -----------------------------------------------------------------------------
export const memberFilterTabs: { key: "Semua" | DepartmentKey; label: string }[] = [
  { key: "Semua", label: "Semua" },
  { key: "BPH", label: "BPH" },
  { key: "Fotografi", label: "Fotografi" },
  { key: "Videografi", label: "Videografi" },
  { key: "MnD", label: "MnD" },
  { key: "Pers", label: "Pers" },
];

export const membersData: MemberItem[] = [
  // BPH
  {
    id: "rangga",
    nickname: "Rangga",
    role: "Ketua Umum",
    division: "BPH",
    divisionLabel: "Badan Pengurus Harian",
    // Foto resmi pengurus (public/images/pengurus-rangga.webp)
    photo: "/images/pengurus-rangga.webp",
    tagline: "Memimpin arah gerak dan kolaborasi kabinet BARAMEDIA.",
    accentTone: "deep",
  },
  {
    id: "safira",
    nickname: "Safira",
    role: "Wakil Ketua Umum",
    division: "BPH",
    divisionLabel: "Badan Pengurus Harian",
    // Foto resmi pengurus (public/images/pengurus-safira.webp)
    photo: "/images/pengurus-safira.webp",
    tagline: "Menjaga keselarasan program kerja dan ritme internal.",
    accentTone: "blue",
  },
  {
    id: "diffa",
    nickname: "Diffa",
    role: "Sekretaris",
    division: "BPH",
    divisionLabel: "Badan Pengurus Harian",
    // Foto resmi pengurus (public/images/pengurus-diffa.webp)
    photo: "/images/pengurus-diffa.webp",
    tagline: "Merapikan administrasi, arsip, dan surat-menyurat organisasi.",
    accentTone: "sky",
  },
  {
    id: "naura",
    nickname: "Naura",
    role: "Bendahara",
    division: "BPH",
    divisionLabel: "Badan Pengurus Harian",
    // Foto resmi pengurus (public/images/pengurus-naura.webp)
    photo: "/images/pengurus-naura.webp",
    tagline: "Mengelola keuangan dan transparansi anggaran kegiatan.",
    accentTone: "cyan",
  },
  {
    id: "nabila",
    nickname: "Nabila",
    role: "Humas",
    division: "BPH",
    divisionLabel: "Badan Pengurus Harian",
    // Foto resmi pengurus (public/images/pengurus-nabila.webp)
    photo: "/images/pengurus-nabila.webp",
    tagline: "Menjembatani komunikasi dengan kampus dan mitra eksternal.",
    accentTone: "blue",
  },

  // Departemen Fotografi
  {
    id: "fatih",
    nickname: "Fatih",
    role: "Kadiv Fotografi",
    division: "Fotografi",
    divisionLabel: "Departemen Fotografi",
    // Foto resmi pengurus (public/images/pengurus-fatih.webp)
    photo: "/images/pengurus-fatih.webp",
    tagline: "Mengarahkan standar dokumentasi visual dan program hunting.",
    accentTone: "deep",
  },
  {
    id: "iqmal",
    nickname: "Iqmal",
    role: "Wakadiv Fotografi",
    division: "Fotografi",
    divisionLabel: "Departemen Fotografi",
    // Foto resmi pengurus (public/images/pengurus-iqmal.webp)
    photo: "/images/pengurus-iqmal.webp",
    tagline: "Mendampingi tim liputan dan pengembangan teknis anggota.",
    accentTone: "cyan",
  },

  // Departemen Videografi
  {
    id: "reno",
    nickname: "Reno",
    role: "Kadiv Videografi",
    division: "Videografi",
    divisionLabel: "Departemen Videografi",
    // Foto resmi pengurus (public/images/pengurus-reno.webp)
    photo: "/images/pengurus-reno.webp",
    tagline: "Mengawal produksi video, alur syuting, hingga final cut.",
    accentTone: "blue",
  },
  {
    id: "farhan",
    nickname: "Farhan",
    role: "Wakadiv Videografi",
    division: "Videografi",
    divisionLabel: "Departemen Videografi",
    // Foto resmi pengurus (public/images/pengurus-farhan.webp)
    photo: "/images/pengurus-farhan.webp",
    tagline: "Memperkuat eksekusi lapangan dan kolaborasi penyuntingan.",
    accentTone: "sky",
  },

  // Departemen Media & Desain (MnD)
  {
    id: "fauzan",
    nickname: "Fauzan",
    role: "Kadiv Media & Desain",
    division: "MnD",
    divisionLabel: "Departemen Media & Desain",
    // Foto resmi pengurus (public/images/pengurus-fauzan.webp)
    photo: "/images/pengurus-fauzan.webp",
    tagline: "Merumuskan identitas grafis dan kualitas publikasi digital.",
    accentTone: "deep",
  },

  // Departemen Pers
  {
    id: "adinda",
    nickname: "Adinda",
    role: "Kadiv Pers",
    division: "Pers",
    divisionLabel: "Departemen Pers",
    // Foto resmi pengurus (public/images/pengurus-adinda.webp)
    photo: "/images/pengurus-adinda.webp",
    tagline: "Memimpin redaksi, liputan berita, dan narasi publikasi.",
    accentTone: "cyan",
  },
  {
    id: "elishanova",
    nickname: "Elishanova",
    role: "Wakadiv Pers",
    division: "Pers",
    divisionLabel: "Departemen Pers",
    // Foto resmi pengurus (public/images/pengurus-elishanova.webp)
    photo: "/images/pengurus-elishanova.webp",
    tagline: "Menjaga ketepatan informasi dan ritme kepenulisan tim.",
    accentTone: "blue",
  },
];

// -----------------------------------------------------------------------------
// 6. KEGIATAN & DOKUMENTASI
// -----------------------------------------------------------------------------
export const activitiesData: ActivityItem[] = [
  {
    id: "color-track",
    title: "Hunting Vol. 3: Color Track — Station Explorer",
    date: "28 November 2026",
    year: "2026",
    category: "Hunting Fotografi & Eksplorasi",
    location: "Rute Stasiun Commuter Line",
    summary: "Eksplorasi warna, arsitektur stasiun, dan cerita perjalanan urban dalam satu lintasan kamera.",
    // TODO: Ganti dengan deskripsi asli kegiatan Hunting Vol. 3
    description:
      "Edisi ketiga program Hunting Multimedia mengajak anggota keluar dari rutinitas kampus untuk memotret ritme kota di sepanjang jalur stasiun. Fokus utama terletak pada pembacaan warna, komposisi geometris, dan kepekaan terhadap momen singkat.",
    // TODO: Ganti dengan foto asli kegiatan (mis. /images/kegiatan-color-track.jpg)
    coverImage: "/images/kegiatan-color-track.svg",
    gallery: [
      {
        src: "/images/kegiatan-color-track.svg",
        caption: "Frame utama Color Track — placeholder galeri 01",
      },
      {
        src: "/images/dept-fotografi.webp",
        caption: "Tim Departemen Fotografi UKM Multimedia JGU",
      },
      {
        src: "/images/hero-baramedia.webp",
        caption: "Dokumentasi bersama UKM Multimedia JGU",
      },
    ],
    layout: "featured",
    credits: "Departemen Fotografi & Videografi",
  },
  {
    id: "suryakencana",
    title: "Hunting Vol. 2: Goes To Suryakencana",
    date: "16 Juni 2026",
    year: "2026",
    category: "Street Photography & Dokumentasi",
    location: "Kawasan Suryakencana, Bogor",
    summary: "Menelusuri sudut jalan bersejarah, ragam kuliner, dan potret keseharian warga.",
    // TODO: Ganti dengan deskripsi asli kegiatan Hunting Vol. 2
    description:
      "Perjalanan visual ke salah satu kawasan paling ikonik di Bogor. Anggota berlatih menangkap karakter street photography, interaksi manusia, serta warna khas ruang publik sejak pagi hingga siang hari.",
    // Foto asli kegiatan Hunting Vol. 2 (dari Surya Kencana.JPG)
    coverImage: "/images/kegiatan-suryakencana.webp",
    gallery: [
      {
        src: "/images/kegiatan-suryakencana.webp",
        caption: "Dokumentasi Hunting Vol. 2: Goes To Suryakencana",
      },
      {
        src: "/images/dept-videografi.webp",
        caption: "Tim Departemen Videografi UKM Multimedia JGU",
      },
    ],
    layout: "tall",
    credits: "UKM Multimedia JGU",
  },
  {
    id: "pbak-2024",
    title: "PBAK 2024",
    date: "2024",
    year: "2024",
    category: "Liputan Kampus",
    location: "Jakarta Global University",
    summary: "Dokumentasi penuh penyambutan mahasiswa baru dan perkenalan ekosistem organisasi kampus.",
    // TODO: Ganti dengan deskripsi asli kegiatan PBAK 2024
    description:
      "Kolaborasi lintas departemen untuk mengabadikan rangkaian Pengenalan Budaya Akademik dan Kemahasiswaan 2024. Mulai dari liputan foto panggung, video rekap harian, hingga desain publikasi cepat.",
    // TODO: Ganti dengan foto asli kegiatan (mis. /images/kegiatan-pbak-2024.jpg)
    coverImage: "/images/kegiatan-pbak-2024.svg",
    gallery: [
      {
        src: "/images/kegiatan-pbak-2024.svg",
        caption: "Dokumentasi panggung PBAK 2024 — placeholder galeri 01",
      },
      {
        src: "/images/dept-pers.webp",
        caption: "Tim Departemen Pers UKM Multimedia JGU",
      },
    ],
    layout: "compact",
    credits: "Seluruh Departemen",
  },
  {
    id: "mm-peduli",
    title: "MM Peduli",
    date: "Program Berkelanjutan",
    year: "2025–2026",
    category: "Sosial & Dokumentasi",
    location: "Sekitar Kampus & Komunitas",
    summary: "Aksi berbagi dan dokumentasi cerita kemanusiaan sebagai bentuk kepedulian bersama.",
    // TODO: Ganti dengan deskripsi asli kegiatan MM Peduli
    description:
      "Selain berkarya di balik lensa, UKM Multimedia JGU juga hadir untuk masyarakat melalui kegiatan sosial MM Peduli. Setiap agenda dirangkum secara sensitif agar pesan empati tersampaikan dengan jujur.",
    // TODO: Ganti dengan foto asli kegiatan (mis. /images/kegiatan-mm-peduli.jpg)
    coverImage: "/images/kegiatan-mm-peduli.svg",
    gallery: [
      {
        src: "/images/kegiatan-mm-peduli.svg",
        caption: "Dokumentasi kegiatan sosial MM Peduli — placeholder galeri 01",
      },
      {
        src: "/images/dept-mnd.webp",
        caption: "Tim Departemen Media & Desain UKM Multimedia JGU",
      },
    ],
    layout: "wide",
    credits: "BPH & Departemen Pers",
  },
  {
    id: "hunting-bukber",
    title: "Hunting x Bukber",
    date: "Ramadan 2026",
    year: "2026",
    category: "Hunting & Kebersamaan",
    location: "Depok & Sekitarnya",
    summary: "Sesi hunting foto bersama yang ditutup dengan buka puasa hangat lintas departemen.",
    // TODO: Ganti dengan deskripsi & tanggal pasti Hunting x Bukber
    description:
      "Momentum kebersamaan seluruh anggota UKM Multimedia JGU saat Ramadan. Dimulai dari berburu momen sore hari bersama kamera lalu ditutup dengan buka puasa bersama untuk mempererat solidaritas kabinet BARAMEDIA.",
    coverImage: "/images/kegiatan-hunting-bukber.webp",
    gallery: [
      {
        src: "/images/kegiatan-hunting-bukber.webp",
        caption: "Dokumentasi kebersamaan Hunting x Bukber",
      },
      {
        src: "/images/hero-baramedia.webp",
        caption: "Foto bersama UKM Multimedia JGU",
      },
    ],
    layout: "wide",
    credits: "Seluruh Anggota BARAMEDIA",
  },
];

// -----------------------------------------------------------------------------
// 7. SELURUH ANGGOTA UKM MULTIMEDIA JGU (UNTUK HALAMAN /anggota)
// -----------------------------------------------------------------------------
// TODO: Ganti nama panggilan & tambahkan path `photo` (mis. "/images/anggota-nama.webp")
// untuk anggota baru setelah foto tersedia. Jika `photo` dikosongkan, kartu otomatis
// menampilkan monogram inisial rapi sesuai tema Light/Dark Mode.
export const allMembersData: RosterMemberItem[] = [
  // BPH & Pimpinan (12 orang — foto resmi pengurus-*.webp)
  ...membersData.map((m) => ({
    id: m.id,
    nickname: m.nickname,
    department: m.division,
    departmentLabel: m.divisionLabel,
    photo: m.photo,
    role: m.role,
  })),

  // Anggota Departemen Fotografi (7 orang)
  { id: "amel", nickname: "Amel", department: "Fotografi", departmentLabel: "Departemen Fotografi", photo: "/images/anggota-amel.webp" },
  { id: "nikita", nickname: "Nikita", department: "Fotografi", departmentLabel: "Departemen Fotografi", photo: "/images/anggota-nikita.webp" },
  { id: "dira", nickname: "Dira", department: "Fotografi", departmentLabel: "Departemen Fotografi", photo: "/images/anggota-dira.webp" },
  { id: "sekar", nickname: "Sekar", department: "Fotografi", departmentLabel: "Departemen Fotografi", photo: "/images/anggota-sekar.webp" },
  { id: "muadz", nickname: "Muadz", department: "Fotografi", departmentLabel: "Departemen Fotografi", photo: "/images/anggota-muadz.webp" },
  { id: "raga", nickname: "Raga", department: "Fotografi", departmentLabel: "Departemen Fotografi", photo: "/images/anggota-raga.webp" },
  { id: "billy", nickname: "Billy", department: "Fotografi", departmentLabel: "Departemen Fotografi", photo: "/images/anggota-billy.webp" },

  // Anggota Departemen Videografi (4 orang)
  { id: "rahma", nickname: "Rahma", department: "Videografi", departmentLabel: "Departemen Videografi", photo: "/images/anggota-rahma.webp" },
  { id: "daus", nickname: "Daus", department: "Videografi", departmentLabel: "Departemen Videografi", photo: "/images/anggota-daus.webp" },
  { id: "adit", nickname: "Adit", department: "Videografi", departmentLabel: "Departemen Videografi", photo: "/images/anggota-adit.webp" },
  { id: "dimas", nickname: "Dimas", department: "Videografi", departmentLabel: "Departemen Videografi", photo: "/images/anggota-dimas.webp" },

  // Anggota Departemen Media & Desain / MnD (7 orang)
  { id: "aqil", nickname: "Aqil", department: "MnD", departmentLabel: "Departemen Media & Desain", photo: "/images/anggota-aqil.webp" },
  { id: "apdan", nickname: "Apdan", department: "MnD", departmentLabel: "Departemen Media & Desain", photo: "/images/anggota-apdan.webp" },
  { id: "arya", nickname: "Arya", department: "MnD", departmentLabel: "Departemen Media & Desain", photo: "/images/anggota-arya.webp" },
  { id: "adrian", nickname: "Adrian", department: "MnD", departmentLabel: "Departemen Media & Desain", photo: "/images/anggota-adrian.webp" },
  { id: "rayhan", nickname: "Rayhan", department: "MnD", departmentLabel: "Departemen Media & Desain", photo: "/images/anggota-rayhan.webp" },
  { id: "rama", nickname: "Rama", department: "MnD", departmentLabel: "Departemen Media & Desain", photo: "/images/anggota-rama.webp" },
  { id: "ardi", nickname: "Ardi", department: "MnD", departmentLabel: "Departemen Media & Desain", photo: "/images/anggota-ardi.webp" },

  // Anggota Departemen Pers (6 orang)
  { id: "yessa", nickname: "Yessa", department: "Pers", departmentLabel: "Departemen Pers", photo: "/images/anggota-yessa.webp" },
  { id: "sasqia", nickname: "Sasqia", department: "Pers", departmentLabel: "Departemen Pers", photo: "/images/anggota-sasqia.webp" },
  { id: "mustika", nickname: "Mustika", department: "Pers", departmentLabel: "Departemen Pers", photo: "/images/anggota-mustika.webp" },
  { id: "anisa", nickname: "Anisa", department: "Pers", departmentLabel: "Departemen Pers", photo: "/images/anggota-anisa.webp" },
  { id: "ginar", nickname: "Ginar", department: "Pers", departmentLabel: "Departemen Pers", photo: "/images/anggota-ginar.webp" },
  { id: "dipta", nickname: "Dipta", department: "Pers", departmentLabel: "Departemen Pers", photo: "/images/anggota-dipta.webp" },
];
