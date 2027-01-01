import type { Metadata } from 'next'
import Link from 'next/link'
import { NewTabHint } from '@/components/NewTabHint'
import { LegalFoot } from '@/components/AppLegal'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Hey Markham handles your information: what we collect, why, and your choices.',
  alternates: { canonical: '/privacy' },
}

const LAST_UPDATED = 'January 1, 2027'

const EMAIL = 'contact@aydenait.com'
const PHONE = '289-859-9523'

export default function PrivacyPage() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight text-slate-900 dark:text-white mb-10">Privacy Policy</h1>
        <p className="mb-10">
          This policy covers this website. For the Hey Markham mobile app, see the{' '}
          <Link href="/app/privacy" className="text-primary-600 dark:text-primary-400 underline">app privacy policy</Link>.
        </p>

        <Section title="Who we are">
          <p>
            Hey Markham is a product of AydenAIT Solutions Inc. Questions about this policy can be emailed
            to <a href={`mailto:${EMAIL}`} className="text-primary-600 dark:text-primary-400 underline">{EMAIL}</a> or
            asked by phone at <a href="tel:+12898599523" className="text-primary-600 dark:text-primary-400 underline">{PHONE}</a>.
          </p>
        </Section>

        <Section title="What we collect">
          <h3 className="font-semibold text-slate-900 dark:text-white mt-2 mb-2">Contact form</h3>
          <p className="mb-4">
            When you send a message through the contact form, we receive your name, email address,
            subject and message. We use this only to reply to you, and we don&rsquo;t sell it or share it
            for marketing. The form is delivered to us by Formspree, Inc., a form-delivery service that
            uses technical infrastructure in the United States, so your message is processed and stored
            outside Canada and may be accessible to authorities there under US law. A copy of each
            message is kept in our Formspree account and in our email inbox.
          </p>

          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">The live assistant and the app</h3>
          <p className="mb-4">
            &ldquo;Try it&rdquo; opens the Hey Markham assistant in a new tab, and the store buttons open
            the app listings. This website doesn&rsquo;t ask for your microphone and doesn&rsquo;t receive
            the questions you ask there: they go to the Hey Markham service to be answered, as described
            in the <Link href="/app/privacy" className="text-primary-600 dark:text-primary-400 underline">app privacy policy</Link>.
          </p>

          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Preferences</h3>
          <p className="mb-4">
            If you choose light or dark mode, the site saves that choice in one cookie, named
            &ldquo;theme&rdquo;, so that heymarkham.aydenait.com and aydenait.com both open in the mode you
            chose. It holds only &ldquo;light&rdquo; or &ldquo;dark&rdquo;, is kept for up to a year, and is
            never used to identify or track you.
          </p>

          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Visit counts</h3>
          <p className="mb-4">
            We use Vercel Web Analytics to count visits and see which pages are useful. It doesn&rsquo;t use
            cookies and doesn&rsquo;t track you across other websites. For each page view it records the
            page address, the site that linked you here, your approximate location (country, region
            and city), your device type, and your browser and operating system. Visitors are told apart
            only by a hash of the request, which is discarded after 24 hours, and we see the results only
            as totals. It does not record what you type into the contact form. See{' '}
            <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 underline">Vercel&rsquo;s Web Analytics privacy information<NewTabHint /></a>{' '}
            for details.
          </p>

          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Hosting</h3>
          <p>
            The site is hosted by Vercel, which keeps standard technical logs, such as IP addresses and
            browser type, to deliver and secure the site. We use no other cookies, and no advertising or tracking cookies.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep contact messages only as long as needed to respond and follow up. When they are no
            longer needed, or when you ask us to, we delete them from both our inbox and our Formspree
            account. Formspree may keep its own technical logs under its{' '}
            <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 underline">privacy policy<NewTabHint /></a>.
          </p>
        </Section>

        <Section title="Your choices and rights">
          <p className="mb-4">
            You can ask to see, correct or delete the personal information we hold about you, or
            withdraw your consent, by emailing <a href={`mailto:${EMAIL}`} className="text-primary-600 dark:text-primary-400 underline">{EMAIL}</a> or
            calling <a href="tel:+12898599523" className="text-primary-600 dark:text-primary-400 underline">{PHONE}</a>. We will respond within 30 days.
          </p>
          <p>
            We handle personal information in line with Canada&rsquo;s Personal Information Protection and
            Electronic Documents Act (PIPEDA). If you are not satisfied with our response, you can
            contact the <a href="https://www.priv.gc.ca" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 underline">Office of the Privacy Commissioner of Canada<NewTabHint /></a>.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            If we change how we handle information, we will update this page and the date at the top.
          </p>
        </Section>

        <p className="mt-12">
          <Link href="/" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">&larr; Back to Hey Markham</Link>
        </p>
        <LegalFoot>Last updated: {LAST_UPDATED}</LegalFoot>
      </article>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-display font-semibold tracking-tight text-slate-900 dark:text-white mb-3">{title}</h2>
      {children}
    </section>
  )
}
