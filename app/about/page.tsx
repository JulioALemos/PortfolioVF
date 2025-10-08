export default function AboutPage() {
  return (
    <section>
      <p className="font-display text-center uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Get To Know More
      </p>
      <h1 className="font-display text-center text-5xl md:text-6xl font-extrabold mt-2">
        About Me
      </h1>

      <div className="mt-12 md:mt-16 grid gap-8 md:gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <article
            className="rounded-[1.5rem] border border-gray-200 dark:border-gray-800
                       bg-white dark:bg-gray-900 p-6 text-center shadow-sm
                       min-h-[180px] flex flex-col items-center justify-center"
          >
            <div className="text-xl md:text-2xl">🏅</div>
            <h3 className="mt-2 font-display text-lg font-semibold">Experience</h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs mt-1">
              1.5+ years <br /> Software Engineering
            </p>
          </article>

          <figure className="w-full rounded-[2rem] overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm">
            <img
              src="/assets/foto2.png"
              alt="Profile picture"
              className="block w-full h-auto object-cover grayscale contrast-110 brightness-105"
              loading="eager"
            />
          </figure>
        </div>

        <div className="flex flex-col gap-6">
          <article
            className="rounded-[1.5rem] border border-gray-200 dark:border-gray-800
                       bg-white dark:bg-gray-900 p-6 text-center shadow-sm
                       min-h-[180px] flex flex-col items-center justify-center"
          >
            <div className="text-xl md:text-2xl">🎓</div>
            <h3 className="mt-2 font-display text-lg font-semibold">Education</h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs mt-1">
              B.Sc. Software Engineering <br /> B.As. Accounting <br /> JD, UFU (Brazil)
            </p>
          </article>

          <div className="max-w-[820px] space-y-5 font-display text-slate-700 dark:text-slate-300 text-[15px] md:text-[16px] leading-8">
            <p>
              I began my academic journey in law, earning my JD at the Federal University of Uberlândia (UFU), Brazil.
              That experience trained me to think critically, analyze complex issues, and navigate challenges with
              structure and integrity. Later, I expanded my expertise into business by completing a Bachelor of
              Accounting at Ensign College, Utah, where I developed strong skills in finance, problem-solving, and
              organizational strategy. Together, these fields gave me a solid foundation for understanding both the
              legal and financial aspects of decision-making.
            </p>
            <p>
              Currently, I am pursuing a B.Sc. in Software Engineering, bringing technology into my multidisciplinary
              path. I am passionate about integrating law, business, and technology to create innovative solutions that
              are not only practical but also ethical and sustainable. By blending these areas, I aim to approach
              projects with a holistic perspective, bridging technical innovation with accountability and real-world
              impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
