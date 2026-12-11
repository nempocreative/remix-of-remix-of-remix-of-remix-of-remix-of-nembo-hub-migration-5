import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/recruitment")({
  head: () => ({
    meta: [
      { title: "Recruitment — Gabung Nempo Community" },
      { name: "description", content: "Daftar Nempo Community untuk berkarya bersama. Terbuka untuk pelajar, mahasiswa, dan umum tanpa biaya pendaftaran." },
      { property: "og:title", content: "Recruitment — Gabung Nempo Community" },
      { property: "og:description", content: "Gabung Nempo Community, ceritakan minatmu, dan mulai berkarya bersama komunitas anak muda Jawa Barat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});