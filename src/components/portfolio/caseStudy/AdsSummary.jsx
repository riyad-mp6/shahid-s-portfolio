import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: EASE, delay: i * 0.04 },
});

export default function AdsSummary({ title, text, items = [] }) {
  return (
    <section className="relative py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {title && (
          <motion.h2
            {...reveal()}
            className="text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-sm"
          >
            {title}
          </motion.h2>
        )}

        {text && (
          <motion.p
            {...reveal(1)}
            className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {text}
          </motion.p>
        )}

        {items.length > 0 && (
          <ul className="mt-4 grid max-w-4xl gap-x-10 sm:grid-cols-2">
            {items.map((item, i) => (
              <motion.li
                key={item}
                {...reveal(i)}
                className="flex items-start gap-3 border-b border-border py-2.5 text-sm text-white"
              >
                <span aria-hidden className="mt-0.5 text-white/60">✓</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}