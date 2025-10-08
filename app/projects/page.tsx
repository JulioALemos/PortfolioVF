export default function ProjectsPage() {
  const cards = [
    { title: "Project One", img: "/assets/project1.jpg", code: "#", live: "#" },
    { title: "Project Two", img: "/assets/project2.jpg", code: "#", live: "#" },
    { title: "Project Three", img: "/assets/project3.jpg", live: "#" },
  ];

  return (
    <section>
      <p className="text-center uppercase tracking-wider text-sm text-slate-500 dark:text-slate-400">Browse My Recent</p>
      <h1 className="font-display text-4xl md:text-5xl font-extrabold text-center mt-1">Projects</h1>

      <div className="mt-10 grid lg:grid-cols-3 gap-6">
        {cards.map((c) => (
          <article
            key={c.title}
            className="rounded-[2rem] border border-gray-200 dark:border-gray-800
                       shadow-sm p-6 bg-white dark:bg-gray-900"
          >
            <div className="aspect-[16/11] rounded-[1.25rem] overflow-hidden border border-gray-200 dark:border-gray-800">
              <img src={c.img} alt="" className="h-full w-full object-cover" />
            </div>

            <h3 className="text-center font-display text-2xl mt-5">{c.title}</h3>

            <div className="mt-4 flex justify-center gap-4">
              {c.code && (
                <a
                  href={c.code}
                  className="rounded-full border border-gray-300 dark:border-gray-700
                             px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-gray-800"
                  target="_blank"
                  rel="noreferrer"
                >
                  Github
                </a>
              )}
              {c.live && (
                <a
                  href={c.live}
                  className="rounded-full border border-gray-300 dark:border-gray-700
                             px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-gray-800"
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
