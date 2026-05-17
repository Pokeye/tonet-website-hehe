type SectionDividerProps = {
  flip?: boolean
}

export function SectionDivider({ flip }: SectionDividerProps) {
  return (
    <div aria-hidden="true" className="relative -my-1">
      <svg
        className={
          'block h-10 w-full text-puce/35 md:h-14 ' + (flip ? 'rotate-180' : '')
        }
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,64 C180,110 360,12 540,52 C720,92 900,150 1080,92 C1260,34 1380,20 1440,30 L1440,120 L0,120 Z" />
      </svg>
    </div>
  )
}
