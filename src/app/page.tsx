import { Inter } from "next/font/google";
import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "@/data/projects";
import { Navigation, Spotlight } from "./portfolio-interactions";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function Home() {
  return (
    <div id="top" className={`${inter.className} min-h-screen bg-[#0f172a] text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900`}>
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
              <li><a className="social-link" href="https://github.com/yasuda00" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Code2 aria-hidden="true" size={24} /></a></li>
            </ul>
          </header>
          <main id="main" tabIndex={-1} className="pt-24 lg:w-[52%] lg:py-24">
            <section id="about" className="portfolio-section mb-16 md:mb-24 lg:mb-36" aria-labelledby="about-heading">
              <h2 id="about-heading" className="section-heading">About</h2>
              <p>A collection of projects exploring thoughtful software and useful experiences.</p>
            </section>
            <section id="experience" className="portfolio-section mb-16 md:mb-24 lg:mb-36" aria-labelledby="experience-heading">
              <h2 id="experience-heading" className="section-heading">Experience</h2>
              <p>Experience details are not listed here.</p>
            </section>
            <section id="projects" className="portfolio-section mb-16 md:mb-24 lg:mb-36" aria-labelledby="projects-heading">
              <h2 id="projects-heading" className="section-heading">Projects</h2>
              <ul className="group/list project-list">
                {projects.map((project) => (
                  <li key={project.id} className="project-item group relative grid gap-4 sm:grid-cols-8 lg:[@media(hover:hover)]:group-has-[.project-item:hover]/list:opacity-50 lg:hover:!opacity-100 lg:focus-within:!opacity-100">
                    <div aria-hidden="true" className="project-thumbnail relative aspect-video overflow-hidden rounded border-2 border-slate-200/10 sm:col-span-2">
                      {project.id === "ai-mail-butler" && <Image src="/ai-mail-butler.png" alt="" fill sizes="(min-width: 640px) 20vw, 100vw" className="object-contain" />}
                    </div>
                    <div className="sm:col-span-6">
                      <h3 className="font-medium leading-snug text-slate-200">
                        {project.liveUrl ? <a className="project-title" href={project.liveUrl} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight className="project-arrow inline-block" size={16} aria-hidden="true" /></a> : project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-normal">{project.description}</p>
                      {project.highlights.length > 0 && <p className="mt-2 text-sm leading-normal">{project.highlights.join(" · ")}</p>}
                      {(project.githubUrl || project.apiGithubUrl) && <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-slate-300">
                        {project.githubUrl && <a className="inline-link" href={project.githubUrl} target="_blank" rel="noreferrer">Frontend repository <span className="sr-only">for {project.title}</span>↗</a>}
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
