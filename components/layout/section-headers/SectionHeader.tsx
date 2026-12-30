type SectionHeaderProps = {
  eyebrow: string;
  heading: string;
  description: string;
};

export default function SectionHeader({
  eyebrow,
  heading,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl text-left sm:mb-14">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] sm:text-4xl">
        {heading}
      </h2>
      <p className="mt-4 text-base leading-7 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
        {description}
      </p>
    </div>
  );
}
