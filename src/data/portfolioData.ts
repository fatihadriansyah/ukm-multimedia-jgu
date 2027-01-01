// =============================================================================
// DATA PORTOFOLIO ANGGOTA UKM MULTIMEDIA JGU — BARAMEDIA
// =============================================================================
// Seluruh karya anggota dikumpulkan di file ini agar mudah diperbarui.
// Sistem beranda otomatis mengurutkan berdasarkan `updatedAt` (YYYY-MM-DD)
// dan memilih maksimal 6 anggota UNIK terbaru — sehingga satu anggota yang
// mengunggah banyak karya tetap hanya menempati 1 slot di beranda.
//
// Catatan: Anggota bebas mengumpulkan karya di kategori mana saja tanpa harus
// mengikuti departemen asalnya (lintas departemen).
// =============================================================================

import { allMembersData, type RosterMemberItem } from "@/data/multimediaData";

export type PortfolioCategory = "Fotografi" | "Videografi" | "Desain" | "Pers";

export type VideoFormat = "landscape" | "vertical";
export type PersRoleType = "MC" | "Wawancara" | "Liputan Pers";

export interface PortfolioWork {
  id: string;
  memberId: string; // Harus cocok dengan `id` di `allMembersData`
  category: PortfolioCategory;
  title: string;
  description: string;
  dateLabel: string; // Label tanggal tampil (mis. "Desember 2026")
  updatedAt: string; // Format ISO "YYYY-MM-DD" untuk pengurutan otomatis
  coverImage: string;
  aspect?: "portrait" | "landscape" | "square"; // Membantu tata letak Masonry & Bento
  role?: string; // Peran anggota pada karya tersebut
  location?: string;
  toolsOrGear?: string;
  externalUrl?: string; // Opsional: link YouTube, Instagram, Google Drive, atau artikel
  // Khusus kategori Videografi
  videoFormat?: VideoFormat;
  duration?: string;
  // Khusus kategori Desain (carousel multi-slide)
  slides?: string[];
  // Khusus kategori Pers
  persRole?: PersRoleType;
  eventOrSubject?: string;
  highlightQuote?: string;
}

export interface MemberPortfolioSummary {
  member: RosterMemberItem;
  works: PortfolioWork[];
  latestWork: PortfolioWork;
  latestUpdatedAt: string;
  categories: PortfolioCategory[];
}

export const portfolioCategories: PortfolioCategory[] = [
  "Fotografi",
  "Videografi",
  "Desain",
  "Pers",
];

// -----------------------------------------------------------------------------
// DATA CONTOH (MENGGUNAKAN ASET FOTO YANG SUDAH ADA DI public/images/)
// TODO: Ganti foto, judul, deskripsi, dan link dengan karya asli anggota.
// -----------------------------------------------------------------------------
export const portfolioWorksData: PortfolioWork[] = [
  // FATIH (Dept. Fotografi — lintas kategori: Fotografi + Desain)
  {
    id: "fatih-foto-station",
    memberId: "fatih",
    category: "Fotografi",
    title: "Color Track: Ritme Stasiun",
    description:
      "Eksplorasi warna, arsitektur stasiun, dan komposisi geometris dalam perjalanan Commuter Line bersama anggota Multimedia.",
    dateLabel: "November 2026",
    updatedAt: "2026-12-28",
    coverImage: "/images/kegiatan-color-track.svg",
    aspect: "landscape",
    role: "Fotografer",
    location: "Rute Stasiun Commuter Line",
    toolsOrGear: "Mirrorless • Natural Light",
  },
  {
    id: "fatih-foto-surya",
    memberId: "fatih",
    category: "Fotografi",
    title: "Pagi di Suryakencana",
    description:
      "Menangkap tekstur jalanan bersejarah, interaksi warga, dan pantulan cahaya pagi di kawasan Suryakencana, Bogor.",
    dateLabel: "Juni 2026",
    updatedAt: "2026-12-12",
    coverImage: "/images/kegiatan-suryakencana.webp",
    aspect: "portrait",
    role: "Fotografer",
    location: "Suryakencana, Bogor",
  },
  {
    id: "fatih-desain-dept",
    memberId: "fatih",
    category: "Desain",
    title: "Visual Identity: Frame Series",
    description:
      "Eksperimen layout editorial lintas departemen untuk kebutuhan poster pameran foto dan konten carousel Instagram.",
    dateLabel: "Oktober 2026",
    updatedAt: "2026-11-29",
    coverImage: "/images/dept-fotografi.webp",
    aspect: "square",
    role: "Graphic Designer",
    toolsOrGear: "Figma • Photoshop",
    slides: ["/images/dept-fotografi.webp", "/images/hero-baramedia.webp"],
  },

  // RENO (Dept. Videografi — Videografi landscape + vertical + Fotografi)
  {
    id: "reno-video-aftermovie",
    memberId: "reno",
    category: "Videografi",
    title: "Aftermovie: Hunting x Bukber 2026",
    description:
      "Merangkai suasana hangat kebersamaan lintas departemen dari sesi hunting sore hingga buka puasa bersama.",
    dateLabel: "Ramadan 2026",
    updatedAt: "2026-12-26",
    coverImage: "/images/kegiatan-hunting-bukber.webp",
    aspect: "landscape",
    videoFormat: "landscape",
    duration: "02:34",
    role: "Director & Editor",
    location: "Depok",
    toolsOrGear: "Premiere Pro • DaVinci Resolve",
  },
  {
    id: "reno-video-reels",
    memberId: "reno",
    category: "Videografi",
    title: "Reels Highlight: Straight to The Blue",
    description:
      "Video vertikal berdurasi cepat dengan transisi ritmis untuk memperkenalkan dinamika kerja tim videografi BARAMEDIA.",
    dateLabel: "November 2026",
    updatedAt: "2026-12-18",
    coverImage: "/images/dept-videografi.webp",
    aspect: "portrait",
    videoFormat: "vertical",
    duration: "00:48",
    role: "Editor & Colorist",
    toolsOrGear: "After Effects • Premiere Pro",
  },
  {
    id: "reno-foto-bts",
    memberId: "reno",
    category: "Fotografi",
    title: "Frame di Balik Lensa",
    description:
      "Kumpulan tangkapan behind-the-scenes saat proses produksi video dan liputan kegiatan kampus.",
    dateLabel: "Oktober 2026",
    updatedAt: "2026-11-10",
    coverImage: "/images/hero-baramedia.webp",
    aspect: "landscape",
    role: "Fotografer BTS",
  },

  // FAUZAN (Dept. MnD — Desain + Fotografi)
  {
    id: "fauzan-desain-baramedia",
    memberId: "fauzan",
    category: "Desain",
    title: "Arah Visual Kabinet BARAMEDIA",
    description:
      "Pengembangan sistem warna, tipografi, dan template konten feed untuk memperkuat identitas visual UKM Multimedia JGU.",
    dateLabel: "September 2026",
    updatedAt: "2026-12-24",
    coverImage: "/images/dept-mnd.webp",
    aspect: "landscape",
    role: "Art Director",
    toolsOrGear: "Figma • Illustrator",
    slides: [
      "/images/dept-mnd.webp",
      "/images/kegiatan-color-track.svg",
      "/images/hero-baramedia.webp",
    ],
  },
  {
    id: "fauzan-desain-poster",
    memberId: "fauzan",
    category: "Desain",
    title: "Key Visual: Color Track Vol. 3",
    description:
      "Konsep grafis bernuansa urban dengan pendekatan grid bersih untuk publikasi kegiatan hunting fotografi.",
    dateLabel: "November 2026",
    updatedAt: "2026-12-08",
    coverImage: "/images/kegiatan-color-track.svg",
    aspect: "square",
    role: "Visual Designer",
  },

  // ADINDA (Dept. Pers — Pers MC + Wawancara + Liputan)
  {
    id: "adinda-pers-liputan",
    memberId: "adinda",
    category: "Pers",
    persRole: "Liputan Pers",
    eventOrSubject: "Hunting Vol. 2: Goes To Suryakencana",
    title: "Liputan Lapangan: Cerita dari Suryakencana",
    description:
      "Menyusun catatan lapangan, mengumpulkan kutipan peserta, dan merangkum jalannya kegiatan dalam laporan publikasi kampus.",
    highlightQuote:
      "Setiap sudut jalan selalu menyimpan cerita manusia yang layak ditulis dengan hangat.",
    dateLabel: "Juni 2026",
    updatedAt: "2026-12-22",
    coverImage: "/images/kegiatan-suryakencana.webp",
    aspect: "landscape",
    role: "Reporter & Editor",
    location: "Bogor",
  },
  {
    id: "adinda-pers-mc",
    memberId: "adinda",
    category: "Pers",
    persRole: "MC",
    eventOrSubject: "Sesi Kumpul & Bukber BARAMEDIA",
    title: "Master of Ceremony: Hunting x Bukber",
    description:
      "Memandu jalannya acara, membangun suasana akrab antar departemen, serta mengatur transisi rangkaian kegiatan.",
    dateLabel: "Ramadan 2026",
    updatedAt: "2026-11-30",
    coverImage: "/images/kegiatan-hunting-bukber.webp",
    aspect: "landscape",
    role: "MC Acara",
    location: "Depok",
  },
  {
    id: "adinda-pers-wawancara",
    memberId: "adinda",
    category: "Pers",
    persRole: "Wawancara",
    eventOrSubject: "Pengurus & Anggota Aktif JGU",
    title: "Sesi Wawancara: Suara di Balik BARAMEDIA",
    description:
      "Menyusun daftar pertanyaan dan melakukan wawancara singkat mengenai proses kreatif para anggota lintas departemen.",
    dateLabel: "Oktober 2026",
    updatedAt: "2026-11-15",
    coverImage: "/images/dept-pers.webp",
    aspect: "landscape",
    role: "Pewawancara",
  },

  // ELISHANOVA (Dept. Pers — lintas kategori: Pers + Videografi)
  {
    id: "elishanova-pers-wawancara",
    memberId: "elishanova",
    category: "Pers",
    persRole: "Wawancara",
    eventOrSubject: "Kolaborasi Tim Produksi Kampus",
    title: "Liputan & Wawancara Komunitas Kreatif",
    description:
      "Mengangkat sudut pandang anggota baru tentang pengalaman pertama mereka turun liputan bersama UKM Multimedia.",
    highlightQuote:
      "Bertanya dengan empati membuat narasumber bercerita jauh lebih jujur.",
    dateLabel: "November 2026",
    updatedAt: "2026-12-20",
    coverImage: "/images/dept-pers.webp",
    aspect: "portrait",
    role: "Pewawancara & Penulis",
  },
  {
    id: "elishanova-video-reels",
    memberId: "elishanova",
    category: "Videografi",
    title: "Recap Reels: Sehari Bersama Pers",
    description:
      "Video vertikal singkat yang merekam persiapan liputan, sesi wawancara, hingga proses penyuntingan naskah.",
    dateLabel: "Oktober 2026",
    updatedAt: "2026-11-28",
    coverImage: "/images/kegiatan-hunting-bukber.webp",
    aspect: "portrait",
    videoFormat: "vertical",
    duration: "00:55",
    role: "Talent & Editor",
  },

  // IQMAL (Dept. Fotografi — Fotografi + Pers)
  {
    id: "iqmal-foto-bukber",
    memberId: "iqmal",
    category: "Fotografi",
    title: "Senja & Kebersamaan BARAMEDIA",
    description:
      "Dokumentasi momen candid selama sesi hunting sore dan buka puasa bersama lintas departemen.",
    dateLabel: "Ramadan 2026",
    updatedAt: "2026-12-17",
    coverImage: "/images/kegiatan-hunting-bukber.webp",
    aspect: "landscape",
    role: "Fotografer",
    location: "Depok",
  },
  {
    id: "iqmal-foto-surya",
    memberId: "iqmal",
    category: "Fotografi",
    title: "Potret Jalanan Suryakencana",
    description:
      "Rangkaian foto human interest yang menonjolkan ekspresi dan warna alami kawasan kuliner legendaris Bogor.",
    dateLabel: "Juni 2026",
    updatedAt: "2026-11-22",
    coverImage: "/images/kegiatan-suryakencana.webp",
    aspect: "portrait",
    role: "Fotografer",
  },

  // FARHAN (Dept. Videografi — anggota ke-7 sebagai bukti auto-limit 6 di beranda)
  {
    id: "farhan-video-motion",
    memberId: "farhan",
    category: "Videografi",
    title: "Motion Opening: Baramedia Series",
    description:
      "Potongan animasi pembuka bergaya modern untuk konten video dokumenter dan recap kegiatan kampus.",
    dateLabel: "September 2026",
    updatedAt: "2026-12-01",
    coverImage: "/images/dept-videografi.webp",
    aspect: "landscape",
    videoFormat: "landscape",
    duration: "00:32",
    role: "Motion Designer",
  },
  {
    id: "farhan-desain-thumb",
    memberId: "farhan",
    category: "Desain",
    title: "Thumbnail & Title Card System",
    description:
      "Rancangan sistem thumbnail video yang konsisten agar mudah dikenali di kanal publikasi digital.",
    dateLabel: "Agustus 2026",
    updatedAt: "2026-10-18",
    coverImage: "/images/dept-mnd.webp",
    aspect: "square",
    role: "Designer",
  },
];

// -----------------------------------------------------------------------------
// HELPER OTOMATIS
// -----------------------------------------------------------------------------
function sortByLatest(works: PortfolioWork[]): PortfolioWork[] {
  return [...works].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

/**
 * Mengembalikan seluruh anggota yang sudah memiliki minimal 1 karya,
 * otomatis terurut dari karya terbaru.
 */
export function getMembersWithPortfolio(): MemberPortfolioSummary[] {
  const sorted = sortByLatest(portfolioWorksData);
  const grouped = new Map<string, PortfolioWork[]>();

  for (const work of sorted) {
    const existing = grouped.get(work.memberId);
    if (existing) {
      existing.push(work);
    } else {
      grouped.set(work.memberId, [work]);
    }
  }

  const summaries: MemberPortfolioSummary[] = [];

  for (const [memberId, works] of grouped.entries()) {
    const member = allMembersData.find((m) => m.id === memberId);
    if (!member || works.length === 0) continue;

    const categorySet = new Set<PortfolioCategory>(works.map((w) => w.category));
    const orderedCategories = portfolioCategories.filter((cat) =>
      categorySet.has(cat)
    );

    summaries.push({
      member,
      works,
      latestWork: works[0],
      latestUpdatedAt: works[0].updatedAt,
      categories: orderedCategories,
    });
  }

  return summaries;
}

/**
 * Mengembalikan maksimal `limit` (default: 6) anggota UNIK dengan karya paling baru.
 * Digunakan di section preview beranda sebelum JoinCtaSection.
 */
export function getLatestPortfolioMembers(limit = 6): MemberPortfolioSummary[] {
  return getMembersWithPortfolio().slice(0, limit);
}

/**
 * Mengembalikan data portofolio lengkap untuk satu anggota berdasarkan `id`.
 */
export function getMemberPortfolio(
  memberId: string
): MemberPortfolioSummary | null {
  const member = allMembersData.find((m) => m.id === memberId);
  if (!member) return null;

  const works = sortByLatest(
    portfolioWorksData.filter((w) => w.memberId === memberId)
  );
  if (works.length === 0) return null;

  const categorySet = new Set<PortfolioCategory>(works.map((w) => w.category));
  const orderedCategories = portfolioCategories.filter((cat) =>
    categorySet.has(cat)
  );

  return {
    member,
    works,
    latestWork: works[0],
    latestUpdatedAt: works[0].updatedAt,
    categories: orderedCategories,
  };
}
