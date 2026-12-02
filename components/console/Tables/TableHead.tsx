import { TableHeadProps } from '@/lib/definitions'

export default function TableHead({
    id,
    text
}: TableHeadProps) {

    return (
        <th className={`py-4 ${id === 1 && 'pr-4'} ${id === 2 || id === 3 && 'px-4'} ${id === 4 && 'pl-4'} font-semibold`}>
            {text}
        </th>
    )
}