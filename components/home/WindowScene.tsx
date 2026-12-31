// The window the app gives as a badge (videres_wealth, assets/images/level_window.svg), drawn large:
// open shutters, an evening behind the panes, the sill in the foreground.
export function WindowScene({ className }: { className?: string }) {
  const slats = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg viewBox="0 0 520 480" className={className} role="img" aria-label="An arched window with its shutters open on hills at sunset">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7E9A96" />
          <stop offset="0.75" stopColor="#EBCB86" />
        </linearGradient>
        <clipPath id="panes"><path d="M160 400V180a100 100 0 0 1 200 0v220Z" /></clipPath>
      </defs>

      {/* The wall's shade around the opening. */}
      <path d="M136 412V180a124 124 0 0 1 248 0v232Z" fill="#3A2C22" opacity="0.14" transform="translate(10 12)" />

      <g clipPath="url(#panes)">
        <rect x="160" y="70" width="200" height="340" fill="url(#sky)" />
        <circle cx="300" cy="268" r="34" fill="#FBF1D6" />
        <path d="M150 318q50-44 108-8t112-14v120H150Z" fill="#8DA39A" />
        <path d="M150 352q64-40 118-6t102-14v90H150Z" fill="#56706D" />
        <path d="M150 384q70-26 120-4t100-6v40H150Z" fill="#3F5653" />
        <g fill="#2F423F">
          <path d="M196 376q-9-34 0-62q9 28 0 62Z" />
          <path d="M214 380q-7-26 0-46q7 20 0 46Z" />
        </g>
      </g>

      {/* Frame and bars. */}
      <path d="M148 404V180a112 112 0 0 1 224 0v224" fill="none" stroke="#FDFCF8" strokeWidth="24" />
      <path d="M260 72v332M160 180h200M160 292h200" stroke="#FDFCF8" strokeWidth="10" />
      <path d="M160 400V180a100 100 0 0 1 200 0v220" fill="none" stroke="#3A2C22" strokeOpacity="0.16" strokeWidth="3" />

      {/* Shutters, in the app's terracotta: the left one lit, the right one in shade. */}
      <path d="M134 168 46 138v300l88-26Z" fill="#B4532A" />
      <path d="M386 168l88-30v300l-88-26Z" fill="#97431F" />
      <g fill="none" strokeWidth="9" strokeLinecap="round">
        {slats.map((i) => <path key={`l${i}`} d={`M64 ${182 + i * 34}l52 ${10 - i * 2.4}`} stroke="#8A3E1E" />)}
        {slats.map((i) => <path key={`r${i}`} d={`M456 ${182 + i * 34}l-52 ${10 - i * 2.4}`} stroke="#74331A" />)}
      </g>

      {/* Sill, and a plant on it. */}
      <rect x="112" y="404" width="296" height="28" rx="5" fill="#FDFCF8" />
      <path d="M124 432h272l-10 14H134Z" fill="#3A2C22" opacity="0.18" />
      <g>
        <path d="M206 372c-4-30-26-34-34-50c26 2 36 18 38 34c0-24 8-40 26-50c4 22-10 34-18 66Z" fill="#6E8B88" />
        <path d="M208 372c10-20 24-26 42-26c-6 18-22 24-34 28Z" fill="#56706D" />
        <path d="M180 370h58l-8 36h-42Z" fill="#C49A3C" />
        <path d="M212 370h26l-8 36h-20Z" fill="#8A6A28" opacity="0.45" />
      </g>
    </svg>
  );
}
