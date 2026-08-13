export default function CarIllustration({ accent = "#e3ab46", className = "" }) {
  return (
    <svg
      viewBox="0 0 320 140"
      className={className}
      role="img"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M28 96c2-14 10-24 26-28l22-22c6-6 14-10 24-10h72c12 0 22 4 30 12l18 18 46 8c10 2 18 10 18 20v6c0 6-4 10-10 10h-10a26 26 0 0 1-52 0h-92a26 26 0 0 1-52 0H38c-6 0-11-5-10-14Z"
        fill={accent}
        fillOpacity="0.18"
        stroke={accent}
        strokeOpacity="0.8"
        strokeWidth="2.5"
      />
      <path
        d="M92 64l16-16c5-5 11-8 18-8h44c8 0 15 3 21 9l15 15H92Z"
        fill={accent}
        fillOpacity="0.25"
      />
      <circle cx="96" cy="110" r="17" stroke={accent} strokeWidth="3" fill="#101114" />
      <circle cx="96" cy="110" r="7" fill={accent} fillOpacity="0.6" />
      <circle cx="240" cy="110" r="17" stroke={accent} strokeWidth="3" fill="#101114" />
      <circle cx="240" cy="110" r="7" fill={accent} fillOpacity="0.6" />
      <path d="M270 84h16" stroke={accent} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
