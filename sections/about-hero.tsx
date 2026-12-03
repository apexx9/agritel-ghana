import Navbar from "@/components/navbar";
import { RefObject } from "react";
import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  buttonRef: RefObject<HTMLDivElement | null>;
  onToggle: () => void;
}

const AboutHero = ({ buttonRef, onToggle }: HeroProps) => {
  return (
    <section className="flex h-dvh w-full flex-col">
      <Navbar buttonRef={buttonRef} onToggle={onToggle} activeHref="/about" />
      <div className="relative h-full w-full">
        <Image
          src="/assets/about.png"
          alt="Farmers harvesting vegetables in a field"
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full w-full flex-col items-start justify-end gap-3.75 px-5 pb-8 text-left md:justify-center md:gap-4 md:px-10 md:pb-16 lg:px-16">
          <h1 className="w-full max-w-[920px] text-[32px] font-semibold leading-tight md:text-[44px] lg:text-[56px]">
            <span className="text-[#B8F000]">Climate-Smart</span>{" "}
            <span className="text-white">Agritech for the Farmers Who</span>{" "}
            <span className="text-[#B8F000]">Feed Africa.</span>
          </h1>
          <p className="w-full max-w-[920px] text-[18px] font-medium leading-snug text-white md:text-[20px] lg:text-[22px]">
            Location-specific weather insight, digital advisory and regenerative
            agricultural tools built{" "}
            <span className="text-[#FFCC00]">offline-first for the farmers</span>{" "}
            existing agritech leaves behind.
          </p>
          <Link
            href="/#technology"
            className="w-fit rounded-full bg-[#FFCC00] px-5 py-2.5 text-[14px] font-medium text-black transition-colors hover:bg-yellow-300 md:text-[16px]"
          >
            Explore our solutions
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;