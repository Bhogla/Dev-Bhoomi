import { motion, useReducedMotion } from "motion/react";
import type { ImageAsset } from "../data/images";

/**
 * Unified interior page hero.
 *
 * Every interior page (Install, Products, About, Contact, Projects) uses
 * this component. With or without an image, the outer container and the
 * md+ height are identical — headers never jump in size between pages.
 *
 * Layout (md+):
 *   • 55 % text column, vertically centred
 *   • 45 % image column — fills the column's full height with object-cover.
 *     A 1px hairline (border-l border-slate-200/70) separates it from the text
 *     column; no gradient overlay.
 *   • Fixed md:h-[260px] on every page whether or not an image is present.
 *
 * Layout (< md / mobile):
 *   • Text block at the top (same padding as before).
 *   • When an image is passed: a full-width strip below the text,
 *     aspect-[5/2], rounded corners matching the container bottom, no seam.
 *   • When no image: the container shrinks to its content (original behaviour).
 *
 * Performance:
 *   • priority = true → loading="eager" + fetchPriority="high" on the img.
 *   • Image fades in over 0.5 s (skipped under prefers-reduced-motion).
 *
 * /projects: pass no image — the grid still uses md:h-[260px] so the header
 * height matches every other page.
 */
export function PageHero({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle: string;
  image?: ImageAsset;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="w-full px-4 pt-6 md:pt-8">
      <section className="relative mx-auto w-full max-w-[1400px] overflow-hidden rounded-[48px] border border-slate-200/50 bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.03)]">

        {/* ── md+ layout ── */}
        <div className={`hidden md:flex md:h-[260px] md:flex-row`}>

          {/* Text column — 55 % */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-[55%] shrink-0 flex-col justify-center px-12 lg:px-16"
          >
            <h1 className="font-display text-[32px] font-medium leading-[1.1] tracking-tight text-[#0a1b33] lg:text-[44px]">
              {title}
            </h1>
            <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed text-[#64748b] lg:text-[15px]">
              {subtitle}
            </p>
          </motion.div>

          {/* Image column — 45 %, only when an image is passed */}
          {image ? (
            <div className="relative min-w-0 flex-1 overflow-hidden border-l border-slate-200/70">
              <motion.img
                src={image.lg}
                srcSet={`${image.sm} ${image.smW}w, ${image.lg} ${image.lgW}w`}
                sizes="45vw"
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: image.objectPosition ?? "50% 50%" }}
              />
            </div>
          ) : (
            /* No image — empty right side keeps the fixed height */
            <div className="flex-1" />
          )}
        </div>

        {/* ── mobile layout ── */}
        <div className="md:hidden">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={image ? "px-7 pt-8 pb-5" : "flex h-[200px] flex-col justify-center px-7"}
          >
            <h1 className="font-display text-[28px] font-medium leading-[1.1] tracking-tight text-[#0a1b33]">
              {title}
            </h1>
            <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed text-[#64748b]">
              {subtitle}
            </p>
          </motion.div>

          {image && (
            <div className="relative aspect-[5/2] overflow-hidden border-t border-slate-200/70">
              <motion.img
                src={image.lg}
                srcSet={`${image.sm} ${image.smW}w, ${image.lg} ${image.lgW}w`}
                sizes="100vw"
                width={image.width}
                height={image.height}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: image.objectPosition ?? "50% 50%" }}
              />
            </div>
          )}
        </div>

      </section>
    </div>
  );
}
