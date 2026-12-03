"use client";
import React, { useState, useRef } from "react";
import AboutHero from "@/sections/about-hero";
import Sidebar from "@/components/sidebar";
import Team from "@/sections/team";
import Footer from "@/sections/footer";

const Page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const closeSidebar = () => setIsOpen(false);

  return (
    <main className="min-h-dvh w-full">
      <AboutHero buttonRef={buttonRef} onToggle={toggleSidebar} />
      <Sidebar isOpen={isOpen} onClose={closeSidebar} buttonRef={buttonRef} />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-12 text-black md:gap-14 md:px-10 md:py-16 lg:px-16">
        <section>
          <h2 className="mb-3 text-[32px] font-bold leading-tight md:text-[48px]">
            Who We Are
          </h2>
          <div className="space-y-4 text-[14px] leading-relaxed md:text-[16px]">
            <p>
              Based in Takoradi, in the western part of Ghana,{" "}
              <strong>Agritel Farming Solutions</strong> is made up of young
              people from farming, engineering, design, and business
              backgrounds, working together toward one purpose — to close the
              information gap that leaves African farmers exposed to a changing
              climate.
            </p>
            <p>
              Our mission is to put climate intelligence in the hands of every
              African farmer, by giving smallholder farmers offline-first,
              AI-powered forecasts and agronomy guidance that work with the
              phones and connectivity they already have.
            </p>
          </div>
        </section>
        <section>
          <h2 className="mb-3 text-[32px] font-bold leading-tight md:text-[48px]">
            Our Story
          </h2>
          <div className="space-y-4 text-[14px] leading-relaxed md:text-[16px]">
            <p>
              <strong>Agritel</strong> began at the university, as a side
              project. None of us set out to build a company. We were a small
              group looking for something meaningful to pour our spare time
              into, something that mattered more than another assignment. Along
              the way, one question kept pulling us back: what if a farmer
              didn&apos;t have to guess what the weather would do?
            </p>
            <p>
              That question became our first prototype, and the prototype
              became hard to put down. We started talking to farmers directly,
              and those conversations grew into a WhatsApp community of more
              than <strong>1,000 members</strong>, most of them in Ghana. They
              taught us what the technology really had to do to earn its place
              on a working farm: cope with weak signal, run on basic phones, and
              leave no room for guesswork.
            </p>
            <p>
              Out of those conversations came the Agritel platform: an
              offline-first advisory service that sends hyperlocal weather
              forecasts and crop-specific guidance by SMS and USSD, with no
              smartphone or data plan required. We are still building. Our
              current focus is the Agripod, a low-cost field sensor that will
              feed real, on-the-ground readings back into our forecasts and
              sharpen their accuracy at the village level, season after season.
            </p>
            <p>
              Today, a small and dedicated team across strategy, engineering,
              design, and agriculture is rolling Agritel out to farmers in
              Ghana&apos;s Western, Bono, and Ashanti regions, and learning from
              every one of them. We are still early, and we are still listening.
              But our direction is the same as it was on day one: no farmer
              should have to run a livelihood on hope alone. Our story is still
              being written, one forecast, one harvest, and one farmer at a
              time.
            </p>
          </div>
        </section>
      </div>
      <Team />
      <Footer />
    </main>
  );
};

export default Page;