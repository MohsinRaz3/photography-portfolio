import Link from "next/link";
import localFont from "next/font/local";

const pontusDisplay = localFont({
  src: "../../public/pontusrudolfson.woff2",
  display: "swap",
});

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col items-center overflow-x-hidden bg-[#FCFAF5] px-4 pt-16 pb-20 font-sans text-black md:pt-24">
      <Link
        href="/"
        className="mb-20 inline-flex items-center gap-2 rounded-4xl bg-black px-6 py-2.5 text-[10px] font-bold tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-gray-800 md:mb-32 md:text-xs"
      >
        <span>&larr;</span> Back to Index
      </Link>

      <h1
        className={`${pontusDisplay.className} mb-16 text-center text-[21vw] leading-[0.9] tracking-tight text-[#F04D28] md:mb-24 md:text-[15vw] lg:text-[13vw]`}
      >
        Mohsin Raz
      </h1>

      <div className="max-w-150 space-y-8 px-4 text-center text-sm font-medium tracking-tight text-gray-900 md:text-[17px]">
        <p className="leading-relaxed">
          Amateur Photographer, <br /> Software Engineer who builds cool web apps &
          <br className="hidden md:block" />
           enjoy skateboarding.
       
        </p>
        {/* <p className="leading-relaxed">
          Studied photography at Australian Centre for Photography and
          <br className="hidden md:block" />
          Graphic Design at Linkoping University. Member of Svenska
          <br className="hidden md:block" />
          Fotografers Forbund.
        </p> */}
      </div>
    </div>
  );
}
