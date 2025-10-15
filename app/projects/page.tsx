export default function ProjectsPage() {
  const cards = [
    { title: "CS220 - Portfolio", img: "/assets/project1.png", code: "https://github.com/JulioALemos/julioalemos.github.io", live: "https://portfolio-nine-delta-onoq0qshng.vercel.app/" },
    { title: "PlanPlal - website", img: "/assets/project2.png", code: "https://github.com/JulioALemos/planpal-website", live: "https://planpal-website.vercel.app/" },
    { title: "Project Three", img: "/assets/project3.png", live: "#" },
  ];

  return (
    <section>
      <p className="font-display text-center uppercase tracking-wider text-sm text-slate-500 dark:text-slate-400">Browse My Recent</p><br/>
      <h1 className="font-display text-4xl md:text-5xl font-extrabold text-center mt-1">Projects</h1>

      <div className="mt-10 grid lg:grid-cols-3 gap-6">
        {cards.map((c) => (
          <article
            key={c.title}
            className="rounded-[2rem] border border-sky-200 shadow-sm p-6 bg-sky-50 dark:bg-sky-900/60 dark:border-sky-700"
          >
            <div className="aspect-[16/9] rounded-[1.25rem] overflow-hidden border border-sky-200 dark:border-sky-800 bg-white">
              <img src={c.img} alt="" className="h-full w-full object-contain" />
            </div>

            <h3 className="text-center font-display text-2xl mt-5">{c.title}</h3>

            <div className="mt-4 flex justify-center gap-4">
              {c.code && (
                <a
                  href={c.code}
                  className="rounded-full border border-sky-300 dark:border-sky-600 bg-white text-slate-900 px-4 py-2 text-sm shadow-sm hover:shadow-md dark:bg-white dark:text-slate-900"
                  target="_blank"
                  rel="noreferrer"
                >
                  Github
                </a>
              )}
              {c.live && (
                <a
                  href={c.live}
                  className="rounded-full border border-sky-300 dark:border-sky-600 bg-white text-slate-900 px-4 py-2 text-sm shadow-sm hover:shadow-md dark:bg-white dark:text-slate-900"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
