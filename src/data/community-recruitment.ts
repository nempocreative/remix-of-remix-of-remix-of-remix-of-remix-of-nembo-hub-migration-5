import { NEMPO_WA_URL } from "@/lib/contact";

/**
 * Pilihan minat open recruitment Nempo Community — satu sumber untuk halaman
 * Recruitment dan halaman Komunitas.
 */
export const interestOptions = [
  "Designer",
  "Web Developer",
  "Content Creator",
  "Videografer dan Fotographer",
  "Marketing",
  "Event Management",
] as const;

/** Pilihan kategori asal pendaftar — satu sumber untuk formulir. */
export const originOptions = ["Sekolah", "Kuliah", "Umum"] as const;

// Keep archive-compatible values while presenting the current eligibility categories.
export const originLabels: Record<(typeof originOptions)[number], string> = {
  Sekolah: "SMK",
  Kuliah: "Kuliah",
  Umum: "Fresh graduate",
};
export const certificateMinimumActiveMonths = 6;
export const communityRules = [
  "Mampu bekerja sama dalam tim dan saling membantu.",
  "Bersedia aktif mengikuti kegiatan, diskusi, dan proyek komunitas sesuai kesepakatan tim.",
  "Bertanggung jawab atas tugas dan menjaga ketepatan waktu.",
  "Berkomunikasi dengan baik, terbuka terhadap masukan, dan memberi kabar jika berhalangan.",
  "Menghargai perbedaan, menjaga sopan santun, dan tidak melakukan perundungan atau diskriminasi.",
  "Mau belajar, berbagi ide, dan mengembangkan kemampuan; tidak harus sudah berpengalaman.",
  "Menjaga nama baik komunitas, menghargai karya orang lain, dan menjaga informasi pribadi anggota.",
] as const;

/** Wilayah komunitas yang dapat dipilih saat mendaftar. */
export const regionOptions = ["Bandung", "Bogor", "Tasikmalaya", "Sumedang", "Sukabumi", "Cianjur"] as const;

/** Pilihan hobi; "Lainnya" diisi manual. */
export const hobbyOptions = ["Tari", "Bernyanyi", "Musik", "Lainnya"] as const;

export type CommunityApplication = {
  full_name: string;
  email: string;
  whatsapp: string;
  interest: string;
  origin_type: string;
  region?: string;
  origin_name?: string;
  hobby?: string;
  reason?: string;
};

/** Isi pesan WhatsApp yang disiapkan setelah formulir diisi. */
export function buildApplicationMessage(app: CommunityApplication) {
  const lines = [
    "Halo Nempo! Saya mau daftar Nempo Community.",
    "",
    `Nama: ${app.full_name}`,
    `WhatsApp: ${app.whatsapp}`,
    `Email: ${app.email}`,
    ...(app.region ? [`Wilayah Nempo Community: ${app.region}`] : []),
    `Asal: ${originOptions.includes(app.origin_type as (typeof originOptions)[number]) ? originLabels[app.origin_type as (typeof originOptions)[number]] : app.origin_type}${app.origin_name ? ` — ${app.origin_name}` : ""}`,
    `Minat: ${app.interest}`,
  ];
  if (app.hobby) lines.push(`Hobi: ${app.hobby}`);
  if (app.reason) lines.push(`Cerita: ${app.reason}`);
  return lines.join("\n");
}

/** Tautan WhatsApp resmi Nempo dengan isian formulir sudah terisi. */
export function applicationWaUrl(app: CommunityApplication) {
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(buildApplicationMessage(app))}`;
}
