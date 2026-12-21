// Dizayndagi SVG ikonkalar va bayroqlar (<use href="#icon-..."/> uchun) — sahifaga bir marta.
export default function SiteSprite() {
  return (
    <svg style={{ display: "none" }} aria-hidden="true">
      <symbol id="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13l4 4L19 7" />
      </symbol>
      <symbol id="icon-exchange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 7h12l-3.5-3.5M17 17H5l3.5 3.5" />
      </symbol>
      <symbol id="icon-target" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="2.25" />
      </symbol>
      <symbol id="icon-arrow-up-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7M9 7h8v8" />
      </symbol>
      <symbol id="icon-arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </symbol>
      <symbol id="icon-spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" />
      </symbol>
      <symbol id="icon-circle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
      </symbol>
      <symbol id="icon-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14" />
      </symbol>
      <symbol id="icon-diamond" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l9 9-9 9-9-9z" />
      </symbol>
      <symbol id="flag-uz" viewBox="0 0 60 40">
        <rect width="60" height="40" fill="#fff" />
        <rect width="60" height="12.5" fill="#0099B5" />
        <rect y="27.5" width="60" height="12.5" fill="#1EB53A" />
        <rect y="12.5" width="60" height="1.4" fill="#CE1126" />
        <rect y="26.1" width="60" height="1.4" fill="#CE1126" />
        <circle cx="10" cy="6.3" r="4.4" fill="#fff" />
        <circle cx="11.8" cy="6.3" r="3.7" fill="#0099B5" />
        <g fill="#fff">
          <circle cx="17.5" cy="3.2" r=".95" />
          <circle cx="21.5" cy="3.2" r=".95" />
          <circle cx="25.5" cy="3.2" r=".95" />
          <circle cx="15.5" cy="6.7" r=".95" />
          <circle cx="19.5" cy="6.7" r=".95" />
          <circle cx="23.5" cy="6.7" r=".95" />
          <circle cx="27.5" cy="6.7" r=".95" />
          <circle cx="17.5" cy="10.2" r=".95" />
          <circle cx="21.5" cy="10.2" r=".95" />
          <circle cx="25.5" cy="10.2" r=".95" />
        </g>
      </symbol>
      <symbol id="flag-ru" viewBox="0 0 60 40">
        <rect width="60" height="40" fill="#fff" />
        <rect y="13.33" width="60" height="13.34" fill="#0039A6" />
        <rect y="26.67" width="60" height="13.33" fill="#D52B1E" />
      </symbol>
      <symbol id="flag-en" viewBox="0 0 60 40">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="2.6" />
        <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
        <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8" />
      </symbol>
      <symbol id="flag-zh" viewBox="0 0 60 40">
        <rect width="60" height="40" fill="#EE1C25" />
        <g fill="#FFFF00">
          <polygon points="10.00,4.00 11.35,8.15 15.71,8.15 12.18,10.71 13.53,14.85 10.00,12.29 6.47,14.85 7.82,10.71 4.29,8.15 8.65,8.15" />
          <polygon points="18.29,5.03 19.24,3.93 18.49,2.69 19.83,3.26 20.78,2.16 20.66,3.61 21.99,4.18 20.58,4.50 20.45,5.95 19.70,4.70" />
          <polygon points="22.02,8.28 23.32,7.64 23.12,6.20 24.13,7.25 25.44,6.61 24.76,7.89 25.77,8.93 24.34,8.69 23.66,9.97 23.45,8.53" />
          <polygon points="22.08,13.45 23.53,13.40 23.93,12.00 24.43,13.37 25.88,13.31 24.73,14.21 25.23,15.57 24.03,14.76 22.88,15.66 23.28,14.26" />
          <polygon points="18.44,16.75 19.80,17.26 20.71,16.13 20.64,17.58 22.00,18.09 20.60,18.48 20.53,19.93 19.73,18.71 18.33,19.10 19.24,17.96" />
        </g>
      </symbol>
      <symbol id="icon-chevron-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9l6 6 6-6" />
      </symbol>
    </svg>
  );
}
