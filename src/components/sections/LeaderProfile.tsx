import { motion, useReducedMotion } from "motion/react";
import { type Leader, leaders, leaderFact } from "../../data/leadership";
import { Section } from "../ui/Section";
import { PanelMotif } from "../ui/PanelMotif";
import { type as t } from "../../lib/design";
import { cn } from "../../lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Individual leader profile card.
 *
 * Layout: portrait stage on LEFT, text on RIGHT — unless `reverse` is set,
 * in which case text is on the LEFT and portrait on the RIGHT at xl+.
 * On mobile/tablet (< xl) both always stack: portrait on top, text below.
 *
 * The portrait stage uses an ink background with a panel-blue radial glow.
 * The figure's head breaks above the stage's top edge by ~40px at xl.
 * PanelMotif appears behind the figure; mirrored (scaleX −1) when reverse.
 *
 * Signature breakout engages at xl (not lg) — at 1024px the bio is too tall
 * for the head to clear the panel top cleanly in a two-column layout.
 */
function LeaderCard({
  leader,
  reverse = false,
}: {
  leader: Leader;
  reverse?: boolean;
}) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  // Grid column widths: portrait is narrower (0.82fr), text is wider (1fr).
  // When reversed, the physical column order stays [portrait, text] in DOM
  // for correct mobile stacking; CSS order swaps them visually at xl.
  const gridCols = reverse
    ? "xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]"
    : "xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]";

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(
        "relative grid overflow-visible rounded-[48px] border border-slate-200/60 bg-surface-raised shadow-[0_24px_60px_-24px_rgba(10,27,51,0.06)]",
        gridCols,
      )}
    >
      {/* PORTRAIT STAGE — dark, panel-blue glow, cropped motif.
          First in DOM so it appears on top when stacked on mobile.
          xl:order-2 moves it to the right column when reversed. */}
      <motion.div
        variants={item}
        className={cn(
          "relative mx-auto w-full max-w-[400px] px-3 pt-14 xl:mx-0 xl:max-w-none xl:px-0 xl:pt-0",
          reverse && "xl:order-2",
        )}
      >
        <div className="relative h-[280px] sm:h-[320px] xl:h-full xl:min-h-[540px]">
          <div
            className={cn(
              "absolute inset-0 overflow-hidden bg-ink",
              // Mobile: rounded all round. Desktop: square on the internal edge
              // so the stage meets the panel border cleanly.
              "rounded-[36px] xl:rounded-[48px]",
              reverse ? "xl:rounded-l-none" : "xl:rounded-r-none",
            )}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(58% 48% at 50% 60%, rgba(46,134,171,0.32), rgba(46,134,171,0) 72%)",
              }}
            />
            {/* PanelMotif: mirrored for the reversed profile.
                Budget: Leadership section counts as ONE appearance — this motif
                is used twice within that one section (once per profile, mirrored). */}
            <PanelMotif
              outline
              className={cn(
                "absolute left-1/2 top-[56%] w-[150%] -translate-x-1/2 -translate-y-1/2 opacity-[0.6]",
                reverse && "[transform:translateX(-50%)_translateY(-50%)_scaleX(-1)]",
              )}
            />
          </div>

          {/* Cut-out: stands on bottom edge, head breaks above stage top. */}
          <img
            src={leader.image.src}
            srcSet={`${leader.image.srcSmall} 480w, ${leader.image.src} 800w`}
            sizes="(min-width:1280px) 520px, 90vw"
            width={800}
            height={leader.id === "dharmendra-negi" ? 917 : 1104}
            alt={leader.image.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute bottom-0 left-1/2 z-10 h-[320px] w-auto max-w-full -translate-x-1/2 object-contain object-bottom sm:h-[364px] xl:h-[calc(100%+40px)]"
          />
        </div>
      </motion.div>

      {/* TEXT COLUMN — raised white surface.
          xl:order-1 keeps it in the left column when reversed. */}
      <motion.div
        variants={container}
        className={cn(
          "flex flex-col gap-6 px-7 py-9 md:px-10 xl:px-12 xl:py-12",
          reverse && "xl:order-1",
        )}
      >
        <motion.div variants={item}>
          <h3 className="font-display text-[36px] md:text-[48px] font-medium leading-[1.05] tracking-tight text-ink">
            {leader.honorific} {leader.name}
          </h3>
          <div className="mt-4 flex items-center gap-3">
            <span className="h-px w-8 shrink-0 bg-solar-amber" aria-hidden="true" />
            <p className="font-sans text-[13px] text-ink-muted">
              {leader.role} · {leader.company}
            </p>
          </div>
        </motion.div>

        <motion.div variants={item} className="flex max-w-[60ch] flex-col gap-4">
          {leader.bio.map((paragraph, i) => (
            <p key={i} className={cn(t.body, "leading-relaxed")}>
              {paragraph}
            </p>
          ))}
        </motion.div>

        <motion.dl variants={item} className="flex flex-col">
          <div className="flex gap-4 border-t border-[var(--hairline)] py-4">
            <dt className={cn(t.figureLabel, "w-[120px] shrink-0 pt-0.5")}>Remit</dt>
            <dd className="font-sans text-[14px] leading-relaxed text-ink">{leader.remit}</dd>
          </div>
          <div className="flex gap-4 border-t border-[var(--hairline)] py-4">
            <dt className={cn(t.figureLabel, "w-[120px] shrink-0 pt-1.5")}>Drives</dt>
            <dd className="flex flex-wrap gap-2">
              {leader.drives.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-[var(--hairline)] bg-surface px-3 py-1 text-[12px] font-medium text-ink"
                >
                  {d}
                </span>
              ))}
            </dd>
          </div>

          {leader.honours && leader.honours.length > 0 && (
            <div className="flex gap-4 border-t border-[var(--hairline)] py-4">
              <dt className={cn(t.figureLabel, "w-[120px] shrink-0 pt-1.5")}>Honours</dt>
              <dd className="flex flex-wrap gap-2">
                {leader.honours.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-[var(--hairline)] bg-surface px-3 py-1 text-[12px] font-medium text-ink"
                  >
                    {h}
                  </span>
                ))}
              </dd>
            </div>
          )}
        </motion.dl>

        <motion.p
          variants={item}
          className="tnum border-t border-[var(--hairline)] pt-5 font-sans text-[13px] text-ink-muted"
        >
          {leaderFact(leader)}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

/**
 * Leadership section — renders all leaders as a deliberate pair inside a
 * single section with one "Leadership" eyebrow. Profiles animate independently
 * as they scroll into view.
 */
export function LeadershipSection() {
  return (
    <Section id="leadership" eyebrow="Leadership">
      <div className="flex flex-col gap-16 md:gap-24">
        {leaders.map((leader, i) => (
          <LeaderCard key={leader.id} leader={leader} reverse={i % 2 !== 0} />
        ))}
      </div>
    </Section>
  );
}
