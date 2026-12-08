import { ArrowRight, ArrowUpRight } from 'lucide-react'

/** Typographic mark: an open circle with a horizon crossbar, reading as a "G" and a rising sun. */
export function LogoMark({ className = 'h-10 w-10', tone = 'dark' }) {
  const fg = tone === 'light' ? '#ffffff' : 'var(--color-brand)'
  const accent = 'var(--color-accent)'
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M31.5 11.5A14 14 0 1 0 34 20"
        fill="none"
        stroke={fg}
        strokeWidth="3.2"
        strokeLinecap="square"
      />
      <path d="M20 20h14" stroke={accent} strokeWidth="3.2" />
      <path d="M12 26.5h16" stroke={fg} strokeWidth="1.6" opacity=".55" />
    </svg>
  )
}

export function Logo({ tone = 'dark', name, compact = false }) {
  const light = tone === 'light'
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="HASP home">
      <LogoMark tone={tone} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-extrabold tracking-[-0.02em] ${
            light ? 'text-white' : 'text-brand-deep'
          }`}
        >
          HASP
        </span>
        {!compact && (
          <span
            className={`mt-1 hidden max-w-[210px] text-[11.5px] leading-[1.25] font-medium sm:block ${
              light ? 'text-white/75' : 'text-stone'
            }`}
          >
            {name}
          </span>
        )}
      </span>
    </a>
  )
}

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-deep',
  light: 'bg-white text-brand-deep hover:bg-sage',
  olive: 'bg-accent text-brand-deep hover:bg-white',
  outline: 'border border-ink/20 text-ink hover:border-brand hover:text-brand',
  outlineLight: 'border border-white/45 text-white hover:bg-white hover:text-brand-deep',
}

export function Button({ as = 'a', variant = 'primary', className = '', children, arrow = true, ...props }) {
  const Tag = as
  return (
    <Tag
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[2px] px-6 text-[15px] font-semibold transition-colors duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {arrow && (
        <ArrowRight
          size={17}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </Tag>
  )
}

export function TextLink({ href = '#', children, tone = 'dark', className = '' }) {
  const color = tone === 'light' ? 'text-white' : 'text-brand'
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[15px] font-semibold ${color} ${className}`}
    >
      <span className="bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 [background-image:linear-gradient(currentColor,currentColor)] group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowUpRight
        size={17}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export function Label({ children, tone = 'dark' }) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-[14px] font-semibold ${
        tone === 'light' ? 'text-accent' : 'text-brand'
      }`}
    >
      <span className={`h-px w-8 ${tone === 'light' ? 'bg-accent' : 'bg-brand'}`} />
      {children}
    </p>
  )
}

export function SectionHead({ label, title, children, tone = 'dark', aside }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <Label tone={tone}>{label}</Label>
        <h2
          className={`text-[34px] leading-[1.06] font-semibold sm:text-[44px] lg:text-[52px] ${
            tone === 'light' ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
      </div>
      {(children || aside) && (
        <div className="lg:col-span-4 lg:col-start-9">
          {children && (
            <p className={`text-[17px] leading-relaxed ${tone === 'light' ? 'text-white/75' : 'text-stone'}`}>
              {children}
            </p>
          )}
          {aside}
        </div>
      )}
    </div>
  )
}

export function Photo({ src, alt, className = '', imgClass = '', ...rest }) {
  return (
    <div className={`overflow-hidden bg-mist ${className}`} {...rest}>
      <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClass}`} />
    </div>
  )
}

export function PrototypeNote({ children, tone = 'dark' }) {
  return (
    <p className={`text-[13px] ${tone === 'light' ? 'text-white/55' : 'text-stone/80'}`}>{children}</p>
  )
}
