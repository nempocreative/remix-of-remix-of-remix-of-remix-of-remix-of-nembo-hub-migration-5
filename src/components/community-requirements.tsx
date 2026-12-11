import { Award, CheckCircle2 } from "lucide-react";
import { certificateMinimumActiveMonths, communityRules } from "@/data/community-recruitment";

export function CommunityRequirements() {
  return (
    <section aria-label="Syarat dan komitmen Nempo Community" className="border-y border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <h2 className="text-2xl font-extrabold">Syarat & komitmen anggota</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Terbuka untuk siswa SMK, mahasiswa, dan fresh graduate yang ingin belajar, berkarya, dan tumbuh bersama.</p>
        <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {communityRules.map((rule) => (
            <li key={rule} className="flex items-start gap-3 text-sm leading-6">
              <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex items-start gap-3 border-t border-border pt-6">
          <Award aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <div>
            <h3 className="text-base font-bold">Sertifikat keaktifan</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Anggota mendapatkan sertifikat setelah aktif minimal {certificateMinimumActiveMonths} bulan. Aktif berarti ikut kegiatan, berkontribusi pada tugas atau proyek, dan berkomunikasi dengan tim—bukan sekadar terdaftar.</p>
          </div>
        </div>
      </div>
    </section>
  );
}