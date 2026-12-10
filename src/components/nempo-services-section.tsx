import { ArrowUpRight, Check, Eye, FileText, MessageCircle, Pause, Play, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeerMascot } from "@/components/deer-mascot";
import { Link } from "@tanstack/react-router";
import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { HOME_DIGITAL_OFFERS, digitalOfferOrderUrl, digitalOfferQuote, type DigitalBilling } from "@/data/home-digital-offers";
import { useEffect, useRef, useState } from "react";
import bioCover from "@/assets/digital-preview/linkbio-cup-poster.webp.asset.json";
import bioLogo from "@/assets/digital-preview/linkbio-logo-kopi-karsa.webp.asset.json";
import menuFood from "@/assets/digital-preview/bukumenu-float-promo-salmon.webp.asset.json";
import menuLogo from "@/assets/digital-preview/bukumenu-logo.webp.asset.json";
import pdfCover from "@/assets/digital-preview/menu-pdf-cover.webp.asset.json";

export function NempoServicesSection() {
  const [period, setPeriod] = useState<DigitalBilling>("monthly");
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scrollable, setScrollable] = useState(false);

  const slideLeft = (index: number) => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const slide = track?.children[index] as HTMLElement | undefined;
    return first && slide ? slide.offsetLeft - first.offsetLeft : 0;
  };
  const goTo = (index: number) => trackRef.current?.scrollTo({ left: slideLeft(index), behavior: "smooth" });

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      setScrollable(track.scrollWidth - track.clientWidth > 4);
      let nearest = 0;
      for (let i = 1; i < track.children.length; i++) {
        if (Math.abs(slideLeft(i) - track.scrollLeft) < Math.abs(slideLeft(nearest) - track.scrollLeft)) nearest = i;
      }
      // The last cards share one view on wide screens, so the end of the row counts as the last card.
      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 4 && track.scrollLeft > 4) nearest = Math.max(nearest, track.children.length - 1);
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
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      goTo(atEnd ? 0 : Math.min(active + 1, track.children.length - 1));
    }, 5000);
    return () => window.clearInterval(id);
  }, [playing, scrollable, active]);
  return (
    <section id="layanan-nempo" data-no-deer aria-labelledby="layanan-nempo-title" className="home-section-service-directory border-y border-border py-7 sm:py-9">
      <div className="mb-5 flex items-center gap-3">
        <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><DeerMascot pose="intip" className="pointer-events-none absolute -top-3 left-1/2 h-6 w-8 -translate-x-1/2" /><Rocket aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} /></span>
        <div className="min-w-0 flex-1">
          <h2 id="layanan-nempo-title" className="text-base font-extrabold leading-tight text-foreground">Paket Digital Usahamu</h2>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-muted-foreground">Link Bio, Menu Digital & Menu PDF · siap membawa usahamu lebih dekat ke pelanggan.</p>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3">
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
        {HOME_DIGITAL_OFFERS.map((offer) => {
          const quote = digitalOfferQuote(offer.id, period);
          if (!quote) return null;
          return (
            <article key={offer.id} data-offer={offer.id} className="nempo-offer-frame flex min-w-0 shrink-0 basis-[84%] snap-start flex-col rounded-lg bg-card p-5 text-card-foreground min-[520px]:basis-[calc((100%-1rem)/2)] sm:p-6 lg:basis-[calc((100%-2rem)/3)]">
              <span aria-hidden="true" className="nempo-offer-ring" />
              <h3 className="text-2xl font-extrabold leading-tight text-foreground"><Link to={offer.preview} className="transition-colors hover:text-primary">{offer.title}</Link></h3>
              <p className="mt-2 min-h-8 text-xs font-semibold text-primary">{offer.label}</p>
              <Link to={offer.preview} aria-label={`Lihat preview ${offer.title}`} className={`nempo-offer-preview -mx-5 mt-4 block overflow-hidden sm:-mx-6 ${offer.id === "link-bio" ? "nempo-offer-preview-bio" : offer.id === "menu-digital" ? "nempo-offer-preview-menu" : "nempo-offer-preview-pdf"}`}>
                {offer.id === "link-bio" ? (
                  <div className="relative h-full">
                    <img src={bioCover.url} alt="Cuplikan Link Bio Kopi Karsa" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-card/95 px-3 py-2"><img src={bioLogo.url} alt="" className="h-8 w-8 rounded-full object-cover" /><div className="min-w-0"><p className="text-xs font-bold">Kopi Karsa</p><p className="text-[10px] text-muted-foreground">Profil · Menu · WhatsApp</p></div><ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-primary" /></div>
                  </div>
                ) : offer.id === "menu-digital" ? (
                  <div className="relative h-full"><img src={menuFood.url} alt="Cuplikan menu Salmon Lovers Sushi Nami" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-card/95 px-3 py-2 text-card-foreground"><img src={menuLogo.url} alt="" className="h-8 w-8 rounded-full object-cover" /><div className="min-w-0"><p className="text-xs font-bold">Sushi Nami</p><p className="text-[10px] text-muted-foreground">Promo · Menu · Bundling</p></div><ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-primary" /></div></div>
                ) : (
                  <div className="relative h-full"><img src={pdfCover.url} alt="Cuplikan Menu PDF Dapur Ambu" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" /><div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-card/95 px-3 py-2"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><FileText aria-hidden="true" className="h-4 w-4" /></span><div className="min-w-0"><p className="text-xs font-bold">Dapur Ambu</p><p className="text-[10px] text-muted-foreground">Masakan Sunda · Menu PDF</p></div><ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-primary" /></div></div>
                )}
              </Link>
              <p className="mt-3 min-h-20 text-sm leading-relaxed text-muted-foreground">{offer.description}</p>
              <div className="my-5 border-y border-border py-4">
                <p className="text-3xl font-extrabold leading-tight text-foreground">{quote.price === null ? "Konsultasi harga" : `Rp${quote.price.toLocaleString("id-ID")}`}</p>
                <p className="mt-1 text-xs text-muted-foreground">{quote.billing}</p>
                <p className="mt-2 min-h-4 text-xs font-semibold text-primary">{quote.saving > 0 ? `Hemat Rp${quote.saving.toLocaleString("id-ID")} · dibayar setahun` : "annualPrice" in offer ? `Atau Rp${offer.annualPrice.toLocaleString("id-ID")}/tahun` : ""}</p>
              </div>
              <p className="mb-3 text-xs font-bold text-foreground">Dapat apa saja?</p>
              <ul className="mb-6 flex-1 space-y-2.5">
                {offer.items.map((item) => <li key={item} className="flex items-start gap-2 text-sm"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{item}</span></li>)}
              </ul>
              <Button asChild className="w-full"><a href={digitalOfferOrderUrl(NEMPO_CONSULT_URL, offer.id, period)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />{offer.price === null ? "Tanya Menu PDF" : `Pesan ${offer.title}`}<ArrowUpRight aria-hidden="true" /></a></Button>
              <Button asChild variant="ghost" className="mt-2 w-full text-primary"><Link to={offer.preview} aria-label={`Buka preview ${offer.title}`}><Eye aria-hidden="true" />Lihat Preview</Link></Button>
            </article>
          );
        })}
      </div>
      {scrollable && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1">
            {HOME_DIGITAL_OFFERS.map((offer, index) => (
              <button key={offer.id} type="button" aria-label={`Tampilkan ${offer.title}`} aria-current={active === index ? "true" : undefined} onClick={() => { setPlaying(false); goTo(index); }} className="grid h-8 w-8 place-items-center">
                <span className={`block h-2 rounded-full transition-all ${active === index ? "w-6 bg-primary" : "w-2 bg-border"}`} />
              </button>
            ))}
          </div>
          <Button type="button" size="sm" variant="ghost" onClick={() => setPlaying((value) => !value)}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? "Jeda" : "Putar"}
          </Button>
        </div>
      )}
    </section>
  );
}
