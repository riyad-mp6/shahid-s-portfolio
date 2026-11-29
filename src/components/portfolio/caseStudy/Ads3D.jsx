import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X, Maximize2 } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

export default function Ads3D({ title = "Screenshots", images = [] }) {
  const shown = images.filter((img) => img.src);
  const [open, setOpen] = useState(null); // index or null

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + shown.length) % shown.length)),
    [shown.length]
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % shown.length)),
    [shown.length]
  );

  // Keyboard + scroll lock while open
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, prev, next]);

  if (shown.length === 0) return null;

  return (
    <section className="relative py-10 sm:py-16">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-white"
        >
          {title}
          <span className="h-px flex-1 bg-blue-500/30" />
        </motion.h2>

        {/* Thumbnail grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {shown.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open screenshot ${i + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
              className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-neutral-950 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_20px_50px_-20px_rgba(59,130,246,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <img
                src={img.src}
                alt={img.alt || `Google Ads screenshot ${i + 1}`}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-blue-950/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-black">
                  <Maximize2 className="h-3.5 w-3.5" />
                  View
                </span>
              </span>
            </motion.button>
          ))}
        </div>
        <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-white/40">
          Click a screenshot to enlarge
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-10"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white hover:text-black sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {shown.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white hover:text-black sm:left-6"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white hover:text-black sm:right-6"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={shown[open].src}
                src={shown[open].src}
                alt={shown[open].alt || `Google Ads screenshot ${open + 1}`}
                draggable={false}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="max-h-full max-w-full rounded-lg object-contain shadow-[0_30px_100px_-20px_rgba(37,99,235,0.6)]"
              />
            </AnimatePresence>

            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-white/60">
              {open + 1} / {shown.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}