import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, ArrowUpRight, Building2, CheckCircle2, Sparkles, Users,
} from 'lucide-react'

import { RevealOnScroll } from '@/components/RevealOnScroll'
import { LIVE_URL } from '@/lib/links'
import { languageAlternates } from '@/lib/i18n'

// How Hey Markham is sold: free for residents, an annual subscription for municipalities, and an optional
// premium tier for residents. English only for now (not in TRANSLATED_PATHS), so /zh and /fr link here.
//
// Keep it to what is true today. "What a subscription covers" lists only what the app and live assistant
// already do (see lib/releases.ts and the home page). No prices, customers, figures or partners: none is
// approved to publish. Hosting is described without naming a cloud provider.

export const metadata: Metadata = {
  title: 'Hey Markham for Municipalities',
  description:
    'How Hey Markham works for cities: free for residents, an annual subscription for municipalities priced by population, usually after a paid pilot, and an optional premium tier for residents. Built and run by AydenAIT Solutions.',
  alternates: { canonical: '/municipalities', languages: languageAlternates('/municipalities') },
}

const plans = [
  {
    Icon: Users,
    who: 'Residents',
    title: 'Free to ask',
    description:
      'Residents ask Hey Markham their questions for free, in the browser with no account needed, and in the iPhone and Android app.',
  },
  {
    Icon: Building2,
    who: 'Municipalities',
    title: 'Annual subscription',
    description:
      'A city subscribes to bring Hey Markham to its residents. The subscription is priced by population, and most cities start with a paid pilot on their own information.',
  },
  {
    Icon: Sparkles,
    who: 'Residents who want more',
    title: 'Optional premium',
    description:
      'An optional paid tier for residents who want more from the app. Asking questions stays free for everyone.',
  },
]

// Only what Hey Markham already does; keep in step with the home page and lib/releases.ts
const covers = [
  'Answers from the city’s own official pages, with every source listed',
  'Questions by voice or text in English, French, Mandarin and Cantonese',
  'In the web browser and in the iPhone and Android app',
  'Residents pointed to whoever handles it, including agencies that aren’t the city',
  'Problem reports with a photo, checked before they go to the city',
  'Service updates and city news in the app’s inbox',
  'Published answers verified by a person against the official page',
  'Hosting, maintenance and updates, run by us',
]

// Why the model holds up: each point follows from how the product is built and sold today
const scale = [
  {
    title: 'Recurring revenue',
    description: 'Municipalities pay an annual subscription and renew it, rather than paying for a one-off project.',
  },
  {
    title: 'One product for every city',
    description: 'Each city runs the same product on its own official information, so an improvement made once reaches every city.',
  },
  {
    title: 'Easy to start',
    description: 'A pilot starts from the information already on the city’s public website, with no system to replace.',
  },
  {
    title: 'Free to residents',
    description: 'Residents never pay to ask, so nothing holds back the use that cities subscribe for.',
  },
]

// Why a city subscribes; keep in step with the home page's "Why Choose Hey Markham?"
const reasons = [
  { title: 'Fewer calls in the wrong place', description: 'Residents are sent to the department or agency that handles their request, including the ones that aren’t the city.' },
  { title: 'Answers you can audit', description: 'Every answer traces back to the pages it came from, and staff review the answers to the most common questions.' },
  { title: 'Less load on staff', description: 'Routine questions are answered around the clock, so staff can focus on the complex ones.' },
  { title: 'Privacy and accessibility first', description: 'Designed around Canadian privacy law and accessibility standards.' },
]

const steps = [
  {
    title: 'Talk to us',
    description: 'Tell us about your city and your residents’ most common questions. We share pricing for your population.',
  },
  {
    title: 'Paid pilot',
    description:
      'Hey Markham is set up on the information already on your public website, with no system to replace. You see how residents use it.',
  },
  {
    title: 'Annual subscription',
    description: 'If it works for your residents, continue on an annual subscription. Improvements to the product reach every city.',
  },
]

const h2 = 'text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white text-balance'
const eyebrow = 'text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-3'

export default function MunicipalitiesPage() {
  return (
    <div className="min-h-screen w-full bg-white dark:bg-slate-950">
      <RevealOnScroll />

      {/* Intro */}
      <section className="relative px-6 pt-14 pb-16 md:pt-20 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(98,125,152,0.18)_0%,transparent_65%)]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-wider text-primary-300 mb-3">For municipalities</p>
          <h1 className="animate-rise text-3xl md:text-5xl font-serif font-bold text-white mb-5 text-balance">
            Hey Markham for Municipalities
          </h1>
          <p className="animate-rise [animation-delay:100ms] text-lg md:text-xl text-slate-300 max-w-3xl mx-auto text-pretty">
            Hey Markham is a software product: an AI assistant that answers residents’ questions from a city’s own
            official information, and shows its sources. Residents use it for free. Municipalities subscribe.
          </p>
          <div className="animate-fade-up [animation-delay:150ms] mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
            >
              Contact us for pricing
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 font-medium transition-colors"
            >
              Try it live
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* The company and the product */}
      <section className="py-14 md:py-20 px-6">
        <div data-reveal className="max-w-3xl mx-auto">
          <p className={eyebrow}>Who makes it</p>
          <h2 className={`${h2} mb-5`}>One Product, Built and Run by AydenAIT Solutions</h2>
          <div className="space-y-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              AydenAIT Solutions is a software startup in Toronto. Hey Markham is our product: we build it, host it and
              keep improving it, and municipalities subscribe to it.
            </p>
            <p>
              Every city gets the same product, set up on its own official information, so an improvement made for one
              city reaches all of them.
            </p>
          </div>
        </div>
      </section>

      {/* Who pays */}
      <section className="py-14 md:py-20 px-6 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className={eyebrow}>Business model</p>
            <h2 data-reveal className={h2}>Free for Residents. A Subscription for Cities.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {plans.map(({ Icon, who, title, description }, i) => (
              <div
                data-reveal
                key={title}
                className="p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <span className="w-10 h-10 mb-4 rounded-lg bg-primary-50 dark:bg-primary-900/50 flex items-center justify-center text-primary-600 dark:text-primary-400">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">{who}</p>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why cities subscribe */}
      <section className="py-14 md:py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 data-reveal className={`${h2} mb-8 text-center`}>Why Cities Subscribe</h2>
          <ul className="grid sm:grid-cols-2 gap-5">
            {reasons.map((r, i) => (
              <li
                data-reveal
                key={r.title}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{r.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why the model scales */}
      <section className="py-14 md:py-20 px-6 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 data-reveal className={`${h2} mb-8 text-center`}>Built to Scale</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {scale.map((item, i) => (
              <li
                data-reveal
                key={item.title}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What the subscription covers */}
      <section className="py-14 md:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 data-reveal className={`${h2} mb-8 text-center`}>What a City’s Subscription Covers</h2>
          <ul data-reveal className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {covers.map((item) => (
              <li key={item} className="flex gap-3 text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How a city starts */}
      <section className="py-14 md:py-20 px-6 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 data-reveal className={`${h2} mb-10 text-center`}>How a City Starts</h2>
          <ol className="grid md:grid-cols-3 gap-5">
            {steps.map((step, i) => (
              <li
                data-reveal
                key={step.title}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <span className="w-7 h-7 mb-4 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-20 px-6 bg-primary-700 dark:bg-primary-900">
        <div data-reveal className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4 text-balance">Pricing</h2>
          <p className="text-primary-100 mb-8">
            Prices depend on your city’s population. Tell us about your city and we’ll send you pricing for a pilot and
            a subscription.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-5 py-3 bg-white text-primary-800 hover:bg-primary-50 rounded-lg font-medium transition-colors"
          >
            Contact us for pricing
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <p className="mt-10 text-sm text-primary-200">
            Hey Markham is independent and isn’t affiliated with or endorsed by the City of Markham.
          </p>
        </div>
      </section>
    </div>
  )
}
