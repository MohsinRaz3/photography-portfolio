const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const baseDir = path.resolve(__dirname);

// 1. Create directories
const dirs = ['app/data', 'app/components', 'app/about', 'app/project/[id]'];
dirs.forEach(d => {
  const fullPath = path.join(baseDir, d);
  fs.mkdirSync(fullPath, { recursive: true });
  console.log('Created dir: ' + fullPath);
});

// 2. Write files
const files = {};

files['app/data/projects.ts'] = `export interface Project {
  id: string;
  coverUrl: string;
  title: string;
  category: string;
  client?: string;
  agency?: string;
  description?: string;
  galleryImages: string[];
}

export const projects: Project[] = [
  {
    id: 'fastighetsbyran',
    coverUrl: 'https://images.unsplash.com/photo-1689592609292-69e2344f0ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Fastighetsbyran',
    category: 'Still',
    client: 'Fastighetsbyran',
    agency: 'Creative Agency',
    description: "A series of architectural and interior photographs highlighting modern Scandinavian design for one of Sweden's leading real estate agencies.",
    galleryImages: [
      'https://images.unsplash.com/photo-1689592609292-69e2344f0ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1699268066895-2b5066669aff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'minecraft-education',
    coverUrl: 'https://images.unsplash.com/photo-1764945170731-b2dfdef87904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Minecraft Education',
    category: 'Still',
    client: 'Microsoft / Mojang',
    agency: 'Super Studio',
    description: 'A colorful, block-inspired set design photoshoot capturing the playful and educational spirit of Minecraft.',
    galleryImages: [
      'https://images.unsplash.com/photo-1764945170731-b2dfdef87904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
      '/minecraft-education.png',
      'https://images.unsplash.com/photo-1647247743538-0137d6a8a268?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'comviq',
    coverUrl: 'https://images.unsplash.com/photo-1767164014921-8877d67c6f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Comviq',
    category: 'Film & Still',
    client: 'Comviq',
    agency: 'Forsman & Bodenfors',
    description: 'Vibrant and energetic lifestyle campaign featuring a diverse cast of characters in everyday situations, shot with a cinematic approach.',
    galleryImages: [
      'https://images.unsplash.com/photo-1767164014921-8877d67c6f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1699268066895-2b5066669aff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'creative-portrait',
    coverUrl: 'https://images.unsplash.com/photo-1758800601546-c99a9a4d94c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Creative Portrait',
    category: 'Still',
    client: 'Personal Work',
    description: 'An exploration of minimalist object still life and dramatic lighting techniques to evoke a sense of quiet contemplation.',
    galleryImages: [
      'https://images.unsplash.com/photo-1758800601546-c99a9a4d94c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'set-design',
    coverUrl: 'https://images.unsplash.com/photo-1767631389934-338a88d4201c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Set Design',
    category: 'Still & Film',
    client: 'Editorial',
    description: 'Dramatic natural landscapes juxtaposed with intricate studio set designs. A study in contrast and scale.',
    galleryImages: [
      'https://images.unsplash.com/photo-1767631389934-338a88d4201c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'tech-desk',
    coverUrl: 'https://images.unsplash.com/photo-1555960840-f536ae1e4e95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Tech Desk',
    category: 'Still',
    client: 'Tech Co',
    description: "Clean, modern workspace imagery tailored for a leading technology brand's annual report and marketing materials.",
    galleryImages: [
      'https://images.unsplash.com/photo-1555960840-f536ae1e4e95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'architecture',
    coverUrl: 'https://images.unsplash.com/photo-1761977317692-4561ab4845e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Architecture',
    category: 'Film',
    client: 'Design Magazine',
    description: 'Surreal editorial fashion meets brutalist architecture. A visually arresting series exploring the relationship between human form and concrete structures.',
    galleryImages: [
      'https://images.unsplash.com/photo-1761977317692-4561ab4845e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'lifestyle',
    coverUrl: 'https://images.unsplash.com/photo-1671408913477-7fad16acaac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Lifestyle',
    category: 'Still',
    client: 'Urban Outfitters',
    description: 'Raw and authentic street photography capturing the pulse of the city at night, illuminated by neon lights and passing traffic.',
    galleryImages: [
      'https://images.unsplash.com/photo-1671408913477-7fad16acaac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 'urban-night',
    coverUrl: 'https://images.unsplash.com/photo-1747586181450-ed3de436c46a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Urban Night',
    category: 'Film',
    client: 'Automotive Brand',
    description: 'Dynamic light painting and long exposure techniques creating abstract, colorful trails of light through an urban environment.',
    galleryImages: [
      'https://images.unsplash.com/photo-1747586181450-ed3de436c46a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
];
`;

files['app/components/ParallaxGallery.tsx'] = `'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { Project } from '../data/projects';

interface GalleryProps {
  items: Project[];
}

export function ParallaxGallery({ items }: GalleryProps) {
  const { scrollY } = useScroll();
  const yFast = useTransform(scrollY, [0, 4000], [0, -1000]);
  const ySlow = useTransform(scrollY, [0, 4000], [0, -300]);

  const col1 = items.filter((_, i) => i % 3 === 0);
  const col2 = items.filter((_, i) => i % 3 === 1);
  const col3 = items.filter((_, i) => i % 3 === 2);

  function Column({ data, yStyle, className = '' }: { data: Project[]; yStyle: any; className?: string }) {
    return (
      <motion.div style={{ y: yStyle }} className={'flex flex-col gap-12 md:gap-24 w-full md:w-1/3 ' + className}>
        {data.map((item) => (
          <Link href={'/project/' + item.id} key={item.id} className="flex flex-col gap-3 group cursor-pointer">
            <div className="overflow-hidden rounded-md bg-gray-100 relative w-full aspect-4/5 md:aspect-auto md:min-h-125">
              <img
                src={item.coverUrl}
                alt={item.title}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <div className="flex justify-between items-center text-xs md:text-sm text-gray-900 font-medium px-1">
              <span className="tracking-tight">{item.title}</span>
              <span className="text-gray-500 font-normal">{item.category}</span>
            </div>
          </Link>
        ))}
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-450 mx-auto px-4 sm:px-8 md:px-12 lg:px-20 pb-40">
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 lg:gap-16 items-start">
        <Column data={col1} yStyle={yFast} className="mt-0" />
        <Column data={col2} yStyle={ySlow} className="mt-8 md:mt-32 lg:mt-48" />
        <Column data={col3} yStyle={yFast} className="mt-4 md:mt-16 lg:mt-24" />
      </div>
    </div>
  );
}
`;

files['app/page.tsx'] = `import Link from 'next/link';
import { ParallaxGallery } from './components/ParallaxGallery';
import { projects } from './data/projects';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FCFAF5] font-sans text-black overflow-x-hidden relative">
      <main className="w-full relative">
        <section className="pt-32 md:pt-48 pb-16 md:pb-24 px-4 flex flex-col items-center justify-center text-center max-w-7xl mx-auto">
          <h1
            className="text-[15vw] md:text-[8vw] lg:text-[7vw] leading-[0.9] text-[#F04D28] tracking-tight mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Mohsin Raz
          </h1>
          <p className="text-sm md:text-lg font-medium max-w-2xl mx-auto mb-10 text-gray-900 tracking-tight px-4">
            Freelance Photographer and DoP based in Stockholm, Sweden.
          </p>
          <Link
            href="/about"
            className="bg-black text-white px-8 py-3 rounded-4xl text-[10px] md:text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors shadow-sm cursor-pointer inline-flex"
          >
            About & Contact
          </Link>
        </section>

        <ParallaxGallery items={projects} />

        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
          <button className="bg-black text-white px-8 py-3 rounded-4xl text-[10px] md:text-xs font-bold tracking-widest uppercase shadow-xl hover:scale-105 transition-transform cursor-pointer">
            Filter
          </button>
        </div>
      </main>
    </div>
  );
}
`;

files['app/about/page.tsx'] = `import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-[#FCFAF5] font-sans text-black overflow-x-hidden flex flex-col items-center pt-16 md:pt-24 px-4 pb-20">
      <Link
        href="/"
        className="bg-black text-white px-6 py-2.5 rounded-4xl text-[10px] md:text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors shadow-sm mb-20 md:mb-32 inline-flex items-center gap-2"
      >
        <span>&larr;</span> Back to Index
      </Link>

      <h1
        className="text-[20vw] md:text-[14vw] lg:text-[12vw] leading-[0.9] text-[#F04D28] tracking-tight mb-16 md:mb-24 text-center"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Pontus
        <br />
        Rudolfson
      </h1>

      <div className="max-w-150 text-center space-y-8 text-gray-900 font-medium text-sm md:text-[17px] tracking-tight px-4">
        <p className="leading-relaxed">
          Commercial freelance photographer and director of<br className="hidden md:block" />
          photography based in Stockholm, Sweden. Specialized in<br className="hidden md:block" />
          portraits and special effects.
        </p>
        <p className="leading-relaxed">
          Studied photography at Australian Centre for Photography and<br className="hidden md:block" />
          Graphic Design at Linkoping University. Member of Svenska<br className="hidden md:block" />
          Fotografers Forbund.
        </p>
      </div>
    </div>
  );
}
`;

files['app/project/[id]/page.tsx'] = `'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { projects } from '../../data/projects';

export default function ProjectDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const project = projects.find((p) => p.id === params.id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params.id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#FCFAF5] flex items-center justify-center flex-col gap-6 font-sans text-black">
        <h1 className="text-2xl font-medium">Project not found</h1>
        <button onClick={() => router.push('/')} className="underline text-sm">Return Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCFAF5] font-sans text-black overflow-x-hidden pt-16 md:pt-24 pb-32">
      <div className="max-w-450 mx-auto px-4 sm:px-8 md:px-12 lg:px-20">

        <div className="flex justify-center md:justify-start mb-20 md:mb-32">
          <Link
            href="/"
            className="bg-black text-white px-6 py-2.5 rounded-4xl text-[10px] md:text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors shadow-sm inline-flex items-center gap-2"
          >
            <span>&larr;</span> Back to Index
          </Link>
        </div>

        <div className="mb-24 md:mb-40 max-w-7xl">
          <h1
            className="text-[15vw] md:text-[8vw] lg:text-[7vw] leading-[0.9] text-black tracking-tight mb-12 md:mb-20"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {project.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-sm md:text-[15px] font-medium text-gray-900 tracking-tight">
            <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-6">
              {project.client && (
                <div>
                  <h3 className="text-gray-500 mb-1 font-normal text-xs uppercase tracking-widest">Client</h3>
                  <p>{project.client}</p>
                </div>
              )}
              {project.agency && (
                <div>
                  <h3 className="text-gray-500 mb-1 font-normal text-xs uppercase tracking-widest">Agency</h3>
                  <p>{project.agency}</p>
                </div>
              )}
              {project.category && (
                <div>
                  <h3 className="text-gray-500 mb-1 font-normal text-xs uppercase tracking-widest">Category</h3>
                  <p>{project.category}</p>
                </div>
              )}
            </div>

            <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
              {project.description ? (
                <p className="leading-relaxed md:text-lg lg:text-xl font-medium">{project.description}</p>
              ) : (
                <p className="leading-relaxed text-gray-500 italic">No description available for this project.</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12 lg:gap-16 items-start w-full">
          <div className="flex flex-col gap-12 md:gap-24 w-full md:w-1/2 mt-0">
            {project.galleryImages.filter((_, i) => i % 2 === 0).map((imgUrl, i) => (
              <div key={'left-' + i} className="w-full bg-gray-100 rounded-sm overflow-hidden">
                <img src={imgUrl} alt={project.title + ' detail'} className="w-full h-auto object-cover block" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-12 md:gap-24 w-full md:w-1/2 mt-8 md:mt-32 lg:mt-48">
            {project.galleryImages.filter((_, i) => i % 2 === 1).map((imgUrl, i) => (
              <div key={'right-' + i} className="w-full bg-gray-100 rounded-sm overflow-hidden">
                <img src={imgUrl} alt={project.title + ' detail'} className="w-full h-auto object-cover block" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
`;

Object.entries(files).forEach(function(entry) {
  var relPath = entry[0];
  var content = entry[1];
  var fullPath = path.join(baseDir, relPath);
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Written: ' + fullPath);
});

// 3. Install motion
console.log('\nInstalling motion package...');
try {
  execSync('npm install motion', { cwd: baseDir, stdio: 'inherit' });
  console.log('motion installed!');
} catch (e) {
  console.error('Run manually: npm install motion');
}

console.log('\nDone! Run: npm run dev');
