const ImagePlaceholder = ({ label }: { label: string }) => (
  <div
    role="img"
    aria-label={`Image placeholder: ${label}`}
    className="flex aspect-[3/2] w-full items-center justify-center border border-dashed border-neutral-300 bg-neutral-100 text-sm text-neutral-500"
  >
    Image placeholder
  </div>
);

const ProblemDescription = () => {
  return (
    <section className="bg-white px-5 pb-12 md:px-10 md:pb-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 md:gap-12">
        <div className="grid items-center gap-5 md:grid-cols-2 md:gap-8 lg:gap-12">
          <div className="max-w-[440px]">
            <h3 className="mb-2 text-[24px] font-medium leading-tight text-[#FFCC00] md:text-[28px]">
              Climate Uncertainty
            </h3>
            <p className="text-[14px] leading-snug text-neutral-900 md:text-[16px]">
              Erratic rainfall, droughts, and floods are destroying crops and
              livelihoods across Sub-Saharan Africa, with yields projected to
              fall 3–12% by mid-century.
            </p>
          </div>
          <ImagePlaceholder label="Climate uncertainty" />
        </div>

        <div className="grid items-center gap-5 md:grid-cols-2 md:gap-8 lg:gap-12">
          <ImagePlaceholder label="Information gap" />
          <div className="max-w-[440px] md:pl-1">
            <h3 className="mb-2 text-[24px] font-medium leading-tight text-[#008037] md:text-[28px]">
              Information Gap
            </h3>
            <p className="text-[14px] leading-snug text-neutral-900 md:text-[16px]">
              No localized weather insight or actionable agronomic advice
              reaches the farmers who need it most, leaving planting and harvest
              timing to guesswork.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemDescription;