import { Check, ArrowRight, CreditCard, LockKeyhole } from 'lucide-react'
import { benefits, img, membersFeatures, pathways } from '../data/content'
import { useLang } from '../i18n'
import { Button, Label, Photo, PrototypeNote, TextLink } from './ui'
import { WaveLines } from './Brand'

export default function Membership({ onJoin }) {
  const { t } = useLang()
  return (
    <section className="bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <Photo
              src={img('membership')}
              alt="Professionals attending a workshop presentation"
              className="aspect-[4/3] lg:sticky lg:top-28 lg:aspect-[4/5]"
              imgClass="object-[100%_50%]"
            />
          </div>

          <div className="lg:col-span-7">
            <Label>{t('membershipLabel')}</Label>
            <h2 className="text-[38px] leading-[1.04] font-semibold sm:text-[52px] lg:text-[60px]">
              {t('membershipTitle')}
            </h2>
            <p className="mt-7 max-w-[600px] text-[18px] leading-relaxed text-ink/75">
              Membership connects you with peers who face the same challenges, gives you access to
              knowledge you can use, and helps build a stronger profession for Greece.
            </p>

            <ul className="mt-12 grid border-t border-brand/20 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <li
                  key={b.title}
                  className={`flex gap-4 border-b border-brand/20 py-6 ${i % 2 === 0 ? 'sm:pr-8' : 'sm:border-l sm:pl-8'}`}
                >
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center bg-brand text-white">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-tight">{b.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button as="button" type="button" onClick={() => onJoin()}>
                {t('join')}
              </Button>
              <TextLink href="#contact">Talk to the team</TextLink>
            </div>
          </div>
        </div>

        <div className="mt-24 lg:mt-32">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="text-[28px] font-semibold sm:text-[34px]">Membership pathways</h3>
            <PrototypeNote>Proposed structure for discussion. Categories and fees to be confirmed.</PrototypeNote>
          </div>
          <div className="mt-8 grid gap-px bg-ink/10 p-px md:grid-cols-3">
            {pathways.map((p) => (
              <article
                key={p.title}
                className="group flex min-h-[260px] flex-col justify-between bg-paper p-8 transition-colors duration-500 hover:bg-white lg:p-10"
              >
                <div>
                  <h4 className="font-display text-[26px] font-semibold tracking-tight">{p.title}</h4>
                  <p className="mt-3 max-w-[320px] text-[16px] leading-relaxed text-stone">{p.who}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onJoin(p.title)}
                  className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-brand"
                >
                  Express interest
                  <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Home page summary of membership. */
export function MembershipTeaser({ onJoin }) {
  const { t } = useLang()
  return (
    <section className="relative isolate overflow-hidden bg-sage py-24 text-brand-deep lg:py-32">
      <WaveLines className="-z-10" seed={2.5} opacity={0.45} />
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label>{t('membershipLabel')}</Label>
            <h2 className="text-[36px] leading-[1.05] font-semibold sm:text-[48px] lg:text-[56px]">
              {t('membershipTitle')}
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-8 lg:col-span-5 lg:col-start-8">
            <p className="text-[18px] leading-relaxed text-brand-deep/75">
              Connect with peers, access knowledge you can use and help build a stronger profession for
              Greece.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button as="button" type="button" onClick={() => onJoin()} variant="primary">
                {t('join')}
              </Button>
              <Button href="#membership" variant="outline" className="bg-white/60">
                Explore membership
              </Button>
            </div>
          </div>
        </div>
        <ul className="mt-16 grid border-t border-brand-deep/15 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.title} className="flex gap-4 border-b border-brand-deep/15 py-6 sm:pr-8">
              <Check size={18} strokeWidth={2.5} className="mt-1 shrink-0 text-brand" />
              <div>
                <h3 className="text-[18px] font-semibold tracking-tight">{b.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-brand-deep/70">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Banner on the Membership page pointing to the planned members' area. */
export function MembersAreaStrip() {
  return (
    <section className="bg-white pb-24 lg:pb-32">
      <div className="container-x">
        <a
          href="#members"
          className="group flex flex-col gap-6 bg-sand p-8 sm:flex-row sm:items-center sm:justify-between lg:p-12"
        >
          <div className="flex items-start gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center bg-brand text-white">
              <CreditCard size={22} />
            </span>
            <div>
              <h3 className="text-[24px] font-semibold tracking-tight">Members’ area and online payments</h3>
              <p className="mt-2 max-w-[620px] text-[16px] text-stone">
                Planned for a later phase: a private area for members, with online fee payment and renewal.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 text-[15px] font-semibold whitespace-nowrap text-brand">
            See what’s planned
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </section>
  )
}

/** Members' area page: a mock sign-in and the planned features. Front-end only. */
export function MembersArea({ onJoin }) {
  return (
    <section className="bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="border border-ink/10 bg-paper p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <LockKeyhole size={20} className="text-brand" />
              <h2 className="text-[24px] font-semibold">Member sign in</h2>
            </div>
            <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="member-email" className="block text-[14px] font-medium">
                Email
                <input id="member-email" type="email" disabled className="mt-2 min-h-12 w-full cursor-not-allowed rounded-[2px] border border-ink/15 bg-white px-4 text-[16px]" />
              </label>
              <label htmlFor="member-password" className="block text-[14px] font-medium">
                Password
                <input id="member-password" type="password" disabled className="mt-2 min-h-12 w-full cursor-not-allowed rounded-[2px] border border-ink/15 bg-white px-4 text-[16px]" />
              </label>
              <button type="submit" disabled className="min-h-12 w-full cursor-not-allowed rounded-[2px] bg-brand/40 text-[15px] font-semibold text-white">
                Sign in
              </button>
            </form>
            <p className="mt-6 text-[14px] text-stone">
              Sign-in opens in a later phase. Not a member yet?{' '}
              <button type="button" onClick={() => onJoin()} className="font-semibold text-brand underline-offset-4 hover:underline">
                Express your interest
              </button>
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Label>Planned for phase 2</Label>
          <h2 className="text-[32px] leading-[1.08] font-semibold sm:text-[42px]">What members will find here.</h2>
          <ul className="mt-10 grid gap-px bg-ink/10 p-px sm:grid-cols-2">
            {membersFeatures.map((f) => (
              <li key={f.title} className={`p-7 ${f.title === 'Online payments' ? 'bg-sage' : 'bg-white'}`}>
                <h3 className="text-[18px] font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone">{f.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13px] text-stone">
            Proposed scope for discussion. In WordPress this is typically a membership plugin with a payment
            gateway (card payments through a provider such as Stripe or a Greek bank/payment service).
          </p>
        </div>
      </div>
    </section>
  )
}
