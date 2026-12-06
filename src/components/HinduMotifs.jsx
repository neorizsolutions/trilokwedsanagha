export function MandalaWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="105" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 4" />
      <circle cx="200" cy="200" r="65" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 200 200)`}>
          <path
            d="M200 28 C215 70, 215 110, 200 135 C185 110, 185 70, 200 28 Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <path
            d="M200 135 C208 158, 208 178, 200 192 C192 178, 192 158, 200 135 Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </g>
      ))}
    </svg>
  );
}

export function LotusDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center space-x-3 ${className}`} aria-hidden="true">
      <div className="h-px bg-gold/60 w-14 sm:w-24"></div>
      <svg className="w-7 h-5 text-gold-dark shrink-0" viewBox="0 0 36 24" fill="none">
        <path
          d="M18 3C15 8 15 14 18 19C21 14 21 8 18 3Z"
          stroke="currentColor"
          strokeWidth="1.3"
          fill="currentColor"
          fillOpacity="0.15"
        />
        <path
          d="M18 19C12 16 9 11 10 6C13 9 16 14 18 19Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M18 19C24 16 27 11 26 6C23 9 20 14 18 19Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M7 18C11 19.5 14.5 20 18 20C21.5 20 25 19.5 29 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <div className="h-px bg-gold/60 w-14 sm:w-24"></div>
    </div>
  );
}

export function DiyaIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3C10.7 5.2 10.7 7.1 12 8.8C13.3 7.1 13.3 5.2 12 3Z"
        fill="currentColor"
      />
      <path
        d="M4.5 12.5C5.2 16.5 8.2 19 12 19C15.8 19 18.8 16.5 19.5 12.5H4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 21H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
