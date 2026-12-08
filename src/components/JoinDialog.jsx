import { useEffect, useRef, useState } from 'react'
import { X, Check } from 'lucide-react'
import { pathways } from '../data/content'
import { useLang } from '../i18n'
import { LogoMark } from './ui'

const field =
  'mt-2 min-h-12 w-full rounded-[2px] border border-ink/20 bg-white px-4 text-[16px] text-ink focus:border-brand focus:outline-none'

/** Membership expression-of-interest form. Front-end only: nothing is submitted. */
export default function JoinDialog({ open, pathway, onClose }) {
  const { t } = useLang()
  const ref = useRef(null)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      setDone(false)
      setError('')
      d.showModal()
    } else if (!open && d.open) d.close()
  }, [open])

  const submit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!data.get('name') || !/^\S+@\S+\.\S+$/.test(data.get('email') || '')) {
      setError('Please add your name and a valid email address.')
      return
    }
    setDone(true)
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(640px,calc(100vw-24px))] max-w-none bg-transparent p-0 backdrop:bg-brand-deep/70 backdrop:backdrop-blur-sm"
      aria-labelledby="join-title"
    >
      <div className="relative max-h-[calc(100svh-24px)] overflow-y-auto bg-paper p-7 sm:p-12">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 grid h-11 w-11 place-items-center text-ink/60 hover:text-ink"
          aria-label="Close"
        >
          <X size={22} />
        </button>

        <LogoMark className="h-10 w-10" />
        {done ? (
          <div className="mt-8" role="status">
            <span className="grid h-10 w-10 place-items-center bg-brand text-white">
              <Check size={20} strokeWidth={2.5} />
            </span>
            <h2 id="join-title" className="mt-6 text-[32px] leading-[1.1] font-semibold">
              Thank you for your interest.
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-stone">
              In the live website, the membership team would be in touch with next steps. This is a
              prototype, so no information has been stored or sent.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 min-h-12 rounded-[2px] bg-brand px-6 text-[15px] font-semibold text-white hover:bg-brand-deep"
            >
              Back to the website
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="join-title" className="mt-8 text-[32px] leading-[1.1] font-semibold sm:text-[38px]">
              {t('join')}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-stone">
              Tell us a little about yourself and we will share how membership could work for you.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-[14px] font-medium" htmlFor="join-name">
                Full name
                <input id="join-name" name="name" autoComplete="name" className={field} />
              </label>
              <label className="text-[14px] font-medium" htmlFor="join-email">
                Email
                <input id="join-email" name="email" type="email" autoComplete="email" className={field} />
              </label>
              <label className="text-[14px] font-medium" htmlFor="join-org">
                Organisation
                <input id="join-org" name="org" autoComplete="organization" className={field} />
              </label>
              <label className="text-[14px] font-medium" htmlFor="join-path">
                Membership pathway
                <select id="join-path" name="pathway" defaultValue={pathway || pathways[0].title} key={pathway} className={field}>
                  {pathways.map((p) => (
                    <option key={p.title}>{p.title}</option>
                  ))}
                </select>
              </label>
              <label className="text-[14px] font-medium sm:col-span-2" htmlFor="join-role">
                Your role or area of expertise
                <input id="join-role" name="role" placeholder="e.g. ESG reporting lead" className={field} />
              </label>
            </div>

            {error && (
              <p className="mt-4 text-[14px] font-medium text-brand" role="alert">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-stone">Prototype form. Nothing is submitted.</p>
              <button type="submit" className="min-h-12 rounded-[2px] bg-brand px-7 text-[15px] font-semibold text-white hover:bg-brand-deep">
                Send expression of interest
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}
