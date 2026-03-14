"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import localFont from "next/font/local";
import { ParallaxGallery } from "@/app/components/ParallaxGallery";
import { projects } from "@/app/data/projects";

const pontusDisplay = localFont({
  src: "../public/pontusrudolfson.woff2",
  display: "swap",
});

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FCFAF5] font-sans text-black">
      <main className="relative w-full">
        <section className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 pt-32 pb-16 text-center md:pt-48 md:pb-24">
          <h1
            className={`${pontusDisplay.className} mb-8 text-[21vw] leading-[0.9] tracking-tight text-[#F04D28] md:text-[9vw] lg:text-[13vw]`}
          >
            Mohsin Raz
          </h1>
          <p className="mx-auto mb-10 max-w-2xl px-4 text-sm font-medium tracking-tight text-gray-900 md:text-lg">
            Amateur photographer and software engineer who builds cool web apps & enjoys skateboarding.
          </p>
          <Link
            href="/about"
            className="inline-flex cursor-pointer rounded-4xl bg-black px-8 py-3 text-[10px] font-bold tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-gray-800 md:text-xs"
          >
            About &amp; Contact
          </Link>
        </section>

        <ParallaxGallery items={filteredProjects} />

        <div className="fixed right-4 bottom-6 left-4 z-50 md:right-10 md:left-10">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              aria-expanded={isFilterOpen}
              aria-controls="project-filters"
              className="inline-flex cursor-pointer items-center gap-2 rounded-4xl bg-black px-8 py-3 text-[10px] font-bold tracking-widest text-white uppercase shadow-xl transition-transform hover:scale-105 md:text-xs"
            >
              Filter
              <span className={`transition-transform ${isFilterOpen ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>

            <div
              id="project-filters"
              className={`w-full overflow-hidden transition-all duration-300 ${
                isFilterOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="flex max-h-56 flex-wrap items-center justify-center gap-2 overflow-y-auto rounded-3xl border border-black/10 bg-[#FCFAF5]/95 p-2 shadow-xl backdrop-blur md:max-h-none">
                {categories.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setActiveCategory(category);
                        setIsFilterOpen(false);
                      }}
                      aria-pressed={isActive}
                      className={`cursor-pointer rounded-3xl px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition md:text-xs ${
                        isActive
                          ? "bg-black text-white"
                          : "bg-transparent text-black hover:bg-black/5"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
