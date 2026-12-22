import { TableHeadProps } from "@/lib/definitions";

export default function TableHead({ id, text }: TableHeadProps) {
  return (
    <th
      className={`py-4 ${id === 1 && "pr-4"} ${id === 2 && "px-4"} font-semibold`}
    >
      {id === 2 || id === 3 || id === 7 ? (
        <span className="flex justify-center">
          <p>{text}</p>
        </span>
      ) : (
        text
      )}
    </th>
  );
}
