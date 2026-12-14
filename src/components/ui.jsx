import { ArrowRight, ArrowUpRight } from 'lucide-react'

const logoAsset = (name) => `${import.meta.env.BASE_URL}images/${name}.png`

/** The HASP circles mark (yellow and steel blue, white letters). Source is 288x157. */
export function LogoMark({ className = 'h-10' }) {
  return (
    <img
      src={logoAsset('hasp-mark')}
      width="288"
      height="157"
      alt=""
      className={`block w-auto max-w-none shrink-0 ${className}`}
    />
  )
}

/** Full stacked logo with the name; the white version is for dark backgrounds. */
export function LogoFull({ tone = 'dark', className = 'h-28' }) {
  return (
    <img
      src={logoAsset(tone === 'light' ? 'hasp-logo-white' : 'hasp-logo')}
      width="349"
      height="251"
      alt="HASP, Hellenic Association of Sustainability Professionals"
      className={`block w-auto max-w-none shrink-0 ${className}`}
    />
  )
}

/** Header lockup: circles mark beside the full name. */
export function Logo({ tone = 'dark', name }) {
  const light = tone === 'light'
  return (
    <a href="#home" className="flex items-center gap-3.5" aria-label="HASP home">
      <LogoMark className="h-10 sm:h-11" />
      <span
        className={`hidden max-w-[200px] font-display text-[13px] leading-[1.2] font-bold tracking-[-0.01em] sm:block ${
          light ? 'text-white' : 'text-grey'
        }`}
      >
        {name}
      </span>
    </a>
  )
}

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-deep',
  light: 'bg-white text-brand-deep hover:bg-sky',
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
      <span className="h-0.5 w-8 bg-lemon" />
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
