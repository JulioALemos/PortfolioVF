import Image from "next/image";

export default function HomePage() {
  return (
    <section className="min-h-[calc(100dvh-250px)] flex items-center">
      <h1>ola</h1>

      <div className="container">
        <div className="grid items-center md:grid-cols-2 md:justify-items-center gap-12 md:gap-20">
          {/* LEFT: photo column with fixed width at md+ */}
          <div className="justify-self-center md:w-[420px]">
            <div className="relative size-[260px] md:size-[420px] rounded-full overflow-hidden shadow-xl ring-1 ring-slate-200/70 dark:ring-white/10 md:translate-x-4">


          {/* Light-mode image */}
          <Image
            src="/assets/foto.png"
            alt="Julio Lemos"
            fill
            priority
            sizes="(min-width: 768px) 420px, 260px"
            quality={90}
            className="
              block dark:hidden
              object-cover
              blur-[0.70px] brightness-[1.18] contrast-[0.92] saturate-[1.12]
            "
          />

          {/* Dark-mode image (different tuning) */}
          <Image
            src="/assets/foto.png"
            alt="Julio Lemos"
            fill
            sizes="(min-width: 768px) 420px, 260px"
            quality={90}
            className="
              hidden dark:block
              object-cover
              blur-[0.70px] brightness-[0.92] contrast-[1.06] saturate-[1.04]
            "
          />
        </div>
        </div>

        <div className="flex flex-col items-center text-center md:w-[420px] md:justify-self-center">

          <p className="font-display text-slate-500 dark:text-slate-400 text-xl md:text-2xl">
            Hello, I&apos;m
          </p>
          <h1 className="font-display font-extrabold leading-tight text-5xl md:text-7xl">
            Julio Lemos
          </h1>
          <p className="mt-3 font-display font-semibold text-2xl md:text-[28px] text-neutral-500 dark:text-slate-300">
            Software Engineer &amp; Accountant
          </p>

          <div className="mt-6">
            <a
              href="/assets/julio-lemos-cv.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full
                         bg-emerald-50/30 dark:bg-emerald-400/10
                         text-emerald-800/90 dark:text-emerald-300
                         border border-emerald-100 dark:border-emerald-500/20
                         px-6 py-2.5 text-sm md:text-base font-bold shadow-sm
                         hover:bg-emerald-50/60 dark:hover:bg-emerald-400/20
                         focus:outline-none focus:ring-2
                         focus:ring-emerald-200/50 dark:focus:ring-emerald-500/40 transition"
            >
              Download CV
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <a href="https://www.linkedin.com/in/juliolemosacc/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-block">
              <Image src="/assets/linkedin.png" alt="" width={28} height={28} className="block rounded-full hover:opacity-80 transition" />
            </a>
            <a href="https://github.com/JulioALemos" target="_blank" rel="noreferrer" aria-label="GitHub" className="inline-block">
              <Image src="/assets/github.png" alt="" width={35} height={35} className="block rounded-full hover:opacity-80 transition" />
            </a>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}
