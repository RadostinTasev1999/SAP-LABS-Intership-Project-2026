import { Mail } from "lucide-react";

type AdditionalInfoProps = {
  heading: string;
  text: string;
  linkText: string;
};

export default function AdditionalInfo({
  heading,
  text,
  linkText,
}: AdditionalInfoProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <h3 className="text-lg font-bold text-slate-950">{heading}</h3>
        <p className="mt-1 text-slate-700">{text}</p>
      </div>
      <a
        href="mailto:support@shippers.com"
        className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:self-auto"
      >
        <Mail aria-hidden="true" className="size-4" />
        {linkText}
      </a>
    </div>
  );
}
