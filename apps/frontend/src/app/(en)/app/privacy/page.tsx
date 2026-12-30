import type { Metadata } from 'next'

import { A, AppLegalPage, Mail, Notice, Section } from '@/components/AppLegal'

export const metadata: Metadata = {
  title: 'App Privacy Policy',
  description:
    'What the Hey Markham mobile app collects, why, who processes it, how long it is kept and how to access or delete it.',
  alternates: { canonical: '/app/privacy' },
}

export default function AppPrivacyPage() {
  return (
    <AppLegalPage title="Privacy Policy" updated="December 2026">
      <p className="mb-8 text-lg">
        This policy explains how AydenAIT Solutions Inc. (&ldquo;we&rdquo;) handles personal
        information in the Hey Markham app for iPhone and Android. We handle personal information in accordance with
        Canada&rsquo;s <i>Personal Information Protection and Electronic Documents Act</i> (PIPEDA). The{' '}
        <A href="/privacy">website privacy policy</A> covers this website.
      </p>

      <Section title="Two ways to use the app">
        <ul>
          <li>
            <b>As a guest.</b> No account. Your questions are not saved to an account or kept on your phone after you
            leave.
          </li>
          <li>
            <b>Signed in.</b> You choose to create an account (with Google, Apple, Microsoft, or an email and password) so the app
            can keep your question history, saved questions, settings and optional profile.
          </li>
        </ul>
      </Section>

      <Section title="What we collect">
        <p>
          <b>Your questions.</b> When you ask a question, typed or spoken, its text is sent to the Hey Markham service so
          it can be answered. If you are signed in, the question and its answer are added to your history. Every
          question and answer is also kept in the service&rsquo;s records, without your name, so we can review them to
          improve answers; after 12 months their text is removed. If you are signed in, those copies are deleted when
          you delete the question, clear your history or delete your account. Each question and the start of its
          answer are also written to a service log without your name, account or session; that log is cleared after
          12 months, not when you delete a question or your account.
        </p>
        <p>
          <b>Trending.</b> The app&rsquo;s Trending list shows questions residents are asking often this week, so
          others can ask them too. A question is shown only if it was asked in at least three separate accounts or app
          sessions, Hey Markham answered it well, and it holds nothing that could identify anyone: no numbers (such as
          an address, phone or account number), email addresses or links. Trending shows only the question&rsquo;s
          words, never who asked it.
        </p>
        <p>
          <b>Voice.</b> When you speak, your phone&rsquo;s own speech service (Apple on iPhone, Google on Android) turns
          your voice into text. Hey Markham receives only the text, never the recording. Read-aloud answers are spoken,
          in the voice you choose, by Microsoft Azure AI Speech in Canada: the Hey Markham service sends it the
          answer&rsquo;s text, which can include your address if the answer is about your home, and plays back the
          audio. {/* CONFIRM: Microsoft's current retention terms for text-to-speech input. */}
          Audio for an answer that several residents asked for may be kept on our server for up to 7 days so it can be
          reused; audio for an answer about you alone isn&rsquo;t kept. If read-aloud isn&rsquo;t available, your phone
          speaks the answer instead.
        </p>
        <p>
          <b>Read-aloud minutes.</b> Read-aloud has a number of minutes a day. To count them, the service records how
          many seconds of answers it read aloud for you each day: with your account if you are signed in, kept until
          you delete your account. For a guest it counts against a random ID made on your phone or, without one, your
          internet address, both scrambled (hashed) so they can&rsquo;t be read back, and the count is removed after a
          day. When the day&rsquo;s minutes are used, your phone can still read answers aloud in its own voice.
        </p>
        <p>
          <b>Invites (signed in only).</b> Your account has a random invite code that says nothing about you. When
          someone new signs in with your code, we record that their account joined from yours. To keep invites fair, it counts only for a new account that signed in with Google,
          Apple, Microsoft or a confirmed email, and only once per person: we check how they signed in at that moment
          and keep a one-way scrambled (hashed) copy of their sign-in identifier, never their email or name. You see
          only how many people joined from your invite, never who. Our staff can see invites by account identifier
          only, to deal with an invite that is abused.
        </p>
        <p>
          <b>Merchant deals.</b> Deals are offers from local businesses, marked as sponsored, not from the City of
          Markham. To get one you sign in. We record that your account got that deal, with its code and when you got it
          and used it, so you get one code per deal and can see it again; this is deleted when you delete your
          account. Businesses see only counts (how often their deal was shown, opened, got and used each day), never
          who. Showing and opening deals are counted without any identifier.
        </p>
        <p>
          <b>Your account (signed in only).</b> Your sign-in is managed by Google Identity Platform, which holds your
          email address and how you sign in (Google, Apple, Microsoft, or email and password). We never see or store your
          password. Our service stores only a random account identifier, your question history (up to the most recent
          500 questions), your saved questions (up to 50) and your optional profile.
        </p>
        <p>
          <b>Your optional profile (signed in only).</b> First and last name, email, phone number, home address, postal
          code and preferred language. Every field is optional. We use your address to give answers about your home,
          such as services for your street. Your name, email, phone and address fill in a problem report only if you
          turn on &ldquo;Fill in from my profile&rdquo;.
        </p>
        <p>
          <b>Location (only if you allow it).</b> The app asks for location only when you tap &ldquo;Use my
          location&rdquo; under an answer, such as one about your ward or the nearest library, &ldquo;Use where I
          am&rdquo; in a problem report, &ldquo;Use my current location&rdquo; when finding your pickup day, or
          &ldquo;Use my location&rdquo; when setting your home address in My Markham. Your phone then asks for
          your permission, for use only while you use the app, never in the background. Once you allow it, your
          phone&rsquo;s position, rounded to about 100 metres, is sent with each question. It is used only to answer questions about where you are, such as your
          ward and councillor or the nearest library, community centre or park. It is not stored or logged, and
          answers don&rsquo;t repeat it. When you tap &ldquo;Use where I am&rdquo; in a problem report, your phone finds
          your exact position and its street address, and they go only into the report you send to the City, not to
          the Hey Markham service. When you tap &ldquo;Use my current location&rdquo; for your pickup day, your phone
          turns its position into a street address, and only that address is sent, as if you had typed it (see Pickup
          day). When you tap &ldquo;Use my location&rdquo; to set your home address, your phone&rsquo;s exact position
          (not rounded, so it can tell one house from the next) is sent to the Hey Markham service to list the
          City&rsquo;s addresses around you, and sent again with the one you pick, so the service can check it is near
          you. It is used only for that, and is not stored or logged. You can stop location at any time in your
          phone&rsquo;s settings.
        </p>
        <p>
          <b>Problem reports (only if you send one).</b> A report is an email that you send from your own email app to
          the City of Markham (customerservice@markham.ca). It holds what you put in it: the type of problem, the
          details, the location, your contact details if you add them, and a photo if you take or choose one. Hey
          Markham doesn&rsquo;t receive the email. Photos are made smaller, and their location data removed, before
          they leave your phone. If you add a photo, the app may send it, with your note, to the Hey Markham service
          to suggest the type of problem and draft the details. The photo is read on our own server, isn&rsquo;t sent to
          any other company, and isn&rsquo;t stored or logged. Once you send a report, the City handles it under its own
          privacy policy. A copy of each report you send (the type of problem, the location, the details, the date and
          a smaller copy of the photo, but not your contact details) is kept on your phone under My reports, so you can
          follow up on it. It isn&rsquo;t sent to us. You can delete it at any time, and My reports is cleared when you
          sign out or delete your account.
        </p>
        <p>
          <b>Notifications (only if you allow them).</b> The app asks once whether it may send notifications. If you
          allow them, your phone is registered with the Hey Markham service using a random identifier created by the
          app, a push token from your phone&rsquo;s notification service, the kinds of message you chose (alerts, news,
          service updates, offers), and your phone&rsquo;s platform, system version and app version. If you are signed
          in, your phone is also linked to your account, so we can send your own reminders, news about the streets and
          words you follow, and road work near your home address; the link is removed when you sign out. It is used
          only to send the messages you chose, and is no longer used once your
          phone stops accepting them, for example after you remove the app. You can change your choices in the inbox
          or turn notifications off in your phone&rsquo;s settings.
        </p>
        <p>
          <b>Ratings.</b> If you rate an answer as helpful or not, we receive the rating, and the reason you pick if you
          pick one (for example &ldquo;Out of date&rdquo;), with the question and answer. If you are signed in, the
          rating is linked to that question in your account; when you delete your account, its question, answer and
          reason are removed and only the rating stays.
        </p>
        <p>
          <b>Improving answers.</b> We use ratings, their reasons and the questions residents ask to find answers that
          are wrong, out of date or incomplete, and to improve them. A person on the Hey Markham team reviews a change
          made because of ratings before it reaches answers; ratings never change an answer by themselves.
        </p>
        <p>
          <b>App feedback (only if you send it).</b> If you send feedback from Settings, we receive your message, the
          app&rsquo;s version, platform and language, and your email address only if you give it for a reply. Phone
          numbers, email addresses and similar details you type in the message are replaced with placeholders before
          it is stored. We use it to look into what you tell us and, if you asked, to reply. If you are signed in,
          sending feedback also counts toward your Community Journey.
        </p>
        <p>
          <b>Crash reports (on unless you turn them off).</b> &ldquo;Send crash reports&rdquo; in Settings is on
          unless you turn it off. When the app crashes or hits an error, it sends Sentry the error and where in the app it
          happened, the app and system versions, the phone model, the screens opened before it and the addresses of
          requests that failed, without their contents or identifiers. Reports don&rsquo;t include your questions,
          answers, account, what you typed or screenshots, and aren&rsquo;t linked to your account.{' '}
          {/* Confirmed 2026-11-22: "Prevent Storing of IP Addresses" is on in Sentry project aydenait/heymarkham. */}
          Sentry doesn&rsquo;t store your IP address. You can turn reports off at any time.
        </p>
        <p>
          <b>Anonymous usage counts (on unless you turn them off).</b> So we can tell which features help, the app
          adds one to daily totals on our service: once a day, that the app was opened and on how many of the last 7
          days (your phone works this out and keeps those dates itself), which row of the home screen&rsquo;s Today
          card was tapped, and which kind of notification was tapped. Each count carries only the platform (iOS or Android) and the app&rsquo;s version. There is
          no device identifier, no account, nothing you typed, and the network address isn&rsquo;t stored with it, so a
          count can&rsquo;t be traced to you. A new install also counts, once each, whether it went on to ask a
          question, add a home address, come back the next week, sign in and get a deal, with where the install came
          from (a campaign link or a business&rsquo;s QR code, read from the app store&rsquo;s own install information
          or the link you opened) and the week it was installed, not the day. Turn off &ldquo;Share anonymous usage
          counts&rdquo; in Settings to stop them.
        </p>
        <p>
          <b>Server logs.</b> Like most online services, our servers record when each request arrives and the network
          (IP) address it comes from, to keep the service secure and working.{' '}
          {/* Confirmed 2026-12-30 by the owner: API, web server and system logs are kept 30 days or less. */}
          These logs are kept for up to 30 days and don&rsquo;t include your questions.
        </p>
        <p>
          <b>On your phone.</b> Your language, appearance and similar settings are stored on your phone. When you sign
          in, a sign-in token is kept in your phone&rsquo;s secure storage (Keychain or Keystore).
        </p>
        <p>
          <b>Home address in My Markham (only if you add one).</b> The app keeps one home address. You set it at home,
          from your location (see Location above): you pick your address from the City&rsquo;s addresses around you.
          It can&rsquo;t be typed in, so that a home address is where its resident lives. If you use the app
          without signing in, it is stored only on your phone, in its secure storage. If you are signed in, it is the
          home address in your optional profile (above), so it is the same in My Markham and Settings &rsaquo; Profile.
          An address you added before signing in isn&rsquo;t copied to your profile: you set it again at home. A copy is also kept
          in your phone&rsquo;s secure storage and removed when you sign out. It is sent to the Hey Markham service
          when you open My Markham, to find your ward, councillor and places near home, and with each question you
          ask, so questions such as &ldquo;nearest park&rdquo; or &ldquo;who is my councillor&rdquo; can be answered
          for your home. Those lookups don&rsquo;t store or log it, it is not sent to the AI model, and answers
          don&rsquo;t repeat it. You can remove it in My Markham or Settings &rsaquo; Profile at any time.
        </p>
        <p>
          <b>Pickup day (only if you set one).</b> The collection day and week you choose are stored only on your
          phone. To show your pickup dates, the app asks the Hey Markham service for that collection zone&rsquo;s
          calendar, such as &ldquo;Thursday A&rdquo;; the request isn&rsquo;t linked to your account. If you choose
          to find your pickup day by address (typed, from your profile, or found from your location), the address goes to the Hey Markham
          service, which looks it up in the City&rsquo;s collection calendar, as the City&rsquo;s own website does,
          to find your collection zone. The address isn&rsquo;t stored or logged; only the zone is kept, on your
          phone. Pickup reminders, if you turn them on, are scheduled on your phone; nothing about them is sent to
          us. The zone is also sent with each question you ask, so questions such as &ldquo;when is my next garbage
          day?&rdquo; can be answered with the date. It is used only for those answers and isn&rsquo;t stored with
          your account, but an answer that gives your pickup dates names the zone, and like any answer it is kept in
          your history if you are signed in.
        </p>
        <p>
          <b>Memory (signed in, only if you turn it on).</b> Memory is off until you choose to turn it on; the app asks
          once after you sign in. With memory on, the service keeps only what you tell it to remember, say about
          yourself in a chat (&ldquo;I live in Ward 3&rdquo;, &ldquo;keep answers short&rdquo;, &ldquo;以后用中文回答&rdquo;),
          set in Settings, Memory, or accept when the app suggests it:
        </p>
        <ul>
          <li>
            <b>Facts:</b> your pickup zone (from the app when you ask a question), and your ward, area and the language
            you want answers in
          </li>
          <li>
            <b>Answer preferences:</b> short or detailed answers, the official link first, and notes about City
            services you use (&ldquo;I swim at Angus Glen&rdquo;)
          </li>
          <li>
            <b>Things you&rsquo;re working on:</b> for example an application, with its steps, dates and a reminder
            date you choose
          </li>
          <li>
            <b>Earlier conversations:</b> when you ask about &ldquo;last time&rdquo;, the service looks through your
            question history for the conversation you mean
          </li>
        </ul>
        <p>
          It never keeps health, immigration, religion, ethnicity, sexual orientation, political, criminal or
          financial details, or identity numbers, even if you ask it to, and it never guesses things about you.
          Memory only changes how your question is understood and answered; the information in answers still comes
          from the City&rsquo;s current sources. Facts are not sent to the AI model. Your answer preference is given
          to the AI model as an instruction, and when you ask about &ldquo;my application&rdquo; the title of the
          matter you saved (with amounts and contact details removed) is added to your question so the right City
          information is found. Everything memory keeps is encrypted (AES-256-GCM), used only for your own answers,
          never shared with other residents, and never read or saved in a private chat. Answers that memory shaped say
          &ldquo;Used:&rdquo; underneath. Each change to your memory is recorded, without what was remembered, so you
          can see what changed and why in Settings, Memory, Activity.
        </p>
        <p>
          In Settings, Memory you can see everything memory keeps, change or delete any item, turn off one kind
          (preferences, things you&rsquo;re working on, earlier conversations or suggestions), download it, or ask
          &ldquo;what do you remember about me?&rdquo; in a chat. Saying &ldquo;forget that&rdquo; deletes the latest
          thing kept from that chat. Turning memory off deletes your facts, preferences and waiting suggestions; things
          you&rsquo;re working on stay, unused, until you delete them. Deleting your account deletes all of it.
        </p>
        <p>
          <b>Calendar (only if you add your pickups to it).</b> If you tap &ldquo;Add to my calendar&rdquo;, the app
          asks for permission to add events to your phone&rsquo;s calendar, and adds your coming pickup days to it. On
          iPhone it asks only to add events. On Android, the permission also covers reading, but the app only looks
          up which calendars your phone has, to add to the main one, and only removes events it added itself. It
          doesn&rsquo;t read your other events, and nothing from your calendar is sent to us. If your calendar
          syncs with an account such as Google or iCloud, the added events sync with it like any others.
        </p>
        <p>
          <b>What goes where.</b> When you look up how to dispose of an item, the words you search for and the item
          you open go to the Hey Markham service, which looks them up in the City of Markham&rsquo;s sorting guide.
          The search isn&rsquo;t linked to your account or location. If you search with a photo, it is made smaller
          and its location data removed before it leaves your phone, then read on our own server to name the item.
          It isn&rsquo;t sent to any other company, and isn&rsquo;t stored or logged.
        </p>
        <p>
          <b>Property tax reminders (only if you turn them on).</b> The app gets the City&rsquo;s published due dates
          from the Hey Markham service and schedules the reminders on your phone. Nothing about you or your property
          is sent for this.
        </p>
        <p>
          <b>Streets and words you follow (signed in, only if you add them).</b> The streets and event words you
          follow are stored, encrypted, with your account and used to send you news and road work notices about them.
          They&rsquo;re kept until you remove them or delete your account.
        </p>
        <p>
          <b>Community Journey (signed in).</b> Your level and points, the days you opened the app, your answers to the
          daily &ldquo;which bin?&rdquo; quiz and points for sending feedback are kept with your account until you
          delete it.
        </p>
        <p>
          <b>What we don&rsquo;t collect.</b> No location unless you allow it, and never in the background; no
          contacts or files, no photos except one you add to a problem report or search with in What goes where, no advertising identifiers, no tracking across other apps or websites, and no ads. Please don&rsquo;t include personal
          details such as your SIN, health information or account numbers in a question.
        </p>
      </Section>

      <Section title="How we use it">
        <ul>
          <li>To answer your questions using public City of Markham information</li>
          <li>To keep your history, saved questions, settings and profile when you are signed in</li>
          <li>If you allow location, to answer questions about where you are</li>
          <li>If you allow notifications, to send the kinds of message you chose</li>
          <li>To find questions the app answers poorly, and improve answers</li>
          <li>To keep the service secure and prevent abuse</li>
        </ul>
        <p>We do not sell personal information and do not use it for advertising.</p>
      </Section>

      <Section title="Who processes it">
        <ul>
          <li>
            <b>The Hey Markham service</b> runs on Google Cloud servers in Toronto, Ontario, Canada, which Google
            operates for us as our hosting provider.{' '}
            {/* Rechecked 2026-12-30 (API b350f9a1): answers come from the local model; an OpenAI-compatible provider slot exists but is off by default. */}
            Answers are generated on those servers; questions are not sent to outside AI companies.
          </li>
          <li>
            <b>Google</b> (Google Identity Platform) manages sign-in and, if you choose it, Sign in with Google.
          </li>
          <li>
            <b>Apple</b>, if you choose Sign in with Apple. We ask Apple only for your email address, and you can choose
            Apple&rsquo;s Hide My Email.
          </li>
          <li>
            <b>Microsoft</b>, if you choose Continue with Microsoft. We ask Microsoft only for your email address.
          </li>
          <li>
            <b>Apple or Google speech services</b> on your phone, when you speak a question.
          </li>
          <li>
            <b>Microsoft</b> (Azure AI Speech, in Canada) reads answers aloud. It receives the text of the answer, not
            your question or account.
          </li>
          <li>
            <b>ReCollect</b> (Recollect Systems Inc.) runs the City of Markham&rsquo;s collection calendar and sorting
            guide. The Hey Markham service asks it for a collection zone&rsquo;s dates, for the items you look up in
            What goes where, and, only if you find your pickup day by address, for that address&rsquo;s collection
            zone. It doesn&rsquo;t receive your account or location.
          </li>
          <li>
            <b>Sentry</b> (Functional Software, Inc.) receives crash reports, unless you turn them off. They don&rsquo;t
            include your questions, answers or account.
          </li>
          <li>
            <b>Expo</b> (650 Industries, Inc.) and your phone&rsquo;s notification service (Apple Push Notification
            service or Google Firebase Cloud Messaging) deliver notifications, if you allow them. They receive the push
            token and the message, not your questions or account. The app also checks Expo&rsquo;s servers for app
            updates.
          </li>
        </ul>
        <p>
          Google, Apple, Microsoft (for sign-in), Expo and Sentry may process information outside Canada, including in the United States, where it is subject
          to local laws. We may also disclose personal information where required by law. Links in answers open City
          of Markham web pages, which have their own privacy policies.
        </p>
      </Section>

      <Section title="How we protect it">
        <ul>
          <li>All connections use encrypted HTTPS</li>
          <li>
            Your profile, question history, saved questions, memory and followed streets and words are encrypted in our
            database (AES-256-GCM)
          </li>
          <li>Access to personal information is limited to the people who need it to run the service</li>
        </ul>
      </Section>

      <Section title="How long we keep it">
        <p>
          Account information is kept until you delete it or your account, except your question history: questions
          and answers older than 12 months are deleted. You can remove single questions or clear your history at any
          time, which also deletes the service&rsquo;s copies of them. The text of questions and
          answers in the service&rsquo;s records is removed after 12 months, and conversations kept for follow-up
          questions are deleted after 12 months. Ratings are kept for up to 12 months, and app feedback for up to 12
          months once we&rsquo;ve dealt with it; after that their text and any email address are removed.{' '}
          {/* Backups: nightly database dumps kept 14 days, no other copy (confirmed by the owner, 2026-12-30). */}
          Deleted data can remain in backups for up to 14 days before it is removed. Anonymous usage counts are daily
          totals with nothing about any one person, and are kept for two years.
          With memory on, a remembered fact is deleted 12 months after you last set or confirmed it, an answer
          preference 12 months after you last set it (a year later if it&rsquo;s used in its last month), and a service note 12 months after you last set it;
          things you&rsquo;re working on stay until you delete them, and suggestions you haven&rsquo;t accepted are
          removed after 30 days. The record of changes to your memory, which never
          includes what was remembered, is kept for two years.
          Deleting your account deletes your read-aloud minutes, bonus minutes and invite code, and removes your account
          from any invite, so no record links you to the person who invited you or the people you invited. The
          scrambled copy of your sign-in identifier from an invite is kept, so the same person isn&rsquo;t counted
          twice.
        </p>
      </Section>

      <Section title="Your choices and rights">
        <ul>
          <li>Use the app as a guest, without an account</li>
          <li>Allow or stop location in your phone&rsquo;s settings</li>
          <li>Allow or turn off notifications, and choose which kinds you get, in the inbox or your phone&rsquo;s settings</li>
          <li>Turn crash reports and anonymous usage counts off (or back on) in Settings</li>
          <li>View and change your profile in Settings, Your profile</li>
          <li>Delete single questions or your whole history in Your questions</li>
          <li>Turn memory on or off, see what it keeps, and delete any of it in Settings, Memory</li>
          <li>
            Delete your account in the app (Settings, Manage account) or by request, as explained on the{' '}
            <A href="/app/delete-account">account deletion page</A>
          </li>
          <li>
            Ask to access or correct the personal information we hold, by emailing <Mail />
          </li>
        </ul>
        <p>
          We respond within 30 days. If you are not satisfied with our response, you may contact the{' '}
          <A href="https://www.priv.gc.ca">Office of the Privacy Commissioner of Canada</A>.
        </p>
      </Section>

      <Section title="Children">
        <p>Hey Markham is meant for adults 18 and over and is not directed at children.</p>
      </Section>

      <Section title="Official decisions">
        <Notice />
      </Section>

      <Section title="Changes to this policy">
        <p>
          We may update this policy. The date at the top shows the latest version, and we will tell you in the app
          before a change that affects how your information is used.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          For privacy questions or requests, email <Mail />.
          <br />
          AydenAIT Solutions Inc., Toronto, Ontario, Canada
        </p>
      </Section>
    </AppLegalPage>
  )
}
