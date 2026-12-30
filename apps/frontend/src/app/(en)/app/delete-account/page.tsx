import type { Metadata } from 'next'

import { A, AppLegalPage, Mail, Section } from '@/components/AppLegal'

export const metadata: Metadata = {
  title: 'Delete Your Hey Markham Account',
  description:
    'How to delete your Hey Markham app account and its data, in the app or by request, and what is deleted.',
  alternates: { canonical: '/app/delete-account' },
}

export default function AppDeleteAccountPage() {
  return (
    <AppLegalPage title="Delete Your Account" updated="December 2026">
      <p className="mb-8 text-lg">
        You can delete your Hey Markham account and its data at any time, in the app or by asking us.
      </p>

      <Section title="In the app">
        <ol>
          <li>Open Hey Markham and make sure you&rsquo;re signed in</li>
          <li>Tap &bull;&bull;&bull; at the top right, then tap your name at the top of the menu</li>
          <li>At the bottom of the Account screen, tap Delete account</li>
          <li>Type DELETE and tap Delete my account</li>
          <li>
            If asked, sign in again the same way as before. With Sign in with Apple you&rsquo;re always asked; with an
            email and password, you enter your password.
          </li>
        </ol>
      </Section>

      <Section title="Without the app">
        <p>
          Email <Mail />{' '}from the email address you use to sign in, with the subject &ldquo;Delete my Hey Markham
          account&rdquo;. If you used Sign in with Apple and hid your email, tell us that and we&rsquo;ll help you
          confirm the account. We may ask you to confirm the request before we delete anything, and we complete
          requests within 30 days.
        </p>
      </Section>

      <Section title="What is deleted">
        <ul>
          <li>
            Your profile: first and last name, email, phone number, home address, postal code and preferred language
          </li>
          <li>Your question history and saved questions</li>
          <li>Your reminders, the streets and words you follow, and what Hey Markham remembers about you</li>
          <li>Your Community Journey progress, claimed deal codes, invite code and voice usage</li>
          <li>The service&rsquo;s copies of your questions and answers, kept to improve answers</li>
          <li>Your sign-in (your Hey Markham account in Google Identity Platform)</li>
          <li>My reports, on the phone you delete from (they&rsquo;re never sent to us)</li>
        </ul>
        <p>
          {/* Backups: nightly database dumps kept 14 days, no other copy (confirmed by the owner, 2026-12-30). */}
          These are deleted right away from the live service. Copies in backups are removed within 14 days.
        </p>
      </Section>
      <Section title="What is kept">
        <ul>
          <li>
            Ratings you gave while signed in: the score stays, but its question, answer and comment are deleted
          </li>
          <li>A conversation that&rsquo;s part of an open support request, with that request</li>
          <li>Records of voice use for billing, no longer linked to you</li>
          <li>A one-way code made from your sign-in, so an invite can&rsquo;t be claimed twice</li>
          <li>Your phone&rsquo;s notification registration, no longer linked to you</li>
        </ul>
        <p>
          Questions asked as a guest and app feedback aren&rsquo;t linked to any account, so they can&rsquo;t be found
          or deleted by account. Their text is removed after 12 months, or for feedback, 12 months after we&rsquo;ve
          dealt with it. If you gave an email address with app feedback, ask us and we&rsquo;ll remove it.
        </p>
        <p>
          Deleting your Hey Markham account doesn&rsquo;t delete your Google, Apple or Microsoft account itself. To also stop
          sharing your Apple ID with Hey Markham, go to your iPhone&rsquo;s Settings, your name, Sign in with Apple.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          Email <Mail />. See also the <A href="/app/privacy">app privacy policy</A>.
        </p>
      </Section>
    </AppLegalPage>
  )
}
