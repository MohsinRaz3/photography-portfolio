"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion";
import type { Project } from "@/app/data/projects";

interface GalleryProps {
  items: Project[];
}

interface ColumnProps {
  data: Project[];
  yStyle: MotionValue<number>;
  className?: string;
}

function Column({ data, yStyle, className = "" }: ColumnProps) {
  return (
    <motion.div
      style={{ y: yStyle }}
      className={`flex w-full flex-col gap-12 md:w-1/3 md:gap-24 ${className}`}
    >
      {data.map((item) => (
        <Link
          href={`/project/${item.id}`}
          key={item.id}
          className="group block cursor-pointer"
        >
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-md bg-gray-100 md:aspect-auto md:min-h-125">
            <Image
              src={item.coverUrl}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="flex items-center justify-between px-1 pt-3 text-xs font-medium text-gray-900 md:text-sm">
            <span className="tracking-tight">{item.title}</span>
            <span className="font-normal text-gray-500">{item.category}</span>
          </div>
        </Link>
      ))}
    </motion.div>
  );
}

export function ParallaxGallery({ items }: GalleryProps) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const yFast = useTransform(
    scrollY,
    [0, 3000],
    [0, reduceMotion ? 0 : -320],
  );
  const ySlow = useTransform(
    scrollY,
    [0, 3000],
    [0, reduceMotion ? 0 : -140],
  );

  const col1 = items.filter((_, i) => i % 3 === 0);
  const col2 = items.filter((_, i) => i % 3 === 1);
  const col3 = items.filter((_, i) => i % 3 === 2);

  return (
    <div className="mx-auto w-full max-w-450 px-4 pb-40 sm:px-8 md:px-12 lg:px-20">
      <div className="flex flex-col items-start gap-6 md:flex-row md:gap-10 lg:gap-16">
        <Column data={col1} yStyle={yFast} className="mt-0" />
        <Column data={col2} yStyle={ySlow} className="mt-8 md:mt-32 lg:mt-48" />
        <Column data={col3} yStyle={yFast} className="mt-4 md:mt-16 lg:mt-24" />
      </div>
    </div>
  );
}
