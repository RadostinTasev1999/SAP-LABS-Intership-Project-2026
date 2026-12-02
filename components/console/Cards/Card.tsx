import { CardProps } from "@/lib/definitions"

export default function Card({
    id,
    statistic,
    text
}: CardProps) {
    return (
        <article className={`flex flex-col justify-center min-h-[80px] px-3 py-2 b-white border border-gray-200 border-l-[3px] ${id === 1 && 'border-l-orange-400'} ${id === 2 && 'border-l-green-400'} ${id === 3 && 'border-l-cyan-400'} ${id === 4 && 'border-l-yellow-400'} ml-4 mt-4 mr-4 rounded-xl shadow-sm`}>
            <span className="text-[22px] font-bold leading-7 text-gray-800">
                {statistic}
            </span>
            <span className="text-xs text-gray-500 mt-0.5">
                {text}
            </span>
        </article>
    )
}