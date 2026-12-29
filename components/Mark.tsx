const RING = 'M367.2 168A153 153 0 1 0 377.5 320L327.2 320A110 110 0 1 1 309.8 168Z'

/** La marque Subleet. Sans `bars`, seuls l'anneau et le disque sont tracés. */
export default function Mark({ bars = true, className }: { bars?: boolean; className?: string }) {
  return (
    <svg viewBox="87 100 347 306" className={className} fill="currentColor" aria-hidden="true">
      <path d={RING} />
      <circle cx="206" cy="247" r="48" />
      {bars && (
        <>
          <rect x="269" y="193" width="165" height="39" rx="6" />
          <rect x="269" y="256" width="145" height="39" rx="6" />
        </>
      )}
    </svg>
  )
}
