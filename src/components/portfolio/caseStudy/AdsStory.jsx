import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease: EASE, delay: i * 0.08 },
});

function Label({ n, children }) {
  return (
    <motion.div {...reveal()} className="flex items-center gap-3">
      <span className="font-mono text-xs text-blue-400">{n}</span>
      <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">{children}</h2>
      <span className="h-px flex-1 bg-blue-500/30" />
    </motion.div>
  );
}

export default function AdsStory({ badge = "Google Ads · Case Study", title, intro, hero, journey = [], stats = [], steps = [] }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-8 sm:pt-40">
      {/* Glow behind the number */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 h-[28rem] w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        {/* HERO: one column, top to bottom */}
        <div className="flex flex-col items-center text-center">
          <motion.span
            {...reveal()}
            className="rounded-full border border-blue-400/40 bg-blue-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-200"
          >
            {badge}
          </motion.span>

          <motion.p
            {...reveal(1)}
            className="mt-8 bg-gradient-to-b from-white via-blue-200 to-blue-600 bg-clip-text text-6xl font-extrabold leading-none tracking-[-0.06em] text-transparent sm:text-[7rem]"
          >
            {hero.value}
          </motion.p>
          <motion.p {...reveal(2)} className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            {hero.label}
          </motion.p>
          <motion.p {...reveal(3)} className="mt-1 text-sm font-semibold text-blue-300">
            {hero.sub}
          </motion.p>

          <motion.span {...reveal(4)} aria-hidden className="mt-10 block h-12 w-px bg-gradient-to-b from-blue-500 to-transparent" />

          <motion.h1
            {...reveal(5)}
            className="mt-6 max-w-3xl text-2xl font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl"
          >
            {title}
          </motion.h1>
          <motion.p {...reveal(6)} className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
            {intro}
          </motion.p>
        </div>

        {/* 01 Before -> After */}
        <section className="mt-16">
          <Label n="01">Before → After</Label>
          <div className="mt-3 grid gap-x-10 sm:grid-cols-2">
            {journey.map((j, i) => (
              <motion.div
                key={j.label}
                {...reveal(i)}
                className="flex items-center justify-between gap-4 border-b border-white/10 py-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">{j.label}</p>
                <p className="flex items-baseline gap-2 text-sm">
                  <span className="text-white/30 line-through">{j.from}</span>
                  <span aria-hidden className="text-blue-400">→</span>
                  <span className="text-lg font-bold text-white sm:text-xl">{j.to}</span>
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 02 Key Numbers */}
        <section className="mt-16">
          <Label n="02">Key Numbers</Label>
          <div className="mt-3 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
            {stats.map((s) => (
              <motion.div key={s.label} {...reveal(0)} className="border-b border-white/10 py-4">
                <p className="text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">{s.value}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 03 How It Grew */}
        <section className="mt-16">
          <Label n="03">How It Grew</Label>
          <ol className="relative mt-6 ml-1.5 border-l border-blue-500/40">
            {steps.map((s, i) => (
              <motion.li key={s} {...reveal(i)} className="relative pb-6 pl-7 last:pb-0">
                <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
                <span className="font-mono text-[11px] text-blue-400">Step 0{i + 1}</span>
                <p className="mt-0.5 text-base font-semibold text-white sm:text-lg">{s}</p>
              </motion.li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}