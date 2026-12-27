export default function CompanyLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 120"
      width="300px"
      height="auto"
    >
      <defs>
        <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      <text
        x="30"
        y="85"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontSize="48"
        letterSpacing="1.5"
        fill="#0F172A"
      >
        SHIPPERS
        <tspan dx="12" fill="url(#blueGrad)">
          OS
        </tspan>
      </text>
    </svg>
  );
}
