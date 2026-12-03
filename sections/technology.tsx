import Image from "next/image";

const Technology = () => {
  return (
    <section id="technology" className="relative flex min-h-[480px] w-full items-center justify-center overflow-hidden md:min-h-[600px] lg:min-h-[700px]">
      <Image
        src="/assets/hero-img.jpg"
        alt="Farmer using a tablet in a field"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 w-full max-w-[460px] px-5 text-left">
        <h2 className="text-[32px] font-bold leading-tight md:text-[36px]">
          <span className="text-[#B8F000]">Our</span>{" "}
          <span className="text-white">Technology</span>
        </h2>
        <p className="mt-1 text-[14px] leading-snug text-white md:text-[16px]">
          Find out more about our AI-powered climate-smart technology{" "}
          <span className="text-[#FFCC00]">that works offline</span>
        </p>
      </div>
    </section>
  );
};

export default Technology;
