import { useState } from 'react'
import { Check, Linkedin, Instagram, Youtube, Facebook, Mail, MapPin, Phone, ArrowUp } from 'lucide-react'
import { footerColumns, img } from '../data/content'
import { useLang } from '../i18n'
import { LangSwitch } from './Header'
import { LogoFull } from './ui'
import { EaspLogo } from './Brand'

export function Newsletter() {
  const { t } = useLang()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState('idle') // idle | error | done

  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email) || !consent) return setState('error')
    setState('done')
  }

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-x">
        <div className="relative isolate overflow-hidden bg-brand-deep px-6 py-16 text-white sm:px-12 lg:px-20 lg:py-24">
          <img src={img('newsletter')} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-deep/95 via-brand-deep/85 to-brand-deep/40" />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="mb-5 text-[14px] font-semibold text-accent">Newsletter</p>
              <h2 className="text-[34px] leading-[1.06] font-semibold sm:text-[46px] lg:text-[54px]">
                {t('newsletterTitle')}
              </h2>
              <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-white/75">
                A considered monthly briefing on events, policy developments and new resources for
                sustainability professionals in Greece.
              </p>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              {state === 'done' ? (
                <div className="flex items-start gap-4 border border-white/25 bg-white/5 p-6" role="status">
                  <span className="grid h-8 w-8 shrink-0 place-items-center bg-accent text-brand-deep">
                    <Check size={18} strokeWidth={2.5} />
                  </span>
                  <div>
                    <p className="text-[18px] font-semibold">Thank you for subscribing.</p>
                    <p className="mt-1 text-[15px] text-white/70">
                      This is a prototype, so no email has been stored or sent.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <label htmlFor="newsletter-email" className="text-[14px] font-medium text-white/80">
                    Email address
                  </label>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organisation.gr"
                      className="min-h-14 flex-1 rounded-[2px] border border-white/30 bg-white/10 px-5 text-[16px] text-white placeholder:text-white/45 focus:border-accent focus:bg-white/15 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="min-h-14 rounded-[2px] bg-accent px-7 text-[15px] font-semibold text-brand-deep transition-colors hover:bg-white"
                    >
                      {t('subscribe')}
                    </button>
                  </div>
                  <label htmlFor="newsletter-consent" className="mt-5 flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-white/70">
                    <input
                      id="newsletter-consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
                    />
                    I agree to receive the newsletter and accept the privacy policy.
                  </label>
                  {state === 'error' && (
                    <p className="mt-3 text-[14px] font-medium text-accent" role="alert">
                      Please enter a valid email address and accept the privacy policy.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const socials = [
  { label: 'LinkedIn', Icon: Linkedin },
  { label: 'Instagram', Icon: Instagram },
  { label: 'Facebook', Icon: Facebook },
  { label: 'YouTube', Icon: Youtube },
]

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-brand-deep text-white">
      <div className="container-x pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" aria-label="HASP home" className="inline-block">
              <LogoFull tone="light" className="h-24 sm:h-28" />
            </a>
            <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed text-white/65">
              An independent professional community bringing together the people and organisations
              advancing sustainability in Greece.
            </p>
            <div className="mt-8 inline-flex items-center gap-4 bg-white px-4 py-3">
              <EaspLogo className="h-7" />
              <span className="text-[12.5px] leading-tight font-medium text-ink">Member of EASP</span>
            </div>
            <ul className="mt-8 flex gap-2">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#contact"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center border border-white/20 text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-brand-deep"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[14px] font-semibold text-accent">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-[15px] text-white/75 transition-colors hover:text-white">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-semibold text-accent">{t('contact')}</h3>
            <ul className="mt-5 space-y-4 text-[15px] text-white/75">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>Office address to be confirmed<br />Athens, Greece</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>info@hasp.example</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-accent" />
                <span className="whitespace-nowrap">+30 210 000 0000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/15 pt-8 text-[13.5px] text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 Hellenic Association of Sustainability Professionals. Website prototype with placeholder content.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#contact" className="hover:text-white">Privacy policy</a>
            <a href="#contact" className="hover:text-white">Cookie policy</a>
            <a href="#contact" className="hover:text-white">Accessibility</a>
            <LangSwitch tone="light" />
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="grid h-10 w-10 place-items-center border border-white/20 text-white/80 hover:border-white hover:text-white" aria-label="Back to top">
              <ArrowUp size={17} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
