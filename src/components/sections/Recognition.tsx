import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { awards, type Award } from "../../data/awards";
import { type ImageAsset } from "../../data/images";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { ResponsiveImage } from "../ui/ResponsiveImage";
import { cn } from "../../lib/utils";

// ---------------------------------------------------------------------------
// Lightbox — native <dialog>, Esc/backdrop close, arrow nav for multi-image
// ---------------------------------------------------------------------------

type LightboxImage = { asset: ImageAsset; caption: string };

function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: LightboxImage[];
  startIndex: number;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [idx, setIdx] = useState(startIndex);
  const triggerRef = useRef<Element | null>(null);
  const multi = images.length > 1;

  // Open dialog and remember focus origin
  useEffect(() => {
    triggerRef.current = document.activeElement;
    const el = dialogRef.current;
    if (!el) return;
    el.showModal();
    closeRef.current?.focus();
    return () => {
      el.close();
      (triggerRef.current as HTMLElement | null)?.focus();
    };
  }, []);

  // Backdrop click
  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    const rect = dialogRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      onClose();
    }
  }

  function prev() {
    setIdx((i) => (i - 1 + images.length) % images.length);
  }
  function next() {
    setIdx((i) => (i + 1) % images.length);
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
    if (e.key === "Escape") onClose();
  }

  const { asset, caption } = images[idx];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleDialogClick}
      onKeyDown={handleKey}
      aria-label="Award photo lightbox"
      className="m-auto max-h-[90vh] w-full max-w-[min(90vw,560px)] rounded-[24px] bg-ink p-0 outline-none backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {/* Close button */}
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Image */}
      <div className="relative">
        <ResponsiveImage
          {...asset}
          sizes="min(90vw,560px)"
          className="block max-h-[75vh] w-full rounded-[24px] object-contain"
        />

        {/* Arrow nav for multi-image awards */}
        {multi && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Caption */}
      <div className="px-5 py-4">
        <p className="font-sans text-[12px] leading-relaxed text-white/70">{caption}</p>
        {multi && (
          <p className="mt-1 font-sans text-[11px] text-white/40">
            {idx + 1} / {images.length}
          </p>
        )}
      </div>
    </dialog>
  );
}

// ---------------------------------------------------------------------------
// Award card
// ---------------------------------------------------------------------------

function awardLightboxImages(award: Award): LightboxImage[] {
  const all: ImageAsset[] = [award.primaryImage, ...(award.extraImages ?? [])];
  return all.map((asset) => ({
    asset,
    caption: `${award.title} · ${award.givenBy} · ${award.date}`,
  }));
}

function AwardCard({
  award,
  featured = false,
}: {
  award: Award;
  featured?: boolean;
}) {
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; start: number } | null>(null);
  const lbImages = awardLightboxImages(award);

  function openLightbox(start = 0) {
    setLightbox({ images: lbImages, start });
  }

  return (
    <>
      <article
        className={cn(
          "group flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-slate-200/60 bg-surface-raised shadow-[0_12px_32px_-16px_rgba(10,27,51,0.05)] transition-colors hover:border-panel-blue/40",
          featured && "lg:row-span-2",
        )}
        onClick={() => openLightbox(0)}
        role="button"
        tabIndex={0}
        aria-label={`View ${award.title} photo${lbImages.length > 1 ? "s" : ""}`}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(0); } }}
      >
        {/* Image */}
        <div
          className={cn(
            "relative overflow-hidden",
            featured ? "aspect-[4/5] lg:flex-1" : "aspect-[4/5]",
          )}
        >
          <ResponsiveImage
            {...award.primaryImage}
            sizes={featured ? "(min-width:1024px) 40vw, 90vw" : "(min-width:1024px) 20vw, (min-width:640px) 45vw, 90vw"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
          {lbImages.length > 1 && (
            <span className="absolute bottom-2 right-2 rounded-full bg-black/50 px-2 py-0.5 font-sans text-[10px] text-white/80 backdrop-blur-sm">
              +{lbImages.length - 1} more
            </span>
          )}
        </div>

        {/* Text */}
        <div className="flex flex-col gap-1 p-5">
          <p className="font-sans text-[13px] font-semibold leading-snug text-ink">
            {award.title}
          </p>
          <p className="font-sans text-[11px] leading-snug text-ink-muted">
            {award.givenBy}
          </p>
          <p className="mt-0.5 font-sans text-[11px] text-ink-muted/70">
            {award.recipient} · {award.date}
          </p>
        </div>
      </article>

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          startIndex={lightbox.start}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------

/**
 * Recognition section — REDA featured card (left, 2-row span on lg+) with
 * remaining 4 awards in a 2×2 grid on the right. Native <dialog> lightbox.
 *
 * All copy comes from src/data/awards.ts; no award facts are written here.
 */
export function Recognition() {
  const [featured, ...rest] = awards;

  return (
    <Section
      id="recognition"
      eyebrow="Recognition"
      title="Awards & industry recognition"
      lede="A selection of awards and recognition received by Dev Bhoomi Enterprises."
    >
      <Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr] lg:gap-6">
          {/* Featured card — REDA, spans 2 rows on lg */}
          <AwardCard award={featured} featured />

          {/* Remaining 4 in 2×2 on the right */}
          <div className="grid grid-cols-2 gap-5 lg:gap-6">
            {rest.map((award) => (
              <AwardCard key={award.id} award={award} />
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
