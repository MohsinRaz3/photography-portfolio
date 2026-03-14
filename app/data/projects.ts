export interface Project {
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
    id: "fastighetsbyran",
    coverUrl:
      "https://images.unsplash.com/photo-1689592609292-69e2344f0ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFyY2hpdGVjdHVyYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0NDI3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Fastighetsbyran",
    category: "Still",
    client: "Fastighetsbyran",
    agency: "Creative Agency",
    description:
      "A series of architectural and interior photographs highlighting modern Scandinavian design for one of Sweden's leading real estate agencies.",
    galleryImages: [
      "https://images.unsplash.com/photo-1689592609292-69e2344f0ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFyY2hpdGVjdHVyYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0NDI3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1699268066895-2b5066669aff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHNldCUyMGRlc2lnbiUyMGludGVyaW9yfGVufDF8fHx8MTc3MzQ0MzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "minecraft-education",
    coverUrl:
      "https://images.unsplash.com/photo-1764945170731-b2dfdef87904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdHVkaW8lMjBzZXQlMjBkZXNpZ258ZW58MXx8fHwxNzczNDQyNzExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Minecraft Education",
    category: "Still",
    client: "Microsoft / Mojang",
    agency: "Super Studio",
    description:
      "A colorful, block-inspired set design photoshoot capturing the playful and educational spirit of Minecraft. Bringing the digital world into physical reality through elaborate practical sets and enthusiastic young actors.",
    galleryImages: [
      "https://images.unsplash.com/photo-1764945170731-b2dfdef87904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdHVkaW8lMjBzZXQlMjBkZXNpZ258ZW58MXx8fHwxNzczNDQyNzExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "/a8db18a87188b77dfec83265d11ae80ddd45fd18.png",
      "https://images.unsplash.com/photo-1647247743538-0137d6a8a268?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwY29sb3JmdWwlMjBhcnR8ZW58MXx8fHwxNzczNDQzMzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "comviq",
    coverUrl:
      "https://images.unsplash.com/photo-1767164014921-8877d67c6f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGUlMjBncm91cCUyMG9mJTIwcGVvcGxlJTIwY2FzdWFsfGVufDF8fHx8MTc3MzQ0MjcxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Comviq",
    category: "Film & Still",
    client: "Comviq",
    agency: "Forsman & Bodenfors",
    description:
      "Vibrant and energetic lifestyle campaign featuring a diverse cast of characters in everyday situations, shot with a cinematic approach.",
    galleryImages: [
      "https://images.unsplash.com/photo-1767164014921-8877d67c6f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGUlMjBncm91cCUyMG9mJTIwcGVvcGxlJTIwY2FzdWFsfGVufDF8fHx8MTc3MzQ0MjcxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1699268066895-2b5066669aff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHNldCUyMGRlc2lnbiUyMGludGVyaW9yfGVufDF8fHx8MTc3MzQ0MzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "creative-portrait",
    coverUrl:
      "https://images.unsplash.com/photo-1758800601546-c99a9a4d94c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwb2JqZWN0JTIwc3RpbGwlMjBsaWZlfGVufDF8fHx8MTc3MzMzNzc4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Creative Portrait",
    category: "Still",
    client: "Personal Work",
    description:
      "An exploration of minimalist object still life and dramatic lighting techniques to evoke a sense of quiet contemplation.",
    galleryImages: [
      "https://images.unsplash.com/photo-1758800601546-c99a9a4d94c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwb2JqZWN0JTIwc3RpbGwlMjBsaWZlfGVufDF8fHx8MTc3MzMzNzc4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "set-design",
    coverUrl:
      "https://images.unsplash.com/photo-1767631389934-338a88d4201c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMG5hdHVyZSUyMGxhbmRzY2FwZSUyMG1vdW50YWlufGVufDF8fHx8MTc3MzM5Nzk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Set Design",
    category: "Still & Film",
    client: "Editorial",
    description:
      "Dramatic natural landscapes juxtaposed with intricate studio set designs. A study in contrast and scale.",
    galleryImages: [
      "https://images.unsplash.com/photo-1767631389934-338a88d4201c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMG5hdHVyZSUyMGxhbmRzY2FwZSUyMG1vdW50YWlufGVufDF8fHx8MTc3MzM5Nzk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "tech-desk",
    coverUrl:
      "https://images.unsplash.com/photo-1555960840-f536ae1e4e95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHRlY2glMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc3MzQ0MjcxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Tech Desk",
    category: "Still",
    client: "Tech Co",
    description:
      "Clean, modern workspace imagery tailored for a leading technology brand's annual report and marketing materials.",
    galleryImages: [
      "https://images.unsplash.com/photo-1555960840-f536ae1e4e95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHRlY2glMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc3MzQ0MjcxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "architecture",
    coverUrl:
      "https://images.unsplash.com/photo-1761977317692-4561ab4845e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWJyYW50JTIwc3VycmVhbCUyMGVkaXRvcmlhbCUyMGZhc2hpb258ZW58MXx8fHwxNzczNDQyNzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Architecture",
    category: "Film",
    client: "Design Magazine",
    description:
      "Surreal editorial fashion meets brutalist architecture. A visually arresting series exploring the relationship between human form and concrete structures.",
    galleryImages: [
      "https://images.unsplash.com/photo-1761977317692-4561ab4845e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWJyYW50JTIwc3VycmVhbCUyMGVkaXRvcmlhbCUyMGZhc2hpb258ZW58MXx8fHwxNzczNDQyNzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "lifestyle",
    coverUrl:
      "https://images.unsplash.com/photo-1671408913477-7fad16acaac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMG5pZ2h0JTIwY2l0eSUyMHN0cmVldCUyMG5lb258ZW58MXx8fHwxNzczNDQyNzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Lifestyle",
    category: "Still",
    client: "Urban Outfitters",
    description:
      "Raw and authentic street photography capturing the pulse of the city at night, illuminated by neon lights and passing traffic.",
    galleryImages: [
      "https://images.unsplash.com/photo-1671408913477-7fad16acaac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMG5pZ2h0JTIwY2l0eSUyMHN0cmVldCUyMG5lb258ZW58MXx8fHwxNzczNDQyNzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "urban-night",
    coverUrl:
      "https://images.unsplash.com/photo-1747586181450-ed3de436c46a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwbGlnaHQlMjBwYWludGluZ3xlbnwxfHx8fDE3NzM0NDI3MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Urban Night",
    category: "Film",
    client: "Automotive Brand",
    description:
      "Dynamic light painting and long exposure techniques creating abstract, colorful trails of light through an urban environment.",
    galleryImages: [
      "https://images.unsplash.com/photo-1747586181450-ed3de436c46a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwbGlnaHQlMjBwYWludGluZ3xlbnwxfHx8fDE3NzM0NDI3MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
];
