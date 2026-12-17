"use client";

import { ArrowDownRight, ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/badge";
import { BentoGrid } from "@/components/ui/bento-grid";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dock, DockIcon } from "@/components/ui/dock";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Project } from "@/data/projects";

const categories = ["All", "AI tools", "Upcoming"] as const;
const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (callback: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const motionSnapshot = () => window.matchMedia(motionQuery).matches;
const serverMotionSnapshot = () => true;

function ProjectCard({ project, index, reduced }: { project: Project; index: number; reduced: boolean }) {
  const label = project.featured ? project.title : `${project.title}, project ${index}`;
  return (
    <Sheet>
      <SheetTrigger render={<button type="button" aria-label={`Open ${label} details`} className={`group h-full w-full rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${project.featured ? "md:col-span-2" : ""}`} />}>
        <Card className={`relative flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-3xl border-white/10 bg-[#15191f] p-6 transition-colors group-hover:border-cyan-300/40 sm:p-8 ${project.featured ? "min-h-80 bg-gradient-to-br from-[#162c32] via-[#171d23] to-[#15191f]" : ""}`}>
          {project.featured && !reduced && <span data-featured-beam><BorderBeam size={180} duration={10} colorFrom="#67e8f9" colorTo="#818cf8" /></span>}
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cyan-200">{project.featured ? <Sparkles size={22} /> : <Code2 size={22} />}</span>
            <span className="font-mono text-xs text-zinc-400">{project.featured ? "01 / FEATURED" : `0${index + 1} / UPCOMING`}</span>
          </div>
          <div className="mt-12 space-y-4">
            <div className="flex items-end justify-between gap-4"><div><p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200/80">{project.category}</p><h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{project.title}</h3></div><ArrowUpRight className="shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none" /></div>
            <p className="text-sm leading-6 text-zinc-400">{project.tagline}</p>
            {project.featured && <div className="flex flex-wrap gap-2">{project.techStack.slice(0, 3).map((tech) => <Badge key={tech} variant="secondary" className="bg-white/5 text-zinc-300">{tech}</Badge>)}</div>}
          </div>
        </Card>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto border-white/10 bg-[#14181e] p-6 text-white motion-reduce:transition-none motion-reduce:data-starting-style:translate-x-0 motion-reduce:data-ending-style:translate-x-0 sm:max-w-lg sm:p-9">
        <SheetHeader className="p-0 pr-8"><p className="mb-4 text-xs uppercase tracking-[0.2em] text-cyan-200">{project.category}</p><SheetTitle className="text-3xl font-semibold text-white">{label}</SheetTitle><SheetDescription className="mt-3 text-base leading-7 text-zinc-400">{project.description}</SheetDescription></SheetHeader>
        {project.techStack.length > 0 && <section className="mt-8"><h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Built with</h3><div className="flex flex-wrap gap-2">{project.techStack.map((tech) => <Badge key={tech} variant="secondary" className="bg-white/5 px-3 py-1 text-zinc-200">{tech}</Badge>)}</div></section>}
        {project.highlights.length > 0 && <section className="mt-8"><h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Highlights</h3><ul className="space-y-3 text-sm leading-6 text-zinc-300">{project.highlights.map((item) => <li key={item} className="flex gap-3"><span className="text-cyan-300">↗</span>{item}</li>)}</ul></section>}
        <div className="mt-8 flex flex-wrap gap-3">{[["Live demo", project.liveUrl], ["Frontend source", project.githubUrl], ["API source", project.apiGithubUrl]].map(([text, url]) => url && <Button key={text} variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10" render={<a href={url} target="_blank" rel="noopener noreferrer" />} nativeButton={false}>{text}<ArrowUpRight size={15} /></Button>)}</div>
      </SheetContent>
    </Sheet>
  );
}

export function Portfolio({ projects }: { projects: Project[] }) {
  const reduced = useSyncExternalStore(subscribeMotion, motionSnapshot, serverMotionSnapshot);
  return <main className="mx-auto min-h-screen w-full max-w-6xl px-5 pb-12 pt-8 sm:px-10 sm:pt-12">
    <header className="flex items-center justify-between border-b border-white/10 pb-6"><a href="#top" className="font-mono text-sm font-semibold tracking-tight text-white">afifi<span className="text-cyan-300">.</span>dev</a><span className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">Developer portfolio</span></header>
    <div id="top"><BlurFade initial={false} duration={reduced ? 0 : 0.5}><section className="pb-16 pt-20 sm:pb-24 sm:pt-28"><p className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300"><span className="size-2 rounded-full bg-cyan-300" /> Selected work</p><h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-7xl">Ideas, built for <span className="text-zinc-500">the real world.</span></h1><p className="mt-6 max-w-lg text-base leading-7 text-zinc-400 sm:text-lg">A collection of projects exploring thoughtful software and useful experiences.</p><a href="#projects" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 hover:text-white">Explore projects <ArrowDownRight size={16} /></a></section></BlurFade></div>
    <section id="projects"><div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">01 / Portfolio</p><h2 className="text-3xl font-semibold tracking-tight">Selected projects<span className="text-cyan-300">.</span></h2></div><p className="text-sm text-zinc-400">A closer look at what I’m building.</p></div>
      <Tabs defaultValue="All"><TabsList aria-label="Filter projects by category" className="mb-6 h-11 gap-1 rounded-xl bg-white/5 p-1">{categories.map((category) => <TabsTrigger key={category} value={category} className="min-h-9 px-3 sm:px-5">{category}</TabsTrigger>)}</TabsList>
        {categories.map((category) => <TabsContent key={category} value={category}><BentoGrid className="auto-rows-auto grid-cols-1 gap-4 md:grid-cols-3">{projects.filter((project) => category === "All" || project.category === category).map((project) => <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} reduced={reduced} />)}</BentoGrid></TabsContent>)}
      </Tabs>
    </section>
    <footer className="mt-24 border-t border-white/10 pt-8 text-center"><p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">Find me elsewhere</p><Dock disableMagnification={reduced} iconSize={44} className="mt-4 border-white/10 bg-white/5"><DockIcon><a href="https://github.com/yasuda00" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid size-11 place-items-center rounded-full text-zinc-200 focus-visible:outline-2 focus-visible:outline-cyan-300"><Code2 size={22} /></a></DockIcon></Dock><p className="mt-8 text-xs text-zinc-500">Designed & built for the web.</p></footer>
  </main>;
}
