import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight, LockKeyhole } from 'lucide-react'
import { navItems } from '../data/content'
import { useLang } from '../i18n'
import { Logo } from './ui'

export function LangSwitch({ tone = 'dark', className = '' }) {
  const { lang, setLang } = useLang()
  const light = tone === 'light'
  return (
    <div className={`flex items-center gap-1 text-[13px] font-semibold ${className}`} role="group" aria-label="Language">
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
                  : 'text-brand'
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

export default function Header({ route, onJoin }) {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [route])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  const light = route === 'home' && !solid

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div
        className={`overflow-hidden bg-brand-deep text-white transition-[max-height] duration-500 ${
          scrolled ? 'max-h-0' : 'max-h-10'
        }`}
      >
        <div className="container-x flex h-10 items-center justify-between gap-4 text-[13px] xl:max-w-[1440px]">
          <p className="hidden text-white/70 sm:block">{t('easpMember')}</p>
          <div className="ml-auto flex items-center gap-5">
            <a href="#members" className="inline-flex items-center gap-1.5 text-white/85 hover:text-white">
              <LockKeyhole size={14} />
              {t('members')}
            </a>
            <LangSwitch tone="light" />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-[background-color,box-shadow,padding] duration-500 ${
          solid ? 'bg-white/95 py-3 shadow-[0_1px_0_rgba(36,42,39,0.08)] backdrop-blur-md' : 'py-5'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6 xl:max-w-[1440px]">
          <Logo tone={light ? 'light' : 'dark'} name={t('orgName')} />

          <nav className="hidden xl:block" aria-label="Main">
            <ul className="flex items-center gap-5 2xl:gap-7">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={route === item.id ? 'page' : undefined}
                    className={`relative py-2 text-[14px] font-medium whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      light ? 'text-white/85 after:bg-white hover:text-white' : 'text-ink/80 after:bg-brand hover:text-brand'
                    } ${route === item.id ? '!text-brand after:scale-x-100' : 'after:scale-x-0'}`}
                  >
                    {t(item.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onJoin()}
              className={`hidden min-h-11 items-center gap-2 rounded-[2px] px-5 text-[14.5px] font-semibold whitespace-nowrap transition-colors duration-300 md:inline-flex ${
                light ? 'bg-white text-brand-deep hover:bg-sage' : 'bg-brand text-white hover:bg-brand-deep'
              }`}
            >
              {t('join')}
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className={`grid h-11 w-11 place-items-center xl:hidden ${light ? 'text-white' : 'text-ink'}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 bg-white ${scrolled ? 'top-[68px]' : 'top-[108px]'} transition-[opacity,visibility] duration-300 xl:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="container-x flex h-full flex-col overflow-y-auto pt-6 pb-10">
          <ul className="border-t border-ink/10">
            {[{ id: 'home', key: 'home' }, ...navItems, { id: 'members', key: 'members' }].map((item) => (
              <li key={item.id} className="border-b border-ink/10">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-4 font-display text-[22px] font-semibold tracking-tight hover:text-brand ${
                    route === item.id ? 'text-brand' : 'text-ink'
                  }`}
                >
                  {t(item.key)}
                  <ArrowRight size={20} className="text-accent" />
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
              className="rounded-[2px] bg-brand px-6 py-4 text-[16px] font-semibold text-white"
            >
              {t('join')}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
