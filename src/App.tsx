import { useState } from "react";
import {
  Mail,
  Phone,
  Menu,
  X,
  MapPin,
  Briefcase,
  FolderGit2,
  Wrench,
  GraduationCap,
  Send,
  ChevronRight,
} from "lucide-react";
import { profile, experience, projects, skills, education } from "./data";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.11-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-lg font-bold tracking-tight text-white">
          NM<span className="text-accent">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-slate-300"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-line bg-ink px-6 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-slate-300 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 px-6">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute top-40 -left-40 h-96 w-96 rounded-full bg-accent-2/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <p className="text-accent-2 text-sm font-semibold tracking-widest uppercase mb-4">
          Hi, I'm
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
          {profile.name}
        </h1>
        <h2 className="mt-4 text-2xl md:text-3xl font-semibold bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
          {profile.role}
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed">
          {profile.tagline}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} className="text-accent" /> Bengaluru, India
          </span>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <Mail size={16} className="text-accent" /> {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <Phone size={16} className="text-accent" /> {profile.phone}
          </a>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            View Projects <ChevronRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-sm font-semibold text-slate-200 hover:border-accent hover:text-white transition-colors"
          >
            Get in Touch
          </a>
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-line p-3 text-slate-300 hover:border-accent hover:text-white transition-colors"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-line p-3 text-slate-300 hover:border-accent hover:text-white transition-colors"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
        {icon}
      </span>
      <h2 className="text-3xl font-bold text-white">{title}</h2>
      <div className="h-px flex-1 bg-line ml-4" />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading icon={<Briefcase size={20} />} title="About Me" />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl border border-line bg-panel p-8">
            <p className="text-slate-300 leading-relaxed">{profile.summary}</p>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-8 flex flex-col gap-4">
            <h3 className="text-white font-semibold">Quick Info</h3>
            <div className="text-sm text-slate-400 space-y-3">
              <p><span className="text-slate-500">Role:</span> {profile.role}</p>
              <p><span className="text-slate-500">Experience:</span> 1+ years</p>
              <p><span className="text-slate-500">Focus:</span> Full-Stack & AI-powered apps</p>
              <p><span className="text-slate-500">Location:</span> Bengaluru, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="px-6 py-20 bg-panel/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading icon={<Briefcase size={20} />} title="Experience" />
        <div className="space-y-8">
          {experience.map((job) => (
            <article
              key={job.company}
              className="rounded-2xl border border-line bg-panel p-8 hover:border-accent/50 transition-colors"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{job.role}</h3>
                  <p className="text-accent font-medium">{job.company}</p>
                </div>
                <div className="text-right text-sm text-slate-400">
                  <p>{job.period}</p>
                  <p className="flex items-center gap-1 justify-end mt-1">
                    <MapPin size={13} /> {job.location}
                  </p>
                </div>
              </div>
              <ul className="space-y-2">
                {job.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                    <ChevronRight size={16} className="mt-0.5 shrink-0 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading icon={<FolderGit2 size={20} />} title="Projects" />
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.name}
              className="rounded-2xl border border-line bg-panel p-8 flex flex-col hover:border-accent/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-white">{p.name}</h3>
                <span className="text-xs font-medium rounded-full bg-accent/15 text-accent px-3 py-1">
                  {p.tag}
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-4">{p.description}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {p.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                    <ChevronRight size={16} className="mt-0.5 shrink-0 text-accent-2" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs rounded-md border border-line bg-panel-2 px-2.5 py-1 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="px-6 py-20 bg-panel/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading icon={<Wrench size={20} />} title="Skills" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-line bg-panel p-6"
            >
              <h3 className="text-white font-semibold mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs rounded-full bg-panel-2 border border-line px-3 py-1.5 text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading icon={<GraduationCap size={20} />} title="Education" />
        <div className="rounded-2xl border border-line bg-panel p-8 max-w-3xl">
          <h3 className="text-xl font-bold text-white">{education.degree}</h3>
          <p className="text-accent font-medium mt-1">{education.institution}</p>
          <div className="mt-4 flex flex-wrap gap-6 text-sm text-slate-400">
            <span>{education.period}</span>
            <span className="text-accent-2 font-medium">{education.cgpa}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 py-20 bg-panel/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading icon={<Send size={20} />} title="Contact" />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-line bg-panel p-8 space-y-5">
            <h3 className="text-white font-semibold text-lg">Let's work together</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              I'm open to full-stack engineering roles and AI-powered product
              development opportunities. Reach out via email or LinkedIn.
            </p>
            <div className="space-y-3 text-sm">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                <Mail size={16} className="text-accent" /> {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                <Phone size={16} className="text-accent" /> {profile.phone}
              </a>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm text-slate-300 hover:border-accent hover:text-white transition-colors"
              >
                <GithubIcon size={16} /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm text-slate-300 hover:border-accent hover:text-white transition-colors"
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-8 flex items-center justify-center">
            <p className="text-slate-500 text-sm text-center">
              Email me directly at{" "}
              <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
                {profile.email}
              </a>{" "}
              — I typically respond within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with React, TypeScript & Tailwind CSS</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-slate-200 antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
