import { ChevronDown } from "lucide-react";

type DetailsItemProps = {
  index: number;
  question: string;
  answer: string;
};

export default function DetailsItem({
  index,
  question,
  answer,
}: DetailsItemProps) {
  return (
    <details
      className="group rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:p-8"
      open={index === 0}
    >
      <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left marker:content-none [&::-webkit-details-marker]:hidden">
        <span className="text-lg font-bold leading-7 text-slate-950">
          {question}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="mt-1 size-5 shrink-0 text-blue-700 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <p className="mt-4 border-t border-slate-200 pt-4 leading-7 text-slate-700">
        {answer}
      </p>
    </details>
  );
}
