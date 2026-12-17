"use client";

import { ArrowUpRight, ChevronRight, Code2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Project } from "@/data/projects";

const categories = ["All", "AI tools", "Upcoming"] as const;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const label = project.featured ? project.title : `${project.title}, project ${index}`;
  return <Sheet>
    <SheetTrigger render={<button type="button" aria-label={`Open ${label} details`} className="project-row" />}>
      <span className="project-number">0{index + 1} <span>/ {project.featured ? "Featured" : "Upcoming"}</span></span>
      <span className="project-info">
        <span className="project-title">{project.title} <ChevronRight size={17} aria-hidden="true" /></span>
        <span className="project-description">{project.tagline}</span>
        {project.featured && <span className="project-tags">{project.techStack.slice(0, 3).map((tech) => <Badge key={tech} className="tech-tag">{tech}</Badge>)}</span>}
      </span>
    </SheetTrigger>
    <SheetContent className="portfolio-sheet w-full overflow-y-auto border-slate-700 bg-[#0f172a] p-6 text-[#e2e8f0] motion-reduce:transition-none motion-reduce:data-starting-style:translate-x-0 motion-reduce:data-ending-style:translate-x-0 sm:max-w-lg sm:p-9">
      <SheetHeader className="p-0 pr-8"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#5eead4]">{project.category}</p><SheetTitle className="text-3xl font-semibold text-[#e2e8f0]">{label}</SheetTitle><SheetDescription className="mt-3 text-base leading-7 text-[#94a3b8]">{project.description}</SheetDescription></SheetHeader>
      {project.techStack.length > 0 && <section className="mt-8"><h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#94a3b8]">Built with</h3><div className="flex flex-wrap gap-2">{project.techStack.map((tech) => <Badge key={tech} className="tech-tag">{tech}</Badge>)}</div></section>}
      {project.highlights.length > 0 && <section className="mt-8"><h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#94a3b8]">Highlights</h3><ul className="space-y-3 text-sm leading-6 text-[#cbd5e1]">{project.highlights.map((item) => <li key={item} className="flex gap-3"><span className="text-[#5eead4]" aria-hidden="true">•</span>{item}</li>)}</ul></section>}
      <div className="mt-8 flex flex-wrap gap-3">{[["Live demo", project.liveUrl], ["Frontend source", project.githubUrl], ["API source", project.apiGithubUrl]].map(([text, url]) => url && <Button key={text} variant="outline" className="min-h-11 border-slate-500 bg-slate-800 text-[#e2e8f0] hover:bg-slate-700" render={<a href={url} target="_blank" rel="noopener noreferrer" />} nativeButton={false}>{text}<ArrowUpRight size={15} aria-hidden="true" /></Button>)}</div>
    </SheetContent>
  </Sheet>;
}

export function Portfolio({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const update = () => {
      const projectsSection = document.getElementById("projects");
      if (projectsSection) setActive(projectsSection.getBoundingClientRect().top <= window.innerHeight * 0.4 ? "projects" : "about");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return <div id="top" className="portfolio-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="profile-rail">
      <div>
        <h1><a href="#top">Afifi</a></h1>
        <p className="profile-role">Developer portfolio</p>
        <p className="profile-intro">Ideas, built for the real world.</p>
        <nav className="section-nav" aria-label="Section navigation">
          {[['about', 'About'], ['projects', 'Projects']].map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}><span aria-hidden="true" />{name}</a>)}
        </nav>
      </div>
      <a className="github-link" href="https://github.com/yasuda00" target="_blank" rel="noopener noreferrer"><Code2 size={21} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
    </header>
    <main id="main" tabIndex={-1} className="portfolio-main">
      <section id="about" className="about-section"><h2 className="section-label">About</h2><p>A collection of projects exploring thoughtful software and useful experiences.</p></section>
      <section id="projects" className="projects-section"><h2 className="section-label">Selected projects</h2>
        <Tabs defaultValue="All"><TabsList aria-label="Filter projects by category" className="project-filters">{categories.map((category) => <TabsTrigger key={category} value={category} className="project-filter">{category}</TabsTrigger>)}</TabsList>
          {categories.map((category) => <TabsContent key={category} value={category} className="project-list">{projects.filter((project) => category === "All" || project.category === category).map((project) => <ProjectRow key={project.id} project={project} index={projects.indexOf(project)} />)}</TabsContent>)}
        </Tabs>
      </section>
      <footer className="portfolio-footer">Designed &amp; built for the web.</footer>
    </main>
  </div>;
}
