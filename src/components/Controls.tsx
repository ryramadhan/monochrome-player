import React from 'react'

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  isPrimary?: boolean
}

function IconButton({ label, isPrimary, className, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={[
        'inline-flex items-center justify-center rounded-full border border-subtle bg-panel px-3 py-3',
        'transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.99]',
        'focus:outline-none focus-visible:border-[rgba(245,245,245,0.18)]',
        isPrimary ? 'bg-panel-2' : '',
        className ?? '',
      ].join(' ')}
      {...props}
    />
  )
}

function Icon({ children }: { children: React.ReactNode }) {
  return <span className="block h-5 w-5 text-[#f5f5f5]">{children}</span>
}

export function Controls({
  isPlaying,
  onPrev,
  onToggle,
  onNext,
}: {
  isPlaying: boolean
  onPrev: () => void
  onToggle: () => void
  onNext: () => void
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      <IconButton label="Previous" onClick={onPrev}>
        <Icon>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 20L9 12l10-8v16Z" />
            <path d="M5 5v14" />
          </svg>
        </Icon>
      </IconButton>

      <IconButton label={isPlaying ? 'Pause' : 'Play'} onClick={onToggle} isPrimary className="px-4">
        <Icon>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 5h3v14H7V5Zm7 0h3v14h-3V5Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l12-7-12-7Z" />
            </svg>
          )}
        </Icon>
      </IconButton>

      <IconButton label="Next" onClick={onNext}>
        <Icon>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 4l10 8-10 8V4Z" />
            <path d="M19 5v14" />
          </svg>
        </Icon>
      </IconButton>
    </div>
  )
}

