import Link from "next/link";
import Image from "next/image";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { projects } from "@/app/data/projects";

const pontusDisplay = localFont({
  src: "../../../public/pontusrudolfson.woff2",
  display: "swap",
});

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const words = project.title.split(" ");
  const splitIndex = Math.ceil(words.length / 2);
  const titleLine1 = words.slice(0, splitIndex).join(" ");
  const titleLine2 = words.slice(splitIndex).join(" ");
  const subtitle = project.client?.includes("/")
    ? project.client.split("/").at(-1)?.trim()
    : project.client;

  const showcaseCredits =
    project.id === "minecraft-education"
      ? [
          { label: "Photographer", value: "Mohsin Raz" },
          { label: "Production", value: "Rabbit's Foot Studios" },
          { label: "3D", value: "Daniel Svensson\nNathalie Ohlson Timoudas" },
          { label: "Retouch", value: "Rikhard Nelson\nJulia Emmendorfer" },
        ]
      : [
          { label: "Client", value: project.client ?? "-" },
          { label: "Agency", value: project.agency ?? "-" },
          { label: "Category", value: project.category ?? "-" },
          { label: "Format", value: "Still / Film" },
        ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FCFAF5] px-4 pt-10 pb-32 font-sans text-black md:px-8 md:pt-12 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <div className="mb-20 md:mb-24">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-4xl bg-black px-7 py-3 text-[10px] font-bold tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-gray-800 md:text-xs"
          >
            <span>&larr;</span> All Projects
          </Link>
        </div>

        <div className="mb-16 w-full text-center md:mb-20">
          <h1
            className={`${pontusDisplay.className} text-[19vw] leading-[0.84] tracking-tight text-[#F04D28] sm:text-[17vw] md:text-[15vw] lg:text-[11vw]`}
          >
            {titleLine1}
            {titleLine2 && (
              <>
                <br />
                {titleLine2}
              </>
            )}
          </h1>

          {subtitle && (
            <p className={`${pontusDisplay.className} mt-8 text-4xl text-[#F04D28] md:text-5xl`}>
              {subtitle}
            </p>
          )}
        </div>

        <div className="mb-24 grid w-full grid-cols-2 gap-x-10 gap-y-8 text-center md:mb-28 md:grid-cols-4 md:gap-x-12">
          {showcaseCredits.map((credit) => (
            <div key={credit.label}>
              <h3 className="mb-1 text-[10px] font-medium tracking-widest text-[#F04D28] uppercase md:text-xs">
                {credit.label}
              </h3>
              <p className="text-lg leading-relaxed whitespace-pre-line text-black md:text-[30px]">
                {credit.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-20 w-full max-w-5xl text-center md:mb-24">
          {project.description ? (
            <p className="text-base leading-relaxed text-gray-900 md:text-lg">{project.description}</p>
          ) : (
            <p className="text-base leading-relaxed text-gray-500 italic md:text-lg">
              No description available for this project.
            </p>
          )}
        </div>

        <div className="w-full max-w-450">
          <div className="flex w-full flex-col items-start gap-8 md:flex-row md:gap-12 lg:gap-16">
            <div className="mt-0 flex w-full flex-col gap-12 md:w-1/2 md:gap-24">
              {project.galleryImages
                .filter((_, index) => index % 2 === 0)
                .map((imgUrl, index) => (
                  <div key={`left-${index}`} className="w-full overflow-hidden rounded-sm bg-gray-100">
                    <Image
                      src={imgUrl}
                      alt={`${project.title} detail`}
                      width={1800}
                      height={2250}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={index === 0}
                      className="block h-auto w-full object-cover"
                    />
                  </div>
                ))}
            </div>

            <div className="mt-8 flex w-full flex-col gap-12 md:mt-32 md:w-1/2 md:gap-24 lg:mt-48">
              {project.galleryImages
                .filter((_, index) => index % 2 === 1)
                .map((imgUrl, index) => (
                  <div key={`right-${index}`} className="w-full overflow-hidden rounded-sm bg-gray-100">
                    <Image
                      src={imgUrl}
                      alt={`${project.title} detail`}
                      width={1800}
                      height={2250}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="block h-auto w-full object-cover"
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
