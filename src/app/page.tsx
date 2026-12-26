import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { roles, education, skills } from "@/data/resume";
import { Navigation, Spotlight } from "./portfolio-interactions";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#0f172a] text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900">
      <Spotlight />
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <header className="portfolio-header lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl"><a href="#top">Afifi</a></h1>
              <p className="mt-3 text-lg font-medium text-slate-200 sm:text-xl">Developer portfolio</p>
              <p className="mt-4 max-w-xs leading-normal">Ideas, built for the real world.</p>
              <Navigation />
            </div>
            <ul className="mt-8 flex items-center gap-5" aria-label="Social links">
              <li><a className="social-link" href="https://github.com/yasuda00" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a></li>
            </ul>
          </header>
          <main id="main" tabIndex={-1} className="pt-24 lg:w-[52%] lg:py-24">
            <section id="about" className="portfolio-section mb-16 md:mb-24 lg:mb-36" aria-labelledby="about-heading">
              <h2 id="about-heading" className="section-heading">About</h2>
              <div className="space-y-4">
                <p>I build full-stack web applications — Next.js, Vue, Laravel, PostgreSQL — and I care most about the part after launch: correct edge cases, safe retries, and interfaces people can use without instructions.</p>
                <p>Before writing software full time, I spent a year on the commercial side at GITN Sdn Berhad, coordinating vendors and reviewing scope and quotations for enterprise and government clients. That is where I picked up the habit of pinning down requirements before building, and of questioning a number until it holds up.</p>
                <p>I studied Netcentric Computing at UiTM Jasin, where my final year project aggregated ratings and reviews from IMDb, Rotten Tomatoes, and Letterboxd into a single Laravel application.</p>
                <ul className="flex flex-wrap gap-2 pt-2" aria-label="Toolkit">{skills.map((skill) => <li key={skill} className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">{skill}</li>)}</ul>
              </div>
            </section>
            <section id="experience" className="portfolio-section mb-16 md:mb-24 lg:mb-36" aria-labelledby="experience-heading">
              <h2 id="experience-heading" className="section-heading">Experience</h2>
              <ul className="group/list experience-list">
                {roles.map((role) => (
                  <li key={role.id} className="experience-item group relative grid gap-2 py-5 sm:grid-cols-8 lg:[@media(hover:hover)]:group-has-[.experience-item:hover]/list:opacity-50 lg:hover:!opacity-100 lg:focus-within:!opacity-100">
                    <p className="text-xs font-bold uppercase tracking-widest sm:col-span-2">{role.period}</p>
                    <div className="sm:col-span-6">
                      <h3 className="font-medium leading-snug text-slate-200">{role.role} · {role.company}</h3>
                      <p className="mt-2 text-sm leading-normal">{role.summary}</p>
                      <ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-normal">{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                      {role.techStack.length > 0 && <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${role.role} technologies`}>{role.techStack.map((tech) => <li key={tech} className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">{tech}</li>)}</ul>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section id="education" className="portfolio-section mb-16 md:mb-24 lg:mb-36" aria-labelledby="education-heading">
              <h2 id="education-heading" className="section-heading">Education</h2>
              <ul className="experience-list">
                {education.map((entry) => (
                  <li key={entry.id} className="experience-item grid gap-2 py-5 sm:grid-cols-8">
                    <p className="text-xs font-bold uppercase tracking-widest sm:col-span-2">{entry.period}</p>
                    <div className="sm:col-span-6">
                      <h3 className="font-medium leading-snug text-slate-200">{entry.qualification}</h3>
                      <p className="mt-1 text-sm">{entry.school}</p>
                      <p className="mt-2 text-sm leading-normal">{entry.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section id="projects" className="portfolio-section mb-16 md:mb-24 lg:mb-36" aria-labelledby="projects-heading">
              <h2 id="projects-heading" className="section-heading">Projects</h2>
              <ul className="group/list project-list">
                {projects.map((project) => (
                  <li key={project.id} className="project-item group relative grid gap-4 sm:grid-cols-8 lg:[@media(hover:hover)]:group-has-[.project-item:hover]/list:opacity-50 lg:hover:!opacity-100 lg:focus-within:!opacity-100">
                    <div aria-hidden="true" className="project-thumbnail relative aspect-video overflow-hidden rounded border-2 border-slate-200/10 sm:col-span-2">
                      {project.thumbnail && <Image src={project.thumbnail} alt="" fill sizes="(min-width: 640px) 20vw, 100vw" className="object-cover object-top" />}
                    </div>
                    <div className="sm:col-span-6">
                      <h3 className="font-medium leading-snug text-slate-200">
                        {project.liveUrl ? <a className="project-title" href={project.liveUrl} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight className="project-arrow inline-block" size={16} aria-hidden="true" /></a> : project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-normal">{project.description}</p>
                      {project.highlights.length > 0 && <p className="mt-2 text-sm leading-normal">{project.highlights.join(" · ")}</p>}
                      {(project.githubUrl || project.apiGithubUrl) && <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-slate-300">
                        {project.githubUrl && <a className="inline-link" href={project.githubUrl} target="_blank" rel="noreferrer">{project.apiGithubUrl ? "Frontend repository" : "Repository"} <span className="sr-only">for {project.title}</span>↗</a>}
                        {project.apiGithubUrl && <a className="inline-link" href={project.apiGithubUrl} target="_blank" rel="noreferrer">API repository <span className="sr-only">for {project.title}</span>↗</a>}
                      </div>}
                      {project.techStack.length > 0 && <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>{project.techStack.map((tech) => <li key={tech} className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">{tech}</li>)}</ul>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
