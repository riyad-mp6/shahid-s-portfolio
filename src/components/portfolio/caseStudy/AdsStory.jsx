import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: EASE, delay: i * 0.06 },
});

function Section({ n, label, children }) {
  return (
    <section className="mt-14">
      <motion.div {...reveal()} className="flex items-center gap-3">
        <span className="font-mono text-xs text-blue-400">{n}</span>
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">{label}</h2>
        <span className="h-px flex-1 bg-blue-500/30" />
      </motion.div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function AdsStory({
  title,
  intro,
  hero,
  startingPoint,
  journey = [],
  groups = [],
  campaigns = [],
  cadence,
  steps = [],
  growth,
}) {
  return (
    <section className="relative overflow-hidden pt-28 pb-8 sm:pt-36">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <motion.h1
              {...reveal()}
              className="text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl"
            >
              {title}
            </motion.h1>
            <motion.p {...reveal(1)} className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              {intro}
            </motion.p>
          </div>

          <motion.div
            {...reveal(2)}
            className="rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-6 text-white shadow-[0_20px_60px_-20px_rgba(59,130,246,0.7)] sm:p-8"
          >
            <p className="text-5xl font-extrabold leading-none tracking-[-0.04em] sm:text-6xl">{hero.value}</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">{hero.label}</p>
            <p className="mt-5 border-t border-white/25 pt-4 text-sm font-semibold">{hero.sub}</p>
          </motion.div>
        </div>

        {/* 01 Starting point */}
        <Section n="01" label="Starting Point">
          <motion.p {...reveal()} className="max-w-3xl text-sm leading-relaxed text-white/70 sm:text-base">
            {startingPoint}
          </motion.p>
        </Section>

        {/* 02 Before -> After */}
        <Section n="02" label="Over 2+ Years">
          <div className="grid gap-3 md:grid-cols-2">
            {journey.map((j, i) => (
              <motion.div
                key={j.label}
                {...reveal(i)}
                className="rounded-2xl border border-blue-500/25 bg-blue-500/[0.06] p-5 sm:p-6"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">{j.label}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-xl font-bold text-white/35 line-through sm:text-2xl">{j.from}</span>
                  <span aria-hidden className="text-blue-400">→</span>
                  <span className="text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">{j.to}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* 03 Results, grouped */}
        <Section n="03" label="Results">
          <div className="grid gap-3 md:grid-cols-3">
            {groups.map((g, gi) => (
              <motion.div
                key={g.title}
                {...reveal(gi)}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-400">{g.title}</p>
                <div className="mt-3 divide-y divide-white/10">
                  {g.items.map((it) => (
                    <div key={it.label} className="flex items-baseline justify-between gap-3 py-2.5">
                      <span className="text-xs text-white/60 sm:text-sm">{it.label}</span>
                      <span className="text-sm font-bold text-white sm:text-base">{it.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* 04 Campaigns */}
        <Section n="04" label="Campaigns Managed">
          <div className="flex flex-wrap gap-2">
            {campaigns.map((c, i) => (
              <motion.span
                key={c}
                {...reveal(i)}
                className="rounded-full border border-blue-400/40 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-100 sm:text-sm"
              >
                {c}
              </motion.span>
            ))}
          </div>
          {cadence && <p className="mt-3 text-sm text-white/50">{cadence}</p>}
        </Section>

        {/* 05 How it grew */}
        <Section n="05" label="How It Grew">
          <div className="grid gap-3 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s}
                {...reveal(i)}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <span className="font-mono text-xs text-blue-400">0{i + 1}</span>
                <p className="mt-3 text-sm font-semibold text-white sm:text-base">{s}</p>
              </motion.div>
            ))}
          </div>
          <motion.p {...reveal()} className="mt-5 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">
            {growth}
          </motion.p>
        </Section>
      </div>
    </section>
  );
}