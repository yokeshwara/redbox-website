export function DragonIcon({ className = "w-12 h-12" }) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dragon Head */}
      <path
        d="M 60 80 Q 50 70 50 60 Q 50 40 70 40 Q 85 40 95 50 L 100 45 Q 105 40 115 45 Q 125 50 130 60"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="currentColor"
        opacity="0.8"
      />
      
      {/* Dragon Snout */}
      <path
        d="M 130 60 Q 150 55 160 65 Q 165 70 162 80"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />

      {/* Dragon Eye */}
      <circle cx="110" cy="55" r="3" fill="currentColor" />
      <circle cx="110" cy="55" r="6" stroke="currentColor" strokeWidth="1" fill="none" />

      {/* Dragon Horns */}
      <path d="M 75 40 Q 70 25 75 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 120 40 Q 130 20 135 10" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Dragon Body */}
      <path
        d="M 95 50 Q 80 90 85 130 Q 90 150 105 160"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Dragon Tail */}
      <path
        d="M 105 160 Q 120 165 140 160 Q 155 155 165 140"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Dragon Fins/Wings */}
      <ellipse cx="75" cy="100" rx="20" ry="12" fill="currentColor" opacity="0.6" transform="rotate(-30 75 100)" />
      <ellipse cx="115" cy="110" rx="20" ry="12" fill="currentColor" opacity="0.6" transform="rotate(30 115 110)" />

      {/* Decorative Scales */}
      <circle cx="95" cy="80" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="95" cy="95" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="95" cy="110" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="95" cy="125" r="2" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
