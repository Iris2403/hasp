import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { navItems } from '../data/content'
import { useLang } from '../i18n'
import { Logo } from './ui'

export function LangSwitch({ tone = 'dark', className = '' }) {
  const { lang, setLang } = useLang()
  const light = tone === 'light'
  return (
    <div
      className={`flex items-center gap-1 text-[13px] font-semibold ${className}`}
      role="group"
      aria-label="Language"
    >
      {['el', 'en'].map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span className={`mx-1 h-3 w-px ${light ? 'bg-white/35' : 'bg-ink/20'}`} />}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`min-h-9 px-1 uppercase transition-colors ${
              lang === code
                ? light
                  ? 'text-white'
                  : 'text-forest'
                : light
                  ? 'text-white/55 hover:text-white'
                  : 'text-ink/45 hover:text-ink'
            }`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  )
}

export default function Header({ onJoin }) {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section in view.
  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean)
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
          else setActive((cur) => (cur === e.target.id ? '' : cur))
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => sectionObserver.observe(s))
    return () => sectionObserver.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  const tone = solid ? 'dark' : 'light'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        solid ? 'bg-white/95 py-3 shadow-[0_1px_0_rgba(36,42,39,0.08)] backdrop-blur-md' : 'py-5'
      }`}
    >
      <div className="container-x flex items-center justify-between gap-6 xl:max-w-[1440px]">
        <Logo tone={tone} name={t('orgName')} />

        <nav className="hidden xl:block" aria-label="Main">
          <ul className="flex items-center gap-5 2xl:gap-7">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative py-2 text-[14px] font-medium whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    solid
                      ? 'text-ink/80 after:bg-forest hover:text-forest'
                      : 'text-white/85 after:bg-white hover:text-white'
                  } ${active === item.id ? (solid ? '!text-forest after:scale-x-100' : '!text-white after:scale-x-100') : ''}`}
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <LangSwitch tone={tone} className="hidden sm:flex xl:hidden 2xl:flex" />
          <button
            type="button"
            onClick={onJoin}
            className={`hidden min-h-11 items-center gap-2 rounded-[2px] px-5 text-[14.5px] font-semibold whitespace-nowrap transition-colors duration-300 md:inline-flex ${
              solid ? 'bg-forest text-white hover:bg-deep' : 'bg-white text-deep hover:bg-sage'
            }`}
          >
            {t('join')}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center xl:hidden ${solid ? 'text-ink' : 'text-white'}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[68px] bottom-0 bg-white transition-[opacity,visibility] duration-300 xl:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="container-x flex h-full flex-col overflow-y-auto pt-6 pb-10">
          <ul className="border-t border-ink/10">
            {navItems.map((item) => (
              <li key={item.id} className="border-b border-ink/10">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-[24px] font-semibold tracking-tight text-ink hover:text-forest"
                >
                  {t(item.key)}
                  <ArrowRight size={20} className="text-olive" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-5 pt-10">
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onJoin()
              }}
              className="min-h-13 rounded-[2px] bg-forest px-6 py-4 text-[16px] font-semibold text-white"
            >
              {t('join')}
            </button>
            <LangSwitch />
          </div>
        </div>
      </div>
    </header>
  )
}
