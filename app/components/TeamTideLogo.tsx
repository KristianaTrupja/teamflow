type TeamTideLogoProps = {
  className?: string;
  title?: string;
};

export default function TeamTideLogo({ className, title = "TeamTide logo" }: TeamTideLogoProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="teamtide-bg" x1="8" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4F5DF4" />
          <stop offset="0.58" stopColor="#5C3BDF" />
          <stop offset="1" stopColor="#28C4FF" />
        </linearGradient>
        <linearGradient id="teamtide-wave" x1="11" y1="22" x2="37" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F7FEFF" />
          <stop offset="1" stopColor="#D8F6FF" />
        </linearGradient>
      </defs>

      <rect x="2.5" y="2.5" width="43" height="43" rx="13" fill="url(#teamtide-bg)" />
      <path
        d="M10 23.4C13.3 20.6 17.6 19.9 21.4 21.3C24.9 22.6 28.3 22.1 31.2 19.9C32.8 18.7 34.4 17 35.9 14.7"
        stroke="#DFF8FF"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M10.2 28.8C13.2 26.2 17.6 25.4 21.2 26.6C24.8 27.8 28.6 27.5 31.7 24.8C33.4 23.3 34.8 21.5 36.1 19.5"
        stroke="url(#teamtide-wave)"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="34.8" cy="14.2" r="2.15" fill="#FDD068" />
      <path d="M24.1 11.7L20.8 34.3" stroke="#EAFBFF" strokeWidth="2.9" strokeLinecap="round" />
      <path d="M16.8 15.9H31.4" stroke="#EAFBFF" strokeWidth="2.9" strokeLinecap="round" />
    </svg>
  );
}
