export default function Home() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Tech Stack", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  const skills = [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
  ];

  const featuredProject = {
    name: "Wanderlust",
    tagline: "A Full Stack Travel Platform Inspired by Airbnb",
    description:
      "Wanderlust is a modern travel platform designed to inspire and guide travelers through expert recommendations, hidden gems, and unforgettable travel experiences. The platform allows users to explore destinations, discover unique stays, and plan memorable adventures, creating a travel experience where every destination feels like home.",
    architecture:
      "Built using MVC (Model-View-Controller) architecture for better scalability and maintainability.",
    github: "https://github.com/SuhaniSingh-itsme/MajorProject-Wanderlust",
    techStack: [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Passport.js",
      "EJS",
      "Cloudinary",
      "Mapbox",
    ],
  };

  const achievements = [
    {
      title: "Red Hat Academy Learner",
      description:
        "Became a part of the Red Hat Academy after attending a 3-day session on Getting Started with Linux Fundamentals.",
    },
    {
      title: "AWS Community Showcase",
      description:
        "Showcased a project at AWS Student Community Day Ahmedabad.",
    },
    {
      title: "TechPrint Hackathon Participant",
      description:
        "Participated in TechPrint, a 6-hour intensive grind hackathon focused on innovation and problem-solving.",
    },
    {
      title: "Autonomous Hackathon Selection",
      description:
        "Selected for the Autonomous Hackathon, where I had the opportunity to build a real-world solution in a collaborative environment.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07050f] text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute -top-24 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[110px]" />
        <div className="animate-float absolute bottom-0 left-[-4rem] h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[100px] [animation-delay:-2s]" />
        <div className="animate-float absolute right-[-3rem] top-1/3 h-80 w-80 rounded-full bg-pink-500/20 blur-[110px] [animation-delay:-4s]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080512]/65 backdrop-blur-2xl">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-semibold tracking-tight text-white">
            DEV<span className="text-fuchsia-400">.PORTFOLIO</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="transition duration-300 hover:text-fuchsia-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-full border border-fuchsia-300/40 bg-fuchsia-400/10 px-4 py-2 text-sm font-medium text-fuchsia-200 transition duration-300 hover:bg-fuchsia-300/20"
          >
            Let&apos;s Talk
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-16 md:pt-24">
        <section className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="space-y-8 md:space-y-10">
            <p className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.18em] text-fuchsia-200/90 backdrop-blur-xl">
              Premium Developer Portfolio
            </p>
            <div className="space-y-5">
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                <span className="animate-name-reveal name-gradient inline-block pb-3 sm:pb-4">
                  Suhani Singh
                </span>
              </h1>
              <p className="animate-tagline-reveal text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl md:text-4xl">
                <span className="bg-gradient-to-r from-zinc-100 via-fuchsia-100 to-violet-200 bg-clip-text text-transparent">
                  Learn. Innovate. Build.
                </span>
              </p>
            </div>
            <p className="max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
              Specializing in MERN stack technologies to build scalable and
              innovative digital products.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(236,72,153,0.35)]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-lg transition duration-300 hover:border-fuchsia-200/40 hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="glass-card section-fade neon-hover relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/20 via-violet-500/10 to-pink-500/15" />
            <div className="relative space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                Current Focus
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Crafting scalable product interfaces
              </h2>
              <p className="text-sm leading-7 text-zinc-300">
                Specializing in MERN stack technologies to build scalable and
                innovative digital products.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 section-fade">
          <div className="glass-card neon-hover rounded-3xl p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-white">About</h2>
            <p className="mt-4 max-w-3xl text-zinc-300 leading-7">
              I&apos;m a full stack developer passionate about creating premium,
              intuitive experiences on the web. I combine product thinking, robust
              engineering, and modern visual aesthetics to deliver websites that feel
              fast, polished, and purposeful.
            </p>
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 section-fade">
          <h2 className="text-3xl font-semibold tracking-tight text-white">
            Tech Stack
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="glass-card neon-hover rounded-2xl border border-white/10 px-4 py-4 text-center text-sm font-medium text-zinc-100 transition duration-300"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 section-fade">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-tight text-white">Projects</h2>
            <p className="text-sm text-zinc-400">Featured build</p>
          </div>
          <div className="mt-6">
            <article className="project-feature glass-card neon-hover rounded-3xl border border-white/10 p-7 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="featured-chip rounded-full border border-fuchsia-300/50 bg-fuchsia-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-fuchsia-100">
                  Featured Project
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                  Full Stack
                </span>
              </div>

              <div className="grid gap-7 lg:grid-cols-[1.35fr_1fr]">
                <div>
                  <h3 className="text-3xl font-semibold tracking-tight text-white">
                    {featuredProject.name}
                  </h3>
                  <p className="mt-2 text-base font-medium text-fuchsia-200">
                    {featuredProject.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-zinc-300 sm:text-base">
                    {featuredProject.description}
                  </p>
                  <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-zinc-200">
                    <span className="font-semibold text-violet-200">Architecture:</span>{" "}
                    {featuredProject.architecture}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 px-5 py-2.5 text-sm font-semibold text-fuchsia-100 transition duration-300 hover:bg-fuchsia-300/20"
                    >
                      GitHub Repository
                    </a>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">
                    Tech Stack
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {featuredProject.techStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-fuchsia-300/30 bg-fuchsia-400/10 px-3 py-1.5 text-xs font-medium text-fuchsia-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="achievements" className="scroll-mt-24 section-fade">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Achievements
            </h2>
            <p className="mt-2 text-zinc-400">
              Milestones that shaped my learning and growth journey.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((achievement, index) => (
              <article
                key={achievement.title}
                className="glass-card neon-hover achievement-card rounded-3xl border border-white/10 p-6"
                style={{ animationDelay: `${index * 140}ms` }}
              >
                <div className="mb-4 inline-flex rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 p-2">
                  <svg
                    className="h-5 w-5 text-fuchsia-200"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.8 7.2 18l.9-5.4L4.2 8.7l5.4-.8L12 3z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white">{achievement.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-300">
                  {achievement.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 section-fade">
          <div className="glass-card neon-hover rounded-3xl p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-white">Contact</h2>
            <p className="mt-3 text-zinc-300">
              Have a project in mind? Let&apos;s build something exceptional.
            </p>
            <form className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-fuchsia-300/60"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-fuchsia-300/60"
              />
              <textarea
                placeholder="Tell me about your project..."
                className="sm:col-span-2 min-h-32 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-fuchsia-300/60"
              />
              <button
                type="submit"
                className="sm:col-span-2 w-full rounded-xl bg-gradient-to-r from-fuchsia-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:brightness-110"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <p className="footer-signature text-center text-sm text-zinc-400">
          Crafted with <span className="mx-1 text-fuchsia-300">❤</span> by Suhani
        </p>
      </footer>

      <div className="fixed bottom-5 right-5 rounded-full border border-white/15 bg-[#13091f]/75 p-2 text-xs text-zinc-300 backdrop-blur-xl md:hidden">
        <div className="flex gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-full px-2 py-1 transition hover:text-fuchsia-200"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
