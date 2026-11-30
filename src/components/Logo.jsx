export default function Logo({ inverse = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${inverse ? 'text-white' : 'text-grafito'} ${className}`}>
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#C8102E" />
        <path d="M10.5 12a5.5 5.5 0 0 1 11 0" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <rect x="8" y="11" width="16" height="2.75" rx="1.375" fill="#fff" />
        <path d="M9.4 14.6h13.2l-1.5 9.2a2 2 0 0 1-2 1.7h-6.2a2 2 0 0 1-2-1.7z" fill="#fff" />
      </svg>
      <span className="text-[1.125rem] leading-none [font-stretch:112%] tracking-[-0.01em]">
        <span className="font-medium">Plásticos</span> <span className="font-extrabold">Basilio</span>
      </span>
    </span>
  )
}
