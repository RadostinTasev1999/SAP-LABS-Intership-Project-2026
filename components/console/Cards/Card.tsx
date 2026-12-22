type CardPropTypes = {
  statistic: number;
  text: string;
  id?: number;
};

export default function Card({ statistic, text, id }: CardPropTypes) {
  return (
    <article
      className={`flex flex-col justify-center min-h-[80px] px-3 py-2 b-white border border-gray-200 border-l-[3px] ${id === 1 && "border-l-orange-400"} ${id === 2 && "border-l-green-400"} border-l-blue-400 ml-4 mt-4 mr-4 rounded-xl shadow-sm`}
    >
      <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {text}
      </span>
      <span className="mt-1 text-2xl font-bold leading-none tracking-tight text-gray-900">
        {statistic}
      </span>
    </article>
  );
}
