import { useState } from 'react'
import { Check, Mail, MapPin, Phone } from 'lucide-react'
import { img } from '../data/content'
import { Photo } from './ui'

const field =
  'mt-2 min-h-12 w-full rounded-[2px] border border-ink/20 bg-white px-4 text-[16px] text-ink focus:border-brand focus:outline-none'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    if (!d.get('name') || !/^\S+@\S+\.\S+$/.test(d.get('email') || '') || !d.get('message')) {
      setError('Please fill in your name, a valid email and a message.')
      return
    }
    setSent(true)
  }

  return (
    <section className="bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex items-start gap-4 bg-sage p-8" role="status">
              <span className="grid h-9 w-9 shrink-0 place-items-center bg-brand text-white">
                <Check size={18} strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-[20px] font-semibold">Thank you, your message is ready.</p>
                <p className="mt-1 text-[15px] text-stone">This is a prototype, so nothing has been sent.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="text-[30px] font-semibold">Send us a message</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label htmlFor="c-name" className="text-[14px] font-medium">
                  Full name
                  <input id="c-name" name="name" autoComplete="name" className={field} />
                </label>
                <label htmlFor="c-email" className="text-[14px] font-medium">
                  Email
                  <input id="c-email" name="email" type="email" autoComplete="email" className={field} />
                </label>
                <label htmlFor="c-topic" className="text-[14px] font-medium sm:col-span-2">
                  Topic
                  <select id="c-topic" name="topic" className={field}>
                    <option>Membership</option>
                    <option>Events and activities</option>
                    <option>Partnerships and collaboration</option>
                    <option>Press and media</option>
                    <option>Other</option>
                  </select>
                </label>
                <label htmlFor="c-message" className="text-[14px] font-medium sm:col-span-2">
                  Message
                  <textarea id="c-message" name="message" rows={6} className={`${field} py-3`} />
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
                  Send message
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5">
          <Photo src={img('contact')} alt="Bright meeting space" className="aspect-[4/3]" />
          <ul className="mt-8 space-y-5 text-[16px]">
            <li className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-brand" />
              <span>Office address to be confirmed<br />Athens, Greece</span>
            </li>
            <li className="flex gap-3">
              <Mail size={20} className="mt-0.5 shrink-0 text-brand" />
              <span>info@hasp.example</span>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="mt-0.5 shrink-0 text-brand" />
              <span className="whitespace-nowrap">+30 210 000 0000</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
