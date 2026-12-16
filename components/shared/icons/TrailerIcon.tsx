import { SvgProps } from '@/lib/definitions'

export default function TrailerIcon({
  className = ""
}: SvgProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M17.5 14h4" />
      <path d="M4 6h12a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1 -1.5 1.5h-12a1.5 1.5 0 0 1 -1.5 -1.5v-7a1.5 1.5 0 0 1 1.5 -1.5Z" />
      <path d="M7 17.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    </svg>
  );
}
