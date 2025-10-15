import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="min-h-0">
      <div className="container">
        {/* Intro */}
        <header className="mb-8 md:mb-12">
          <p className="font-display text-center uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Get in touch
          </p>
          <h1 className="font-display text-center text-4xl md:text-5xl font-extrabold mt-1 text-slate-600 dark:text-gray-300">
            Contact Me
          </h1> <br/>
          <p className="font-display text-center mt-3 text-slate-600 dark:text-slate-300">
            Have a project or question? Send a message—I usually reply within 24–48 hours.
          </p>
        </header>

        {/* Layout */}
        <div className="grid gap-6 md:gap-8 md:grid-cols-[minmax(0,1fr),380px]">
          {/* Left: form */}
          <ContactForm />

          {/* Right: direct contact card */}
          <aside className="rounded-2xl border border-slate-200 bg-slate-100 p-6 shadow-sm
                            dark:border-gray-800 dark:bg-gray-900">
            <h2 className="font-semibold text-lg">Direct contact</h2>
            <ul className="mt-4 space-y-3 text-slate-700 dark:text-slate-300">
              <li>
                <a className="inline-flex items-center gap-2 hover:opacity-80"
                   href="mailto:julioantlemos@yahoo.com.br">
                  <img src="/assets/email.png" alt="" className="size-5" />
                  julioantlemos@yahoo.com.br
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-2 hover:opacity-80"
                   href="https://www.linkedin.com/in/juliolemosacc/" target="_blank" rel="noreferrer">
                  <img src="/assets/linkedin.png" alt="" className="size-5" />
                  LinkedIn
                </a>
              </li>
              <li className="pt-2 text-sm text-slate-500 dark:text-slate-400">
                Based in Salt Lake City, UT (open to remote)
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
