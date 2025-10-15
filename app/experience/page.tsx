export default function ExperiencePage() {
  const left = [
    ["TypeScript", "Intermediate"],
    ["React / Next.js", "Intermediate"],
    ["Tailwind CSS", "Experienced"],
    ["Java", "Intermediate"],
    ["JavaScript", "Basic"],
    ["Video/Photo Editing", "Intermediate"],
  ];
  const right = [
    ["Languages", "English & Portuguese"],
    ["Microsoft Office", "Experienced"],
    ["Git", "Intermediate"],
    ["Accounting", "Experienced"],
  ];

  return (
    <section>
      <br/><p className="font-display text-center uppercase tracking-wider text-sm text-slate-500 dark:text-slate-400">Explore My</p><br/>
      <h1 className="font-display text-4xl md:text-5xl font-extrabold text-center mt-1">Experience</h1><br/>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {[left, right].map((group, i) => (
          <div
            key={i}
            className="rounded-[2rem] border border-sky-200 shadow-sm p-8
             bg-sky-50 dark:bg-sky-900/60 dark:border-sky-700"
            >
            <h2 className="font-display text-2xl text-center mb-6">
              {i === 0 ? "Software Engineering" : "Other Skills"}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 list-none">
              {group.map(([skill, level]) => (
                <li key={skill} className="flex items-start gap-3">
                  <span className="mt-0.5">✅</span>
                  <div>
                    <div className="font-semibold">{skill}</div>
                    <div className="text-slate-600 dark:text-slate-300 text-sm">{level}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
