import { ArrowUpRight, Check, Eye, MessageCircle, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeerMascot } from "@/components/deer-mascot";
import { Link } from "@tanstack/react-router";
import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { HOME_DIGITAL_OFFERS, digitalOfferOrderUrl, digitalOfferQuote, type DigitalBilling } from "@/data/home-digital-offers";
import { useEffect, useRef, useState } from "react";
import bioCover from "@/assets/digital-preview/linkbio-cup-poster.webp";
import bioLogo from "@/assets/digital-preview/linkbio-logo-kopi-karsa.webp";
import menuFood from "@/assets/digital-preview/bukumenu-float-promo-salmon.webp";
import menuLogo from "@/assets/digital-preview/bukumenu-logo.webp";
import pdfCover from "@/assets/digital-preview/menu-pdf-cover.webp";

export function NempoServicesSection() {
  const [period, setPeriod] = useState<DigitalBilling>("monthly");
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  const [pages, setPages] = useState(1);

  const slideLeft = (index: number) => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const slide = track?.children[index] as HTMLElement | undefined;
    return first && slide ? slide.offsetLeft - first.offsetLeft : 0;
  };
  const perViewRef = useRef(1);
  const goTo = (page: number) => trackRef.current?.scrollTo({ left: slideLeft(page * perViewRef.current), behavior: "smooth" });

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const max = track.scrollWidth - track.clientWidth;
      setScrollable(max > 4);
      // Each slide holds as many whole cards as fit, so the row never rests on a half card.
      const card = track.children[0] as HTMLElement | undefined;
      const perView = card ? Math.max(1, Math.round(track.clientWidth / card.offsetWidth)) : 1;
      const count = Math.max(1, Math.ceil(HOME_DIGITAL_OFFERS.length / perView));
      perViewRef.current = perView;
      let nearest = 0;
      for (let i = 1; i < count; i++) {
        if (Math.abs(slideLeft(i * perView) - track.scrollLeft) < Math.abs(slideLeft(nearest * perView) - track.scrollLeft)) nearest = i;
      }
      setPages(count);
      setActive(nearest);
    };
    measure();
    track.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => { track.removeEventListener("scroll", measure); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!playing || !scrollable) return;
    const id = window.setInterval(() => {
      goTo(active + 1 >= pages ? 0 : active + 1);
    }, 5000);
    return () => window.clearInterval(id);
  }, [playing, scrollable, active, pages]);
  return (
    <section id="layanan-nempo" data-no-deer aria-labelledby="layanan-nempo-title" className="home-section-service-directory border-y border-border py-5 sm:py-7">
      <div className="mb-3 flex items-center gap-3">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><DeerMascot pose="intip" className="pointer-events-none absolute -top-3 left-1/2 h-6 w-8 -translate-x-1/2" /><Rocket aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} /></span>
        <div className="min-w-0 flex-1">
          <h2 id="layanan-nempo-title" className="text-base font-extrabold leading-tight text-foreground">Paket Digital Usahamu</h2>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-muted-foreground">Link Bio, Menu Digital & Menu PDF · siap membawa usahamu lebih dekat ke pelanggan.</p>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex gap-1 rounded-lg border border-border p-1" role="group" aria-label="Periode paket digital">
          <Button size="sm" variant={period === "monthly" ? "default" : "ghost"} aria-pressed={period === "monthly"} onClick={() => setPeriod("monthly")}>Bulanan</Button>
          <Button size="sm" variant={period === "annual" ? "default" : "ghost"} aria-pressed={period === "annual"} onClick={() => setPeriod("annual")}>Tahunan</Button>
        </div>
        <p className="text-xs font-semibold text-primary">Tahunan hemat 2 bulan · Menu PDF sekali buat</p>
      </div>
      <div
        ref={trackRef}
        role="group"
        aria-label="Pilihan paket digital"
        onPointerDown={() => setPlaying(false)}
        onWheel={(event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) setPlaying(false); }}
        onFocusCapture={() => setPlaying(false)}
        className="-mx-1 flex snap-x snap-mandatory scroll-px-1 items-stretch gap-4 overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {HOME_DIGITAL_OFFERS.map((offer, index) => {
          const quote = digitalOfferQuote(offer.id, period);
          if (!quote) return null;
          return (
            <article key={offer.id} data-offer={offer.id} className={`nempo-offer-frame flex min-w-0 shrink-0 basis-full flex-col rounded-lg bg-card p-4 text-card-foreground sm:basis-[calc((100%-1rem)/2)] sm:p-5 lg:basis-[calc((100%-2rem)/3)] ${index % 2 === 0 ? "snap-start" : "max-sm:snap-start"}`}>
              <span aria-hidden="true" className="nempo-offer-ring" />
              <h3 className="text-xl font-extrabold leading-tight text-foreground"><Link to={offer.preview} className="transition-colors hover:text-primary">{offer.title}</Link></h3>
              <p className="mt-1 min-h-4 text-xs font-semibold text-primary">{offer.label}</p>
              <Link to={offer.preview} aria-label={`Lihat preview ${offer.title}`} className={`nempo-offer-preview -mx-4 mt-3 block overflow-hidden sm:-mx-5 ${offer.id === "link-bio" ? "nempo-offer-preview-bio" : offer.id === "menu-digital" ? "nempo-offer-preview-menu" : "nempo-offer-preview-pdf"}`}>
                {offer.id === "link-bio" ? (
                  <div className="relative h-full">
                    <img src={bioCover} alt="Cuplikan Link Bio Kopi Karsa" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-card/95 px-3 py-1.5"><img src={bioLogo} alt="" className="h-7 w-7 rounded-full object-cover" /><div className="min-w-0"><p className="text-xs font-bold">Kopi Karsa</p><p className="text-[10px] text-muted-foreground">Profil · Menu · WhatsApp</p></div><ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-primary" /></div>
                  </div>
                ) : offer.id === "menu-digital" ? (
                  <div className="relative h-full"><img src={menuFood} alt="Cuplikan menu Salmon Lovers Sushi Nami" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-card/95 px-3 py-1.5 text-card-foreground"><img src={menuLogo} alt="" className="h-7 w-7 rounded-full object-cover" /><div className="min-w-0"><p className="text-xs font-bold">Sushi Nami</p><p className="text-[10px] text-muted-foreground">Promo · Menu · Bundling</p></div><ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-primary" /></div></div>
                ) : (
                  <div className="relative h-full">
                    <img src={pdfCover} alt="Menu masakan Sunda Dapur Ambu" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[center_60%]" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-card/95 px-3 py-1.5 text-card-foreground"><img src={pdfCover} alt="" className="h-8 w-8 rounded-full object-cover object-[center_60%]" /><div className="min-w-0"><p className="text-xs font-bold">Dapur Ambu</p><p className="text-[10px] text-muted-foreground">Masakan Sunda · Menu PDF</p></div><ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-primary" /></div>
                  </div>
                )}
              </Link>
              <p className="mt-2 min-h-12 text-xs leading-relaxed text-muted-foreground">{offer.description}</p>
              <div className="my-3 border-y border-border py-2.5">
                <p className="text-2xl font-extrabold leading-tight text-foreground">{quote.price === null ? "Konsultasi harga" : `Rp${quote.price.toLocaleString("id-ID")}`}</p>
                <p className="mt-1 text-xs text-muted-foreground">{quote.billing}</p>
                <p className="mt-2 min-h-4 text-xs font-semibold text-primary">{quote.saving > 0 ? `Hemat Rp${quote.saving.toLocaleString("id-ID")} · dibayar setahun` : "annualPrice" in offer ? `Atau Rp${offer.annualPrice.toLocaleString("id-ID")}/tahun` : `Tambah lembar Rp${offer.extraSheetPrice.toLocaleString("id-ID")}/lembar`}</p>
              </div>
              <p className="mb-1.5 text-xs font-bold text-foreground">Dapat apa saja?</p>
              <ul className="mb-3 flex-1 space-y-1">
                {offer.items.map((item) => <li key={item} className="flex items-start gap-2 text-xs"><Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /><span>{item}</span></li>)}
              </ul>
              <Button asChild className="w-full"><a href={digitalOfferOrderUrl(NEMPO_CONSULT_URL, offer.id, period)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Pesan {offer.title}<ArrowUpRight aria-hidden="true" /></a></Button>
              <Button asChild variant="ghost" className="mt-1 w-full text-primary"><Link to={offer.preview} aria-label={`Buka preview ${offer.title}`}><Eye aria-hidden="true" />Lihat Preview</Link></Button>
            </article>
          );
        })}
        {/* On two-card slides, fills the last slide so the third card can stand at the left edge. */}
        {HOME_DIGITAL_OFFERS.length % 2 === 1 && <div aria-hidden="true" className="hidden shrink-0 basis-[calc((100%-1rem)/2)] sm:block lg:hidden" />}
      </div>
      {scrollable && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1">
            {Array.from({ length: pages }, (_, index) => (
              <button key={index} type="button" aria-label={`Tampilkan paket bagian ${index + 1}`} aria-current={active === index ? "true" : undefined} onClick={() => { setPlaying(false); goTo(index); }} className="grid h-8 w-8 place-items-center">
                <span className={`block h-2 rounded-full transition-all ${active === index ? "w-6 bg-primary" : "w-2 bg-border"}`} />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
