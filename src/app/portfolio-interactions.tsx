"use client";

import { useEffect, useRef, useState } from "react";

const sections = ["about", "experience", "projects"] as const;

export function Navigation() {
  const [active, setActive] = useState<(typeof sections)[number]>("about");

  useEffect(() => {
    const elements = sections.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => element !== null);
    const update = () => {
      const line = 97;
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: (typeof sections)[number] = "about";
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= line) current = element.id as (typeof sections)[number];
      }
      if (atBottom) current = "projects";
      setActive(current);
    };
    const observer = new IntersectionObserver(update, { rootMargin: "-96px 0px -1px 0px", threshold: 0 });
    elements.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return <nav className="mt-16 hidden lg:block" aria-label="Section navigation"><ul>
    {sections.map((section) => <li key={section}><a href={`#${section}`} onClick={() => setActive(section)} aria-current={active === section ? "location" : undefined} className="nav-link group flex w-max items-center py-3"><span className="nav-indicator mr-4 h-px w-8 bg-slate-600" /><span className="text-xs font-bold uppercase tracking-widest">{section}</span></a></li>)}
  </ul></nav>;
}

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const clear = () => { cancelAnimationFrame(frame); frame = 0; element.style.opacity = "0"; };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { clear(); return; }
      x = event.clientX; y = event.clientY;
      if (!frame) frame = requestAnimationFrame(() => {
        element.style.setProperty("--spot-x", `${x}px`);
        element.style.setProperty("--spot-y", `${y}px`);
        element.style.opacity = "1";
        frame = 0;
      });
    };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) clear(); };
    const visibility = () => { if (document.hidden) clear(); };
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerout", leave);
    media.addEventListener("change", clear);
    return () => { clear(); window.removeEventListener("blur", clear); document.removeEventListener("visibilitychange", visibility); window.removeEventListener("pointermove", move); document.removeEventListener("pointerout", leave); media.removeEventListener("change", clear); };
  }, []);
  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}
