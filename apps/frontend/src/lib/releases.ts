// Release notes for the Hey Markham app, shown at /app/releases. The app's Settings links to
// /app/releases#v<version>, so every version residents can have installed needs an entry.
//
// Add a release at the top when it reaches residents (store approval or `eas update`), with the
// same version as app.json in HeyMarkham-mobile and its CHANGELOG.md. Write for residents: what
// they can do now or what works better, not how it was built.
//
// Versions follow HeyMarkham-mobile's numbering, which isn't tied to how a release arrives.
// Delivery is 'automatic' when it came as an `eas update` (no store visit, even if it adds
// features), and 'store' when residents needed a new build from the App Store or Google Play.

export type Delivery = 'store' | 'automatic'

export interface Release {
  version: string
  /** The day it reached residents, YYYY-MM-DD (Toronto time) */
  date: string
  delivery: Delivery
  /** One line on what matters most in this version */
  title: string
  new?: string[]
  improved?: string[]
  fixed?: string[]
}

export const releases: Release[] = [
  {
    version: '1.18.44',
    date: '2026-12-30',
    delivery: 'automatic',
    title: 'Fixes for read-aloud minutes, My deals and bus stops',
    fixed: [
      'Read-aloud minutes shows what’s left now, not what was left when you opened the app.',
      'A deal code you get or use shows in My deals as soon as you close the deal, and the pick at the top of Deals follows the time of day.',
      'Choose stops in Next bus works again after you move: stops chosen near your old home no longer fill the four places.',
      'The Roads tile says when snow starts in Markham time, even when your phone is set to another time zone.',
      'A photo for a problem report isn’t sent if you leave before it’s ready, and an email button shows the address when there’s no mail app to open it.',
    ],
  },
  {
    version: '1.18.43',
    date: '2026-12-30',
    delivery: 'automatic',
    title: 'The pickup widget shows the date',
    fixed: [
      'The pickup widget on Android shows the date of your next pickup, not “Tomorrow”, which could still show for up to an hour after midnight.',
    ],
  },
  {
    version: '1.18.42',
    date: '2026-12-30',
    delivery: 'automatic',
    title: 'Your question, asked as it was after you sign in',
    fixed: [
      'If you reach the daily limit as a guest and sign in, your question is asked as you tapped it: about the inbox message or the deal it came from, not just its words.',
      'Your chats in the side drawer now include the ones you asked since you last opened it, and search finds them.',
      'In My Markham, after you turn location on in Settings, Use my location is back instead of Open Settings.',
    ],
  },
  {
    version: '1.18.41',
    date: '2026-12-30',
    delivery: 'automatic',
    title: 'What you save on your phone stays put',
    fixed: [
      'A passing phone error no longer erases your reports, saved schools, saved bus stops or deal codes.',
      'A report you send while your phone is locked now stays in My reports.',
      'Signing out while a report or something you saved is being stored no longer leaves it for the next person to sign in.',
      'A deal code you just claimed no longer disappears, and a used one no longer shows as unused.',
    ],
  },
  {
    version: '1.18.40',
    date: '2026-12-30',
    delivery: 'automatic',
    title: 'What you save on your phone is now encrypted',
    improved: [
      'Your reports and their photos, saved schools, saved bus stops, deal codes and guest ID are now encrypted on your phone. They stay on this phone and don’t move to a new one or a restored backup.',
      'The question bar has a quieter edge, and lights up in the app’s colour while you type.',
    ],
  },
  {
    version: '1.18.39',
    date: '2026-12-30',
    delivery: 'automatic',
    title: 'Fixes for quick double taps',
    fixed: [
      'Tapping Add to calendar twice quickly adds school days off and pickup days once, not twice.',
      'A quick second tap no longer runs Delete account, Remind me or “Keep track?” twice.',
      'Tapping a topic row or My Markham twice opens it once.',
      'Yesterday’s reminder no longer stays in your inbox after the app sits open overnight.',
      'Screen readers now read the “…” button on a past question as “More actions”, and keep naming the question box after you start typing.',
      'The button to remove a photo from a report is easier to tap.',
      'Simplified Chinese uses one word for property tax throughout, and Cantonese reads more consistently.',
    ],
  },
  {
    version: '1.18.38',
    date: '2026-12-30',
    delivery: 'automatic',
    title: 'Fixes for reports and deals',
    fixed: [
      'Tapping Send twice when you report a problem opens one email, with no “No mail app” message.',
      'Using your location again where there’s no street address clears the old address.',
      'Tapping Follow up twice on one of your reports opens one email, not two.',
      'Screen readers now read each matter’s next step in Reminders.',
      'A deal that ends at midnight leaves the home screen and Deals at midnight, not the next evening.',
      'Tapping “Not now” under an answer shows the spinner on that button, not on the other one.',
    ],
  },
  {
    version: '1.18.37',
    date: '2026-12-26',
    delivery: 'automatic',
    title: 'Settings in dark mode',
    improved: [
      'In dark mode, Settings pages like Delete account, Feedback and Your profile sit on the same glass as the home screen.',
    ],
    fixed: [
      '“Ask your own question” on a topic page now opens the question bar with that topic.',
      'A question about a taxi no longer shows up under fees and taxes in your inbox.',
    ],
  },
  {
    version: '1.18.36',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'Fixes for quick double taps',
    fixed: [
      'Tapping a reminder’s step twice quickly no longer leaves it showing the wrong state.',
      'Tapping the link to a home card’s full details twice opens it once, not twice.',
      'When you report a problem, your phone buzzes only once the photo has been read.',
    ],
  },
  {
    version: '1.18.35',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'The chat in dark mode',
    improved: [
      'In dark mode, answers and your questions sit on the same glass as the home screen.',
      'Suggested next questions and earlier questions use the lighter glass buttons too.',
    ],
  },
  {
    version: '1.18.34',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'The inbox and filters in dark mode',
    improved: [
      'In dark mode, the inbox sits on the same glass background as the home screen, and unread messages stand out.',
      'Filter and choice buttons are lighter in dark mode, like the ones on the home screen.',
    ],
  },
  {
    version: '1.18.33',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'A cleaner mic in the ask bar',
    improved: [
      'The mic in the ask bar no longer sits in a coloured circle.',
    ],
  },
  {
    version: '1.18.32',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'Every page gets the glass look at night',
    improved: [
      'On dark themes and at night, every page of cards has the same glass look as Home and Services.',
    ],
  },
  {
    version: '1.18.31',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'Services gets the glass look at night',
    improved: [
      'On dark themes and at night, the Services page has the same glass look as Home.',
      'Roads in Services now shows a road with a snowflake, so it no longer looks like the weather.',
    ],
  },
  {
    version: '1.18.30',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'Swipe or hold any row on Home',
    improved: [
      'Next bus, GO train, school days off, school bus, registration and snow rows on Home now slide left to remind you later or hide them, like the other rows.',
      'Hold any row on Home to ask about it, hide it for today, or customize your home screen.',
    ],
  },
  {
    version: '1.18.29',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'A glass look for Home at night',
    improved: [
      'On dark themes and at night, Home’s cards, quick questions and ask bar have a glass look.',
      'Power, gas and water has moved out of My Markham; find it in Services.',
    ],
    fixed: [
      'On Home, “Open full details” for a closure, road work or event near you opens that notice instead of My Markham.',
    ],
  },
  {
    version: '1.18.28',
    date: '2026-12-25',
    delivery: 'automatic',
    title: 'Holidays and clock changes in your morning brief',
    new: [
      'On a statutory holiday, your morning brief says so first and shows what’s open and closed that day.',
      'When the clocks change, your morning brief reminds you to test your smoke and CO alarms, and Home offers a Smoke alarms question that weekend.',
    ],
    improved: [
      'The weather in your morning brief shows how cold it feels, and flags strong wind, wind chill, freezing rain and weather alerts. On a windy pickup day it tells you that you can put your bins out by 7 AM instead.',
    ],
    fixed: [
      'Opening a notification right as the app starts no longer marks your earlier Inbox messages as unread again.',
      'Inbox no longer stays filtered by an old search after you select messages.',
    ],
  },
  {
    version: '1.18.27',
    date: '2026-12-24',
    delivery: 'automatic',
    title: 'Small fixes for schools, dates and follows',
    fixed: [
      'After removing your last school, Your schools still shows the school bus switch, so you can turn bus alerts off.',
      'Library programs, Centres and What’s on label the right day as “Tomorrow” on the nights the clocks change.',
      'A road or event you just followed no longer disappears from your list on a slow connection.',
      'School and What goes where no longer show an empty card when there’s nothing to show.',
    ],
  },
  {
    version: '1.18.26',
    date: '2026-12-24',
    delivery: 'automatic',
    title: 'Find out who handles it when it isn’t the City',
    new: [
      'Search Services for something the City doesn’t handle, like a pothole on a York Region road or a passport, to see who does, with their page and phone number.',
    ],
    improved: [
      'With large text, Home and Inbox cards have more room and show more of each line.',
      'Air quality on Home is shown as a word, like Good or Moderate, in its colour.',
      'Services has a cleaner look, with a heading on every group and a clearer pickup day.',
    ],
  },
  {
    version: '1.18.25',
    date: '2026-12-24',
    delivery: 'automatic',
    title: 'School bus cancellations shown first',
    fixed: [
      'When several of your school’s buses are affected, Home shows a cancellation before a delay, and an old alert no longer flashes when you come back to Home.',
      'The school bus notifications switch stays on Your schools while it’s on, so you can still turn it off after removing your last school.',
      'A chat you come back to keeps its follow-up questions, and correcting your ward stops the old answer being read aloud.',
    ],
  },
  {
    version: '1.18.24',
    date: '2026-12-24',
    delivery: 'automatic',
    title: 'Yes or No when the assistant asks “Did you mean…”',
    fixed: [
      'When the assistant asks “Did you mean…”, Yes and No are always there to tap, and they don’t come back once you’ve answered.',
    ],
  },
  {
    version: '1.18.23',
    date: '2026-12-24',
    delivery: 'automatic',
    title: 'School bus delays and cancellations on Home',
    new: [
      'If you’ve saved a York Region District or York Catholic school, Home tells you when one of its buses is late or cancelled, or when buses across the region are cancelled. Tap it to open Student Transportation’s alerts.',
      'School bus notifications: turn them on in Notifications, or in Your schools, to hear about cancellations right away.',
    ],
    fixed: [
      'Small fixes to answers, first-time setup, My Markham and places, and TalkBack now says which choice is selected.',
    ],
  },
  {
    version: '1.18.22',
    date: '2026-12-24',
    delivery: 'automatic',
    title: 'More on Home, and a heads-up when program registration opens',
    new: [
      'Program registration: the day before a season’s registration opens, and on the day, Home tells you, then shows “Registration is open” for the rest of that day. Tap it to go to Recreation, or turn it off in Customize home screen.',
    ],
    improved: [
      'School days off, property tax and City events now show on Home by default, each only when there’s something to tell you. If you changed these settings yourself, your choices are kept.',
      'The utilities page is now “Power, gas & water”, with one provider to call for each.',
    ],
  },
  {
    version: '1.18.21',
    date: '2026-12-23',
    delivery: 'automatic',
    title: 'A clearer “thinking” moment, and a morning brief that keeps Markham’s day',
    improved: [
      'While Hey Markham looks for an answer, a turning sparkle shows what it’s doing, above shimmering lines where the answer will go. It stays still when Reduce Motion is on.',
    ],
    fixed: [
      'The morning brief follows Markham’s clock and weekday, so a phone set to another time zone no longer skips a morning.',
      'A meeting reminder your phone can’t schedule no longer shows an error.',
      'Opening Deals while signed in but offline no longer sends you to sign in or clears your code.',
      'A reopened Cantonese chat stays in Cantonese.',
      'Your chats shows, opens, shares and searches questions from the inbox as they appear in the list.',
    ],
  },
  {
    version: '1.18.20',
    date: '2026-12-23',
    delivery: 'automatic',
    title: 'Home is one tap away on every page',
    improved: [
      'Every page has a Home button at the top right, so you can go straight back to the home screen.',
      'Pages that are loading show the same “Loading…” line everywhere.',
      'History, Delete account and school pages are spaced like the rest of the app.',
    ],
  },
  {
    version: '1.18.19',
    date: '2026-12-22',
    delivery: 'automatic',
    title: 'Clearer loading and error messages, and plainer English on Roads',
    improved: [
      'Open today: if the community centres’ drop-ins can’t be loaded, you see why and can try again.',
      'What goes where: when nothing matches, one button lets you ask Hey Markham instead.',
      'Reminders, My reports and Feedback: help sits beside the title, like the rest of the app.',
      'Roads: project lines read “between” and name the work, such as “Road reconstruction”.',
      'Utilities: the outage map button now simply says “Outages”.',
      'French: times and ages no longer break across lines.',
    ],
  },
  {
    version: '1.18.18',
    date: '2026-12-22',
    delivery: 'automatic',
    title: 'The full temperature on Home, in French too',
    improved: [
      'Home: in French, the temperature is shown in full beside the air quality.',
      'Utilities: in Chinese, Bell’s phone support hours read as morning and evening.',
    ],
  },
  {
    version: '1.18.17',
    date: '2026-12-22',
    delivery: 'automatic',
    title: 'Drop-ins named in your language',
    improved: [
      'Community centres and Open today: in French and Chinese, drop-ins like Lane Swim or Badminton are named in your language.',
      'Inbox: a message no longer repeats its title at the top.',
    ],
  },
  {
    version: '1.18.16',
    date: '2026-12-22',
    delivery: 'automatic',
    title: 'Tidier times and the right sign-in prompt',
    improved: [
      'Times like “3–3:30 PM” say AM or PM once, on What’s on, Library and Community centres.',
      'Community centres: in Chinese, the spots left take less room, so each drop-in is easier to read.',
      'Invite a neighbour: if you’re not signed in, it asks you to sign in to invite.',
    ],
  },
  {
    version: '1.18.15',
    date: '2026-12-22',
    delivery: 'automatic',
    title: 'Rink status and road work in your language',
    improved: [
      'Open today: an outdoor rink’s status is in your language, and a closed rink shows just the reason, such as ice conditions.',
      'Roads: York Region projects say the kind of work in your language, and a long project lists its first stretch and how many more.',
      'In French, road names start with a capital and a utility’s hours are no longer cut off.',
    ],
  },
  {
    version: '1.18.14',
    date: '2026-12-22',
    delivery: 'automatic',
    title: 'Clearer sign-in prompts and organization notes',
    improved: [
      'Pages that need an account say so in one sentence, with a Sign in button, in the same place.',
      'Settings › Morning brief: if the next brief can’t be loaded, tap it to try again.',
      'Services: on a topic’s Other organizations card, what each one handles is behind the ⓘ beside its name, with its phone number underneath.',
    ],
  },
  {
    version: '1.18.13',
    date: '2026-12-21',
    delivery: 'automatic',
    title: 'Services in three groups and a tidier Home',
    improved: [
      'Services: topics are in three groups: everyday and family services first, then public and municipal services, then property, building and business. Customize services is at the bottom of the page.',
      'Home: City updates wrap more evenly, bus and train times name GO stations the same way, and there’s more room above the question bar.',
    ],
  },
  {
    version: '1.18.12',
    date: '2026-12-21',
    delivery: 'automatic',
    title: 'Services in two groups and gas safety steps',
    improved: [
      'Services: everyday topics (parking, recreation, parks, property tax) come first, with property, building and business topics in a card of their own. Your own order still comes first.',
      'Power, gas, water & internet: each line shows its hours, water has Emergency and General buttons, and the gas Emergency button first shows what to do if you smell gas, with buttons to call Enbridge Gas or 911.',
      'Pickup day: the button to look up your pickup day on markham.ca says so.',
    ],
  },
  {
    version: '1.18.11',
    date: '2026-12-21',
    delivery: 'automatic',
    title: 'A reminder for smoke and CO alarms',
    new: [
      'My Markham: a reminder on the mornings the clocks change, in March and November, to test your smoke and carbon monoxide alarms and put in new batteries, as Markham Fire advises. Turn it on with the bell beside Smoke & CO alarms.',
    ],
  },
  {
    version: '1.18.10',
    date: '2026-12-21',
    delivery: 'automatic',
    title: 'Support lines for Rogers and Bell',
    improved: [
      'Power, gas, water & internet: Rogers and Bell each have their own row, with buttons to check for an outage or call their technical support (Rogers 24/7, Bell 6 a.m. to 11 p.m.).',
    ],
  },
  {
    version: '1.18.9',
    date: '2026-12-21',
    delivery: 'automatic',
    title: 'A calmer Home sky',
    improved: [
      'Home: the sky is a smooth wash of colour with slow clouds and fog, the cards use outline icons, and the temperature reads more clearly.',
      'Services: your home address no longer shows under My Markham.',
    ],
    fixed: [
      'Where a device can’t place a call, such as a tablet, the number is shown instead.',
      'School days off: a day off inside a break can be chosen, and the calendar offers Try again if it couldn’t load.',
    ],
  },
  {
    version: '1.18.8',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'A clearer school calendar',
    improved: [
      'School days off: breaks show as one band across their days and single days off as a circle, coloured by kind. Today is highlighted, and each month names its next day off.',
    ],
  },
  {
    version: '1.18.7',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'A Neon theme',
    new: [
      'Neon theme (Settings → Appearance): a deep navy background with softly glowing cyan-edged cards.',
    ],
    improved: [
      'Power, gas, water & internet: one list, with round buttons to open the map or call. The gas emergency line is in red.',
    ],
  },
  {
    version: '1.18.6',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'Events on the Services page',
    improved: [
      'Services: Events is now one of the four tiles at the top. School bus moves to the list below.',
      'Power, gas, water & internet: a card for each utility, with buttons to call, open the map or open the page.',
      'School: the days-off calendar no longer has a heading over it.',
    ],
  },
  {
    version: '1.18.5',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'School days off on a calendar',
    improved: [
      'School: days off ahead show on a month calendar, coloured by PA day, holiday or break, with the last day of school marked. Tap a day off to see its name and dates.',
      'Power, gas, water & internet: Rogers and Bell by name, in a card of their own.',
    ],
  },
  {
    version: '1.18.4',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'Power, gas, water & internet',
    improved: [
      'The Power, water and gas page is now Power, gas, water & internet, named for everything on it.',
      'Its phone lines and outage maps sit in one card, told apart by their icons; both water lines stay.',
    ],
  },
  {
    version: '1.18.3',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'Power, water and gas in one place',
    new: [
      'Power, water and gas: one page with the Alectra outage map and line, the Enbridge Gas emergency line, Markham’s water lines for daytime and after hours, and Rogers and Bell outages. Open it from Services or My Markham.',
    ],
    improved: [
      'Roads: each closure says where and which lanes in your language, with the original notice in its ⓘ and the end date once. Highways by number in Chinese and French.',
      'Roads: the same highway closure no longer shows twice, and street parking fits on one line.',
      'Roads: sections are “Closures now” and “York Region projects”, the map pin looks like a button, and the snow forecast is silver-white.',
    ],
  },
  {
    version: '1.18.2',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'A quieter header',
    improved: [
      'My Markham: change or remove your home address with the button at the top; Settings > Profile opens the same form.',
      'Home: the trending button and the first-run icon bubble are gone; press and hold an icon to see its name.',
    ],
  },
  {
    version: '1.18.1',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'A shorter My Markham',
    improved: [
      'My Markham: the alerts section is gone; alert types, follows and the morning brief are in Settings.',
      'My Markham: winter shows the plows, the snow-clearing ban, overnight parking and the latest announcement.',
    ],
  },
  {
    version: '1.18.0',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'My Markham opens on what matters this season',
    improved: [
      'My Markham: the page opens on this season’s services; your address and ward are at the bottom, where you can change or remove them.',
      'My Markham has a new icon: the Hey Markham hm with its gold star.',
    ],
  },
  {
    version: '1.17.105',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'Utility outage links in My Markham',
    new: [
      'My Markham: a Utilities section with official links for power outages (Alectra), the Enbridge Gas emergency line, Markham water and sewer, and Rogers and Bell outages.',
    ],
    improved: [
      'My Markham: your address and ward are one line at the top; tap it to change your home.',
      'My Markham has a new icon: a bold m.',
    ],
    fixed: [
      'Pickup: a holiday change to your next pickup is mentioned once, not twice.',
    ],
  },
  {
    version: '1.17.104',
    date: '2026-12-20',
    delivery: 'automatic',
    title: 'Registration and public meeting reminders',
    new: [
      'My Markham: the next recreation registration within three weeks, with a bell for a reminder at 7 PM the evening before.',
      'My Markham: a bell on public meetings near your home sets a reminder at 7 PM the evening before. Nothing leaves your phone.',
    ],
    fixed: [
      'A sheet you pull down and then keep open springs back up instead of staying part-way off the screen.',
      'Undo in the schools sheet no longer lists a school twice.',
    ],
  },
  {
    version: '1.17.103',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'All events in What’s on',
    improved: [
      'My Markham: “See all events” on the Events tab opens What’s on, with every City and Visit Markham event over the next month, by day.',
    ],
  },
  {
    version: '1.17.102',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'A better-fitting schools sheet',
    improved: [
      'My Markham: the schools sheet is as tall as your list when you edit it, and rises nearly to the top, above the keyboard, when you add a school.',
    ],
  },
  {
    version: '1.17.101',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Air quality in Environment Canada’s colours',
    improved: [
      'Home: the air quality number is coloured the way Environment Canada colours its AQHI scale, from blue for low risk to deep red for very high, so 3 now shows blue.',
    ],
  },
  {
    version: '1.17.100',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Edit your schools in a half sheet',
    new: [
      'My Markham: Edit in Schools opens a half sheet. Remove a school (with Undo), hold and drag to reorder, and add schools near home or search by name or initials, up to five.',
    ],
    improved: [
      'My Markham: each section is one card you can fold, with a count when it’s folded. Winter rules fit on one line, with the full rule behind ⓘ.',
      'News, Events and Deals: the link at the end is named for its tab, and News links to the City’s news page.',
      'Events: words that only describe an event, like “Free Guided Walk”, move from the front of the title to the line below.',
    ],
  },
  {
    version: '1.17.99',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'More City services to browse',
    new: [
      'Services: new topics for Seniors, Environment, Jobs & volunteering, and Elections.',
    ],
    improved: [
      'Services: more City pages under existing topics, including Markham Museum, Heintzman House, fitness, parking penalty notices, bids and tenders, and open data.',
    ],
  },
  {
    version: '1.17.98',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'A shorter winter section on snow days',
    improved: [
      'My Markham: with a weather alert or snow, the winter section shows only what matters today: alerts, the snow parking ban, plow status and the latest City announcement. Overnight parking and older announcements are under “More winter services”.',
    ],
  },
  {
    version: '1.17.97',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Your councillor, next pickup and snow ban on My Markham',
    improved: [
      'My Markham: your councillor’s name is shown on its own, with their ward under it.',
      'My Markham: the pickup row shows the next collection day and what goes out, for example “Thu · Garbage, Green bin”.',
      'My Markham: once snow has started, the snow-clearing parking ban is marked “In effect”.',
    ],
  },
  {
    version: '1.17.96',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Snow warnings on Home',
    improved: [
      'Home: in winter, the roads row appears when snow is coming or falling, with a reminder that street parking isn’t allowed during clearing. Tap it to open Roads. The winter parking rule is on Roads.',
      'School reminders now include French-language schools from Viamonde and MonAvenir.',
    ],
  },
  {
    version: '1.17.95',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Invites without rewards',
    improved: [
      'Inviting a neighbour no longer offers bonus minutes, and Account and Read-aloud minutes no longer show invite rows. You can still invite from the menu, and bonus minutes you already earned still count.',
    ],
  },
  {
    version: '1.17.94',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Every data source in one place',
    improved: [
      'Settings › About › Data sources lists every source the app uses, now including Ontario 511, Markham Public Library and Visit Markham. Each says what it provides, in your language, and opens its website so you can check the data yourself.',
      'Pages no longer end with their own credit lines; the credits and the independence notice are together at the foot of Data sources, in smaller print.',
      'Drop-ins: a full drop-in has a grey icon instead of the word Full.',
      'Home: a little more space between Today and the cards below it.',
    ],
  },
  {
    version: '1.17.93',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'A quicker, tidier home',
    improved: [
      'Home: coming back from a chat or another screen shows your bus and train times straight away, without loading again.',
      'Home: the air quality badge says “Air quality” and how it is, at the end of the temperature row.',
      'Home: the My Markham button is now a map pin with an M.',
      'Library: branches and programs are simpler. An open branch has a green icon, and a full program a grey one.',
      'Rows that open a web page now show the same arrow as every other row.',
      'Settings: “On the home screen” is now “Customize home screen”. Next bus left the menu; it still opens from the bus row on your home screen.',
    ],
  },
  {
    version: '1.17.92',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'A page for each school',
    new: [
      'Schools: tap a school for its own page with the days off still to come, the last day of school and the evening-before reminder. Add the days off to your phone’s calendar, or open the board’s calendar and the school’s website.',
      'A “School days off” row for your home screen tells you when tomorrow or today is a day off. It’s off until you turn it on.',
    ],
    improved: [
      'My Markham lists each school on one line with its next day off.',
      'Home: air quality is a coloured badge beside the temperature.',
      'Answers in the chat scroll more smoothly as they arrive.',
    ],
  },
  {
    version: '1.17.91',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Choose what your home screen shows',
    new: [
      'Settings › On the home screen: turn the rows and cards on your home screen on or off and put them in the order you want. City alerts always come first.',
      'A GO train row for your home screen, and rows for property tax and City events. They’re off until you turn them on.',
      'The app asks once how you get around (bus, GO train or car) and sets up your home screen to match.',
    ],
    improved: [
      'On a small screen, the bus and urgent rows stay in view; the chat you left and a matter’s next step make room first.',
    ],
  },
  {
    version: '1.17.90',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Next bus shows when far-off buses leave',
    improved: [
      'Next bus: a bus more than a day away shows the weekday it leaves, or the date if it’s a week or more away.',
      'Next bus: when none of your stops has a bus coming, the nearest stop that does is added, marked Nearest to home.',
    ],
  },
  {
    version: '1.17.89',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Next bus is easier to reach',
    improved: [
      'Next bus: open it from the home menu or from Roads & snow, even when its row isn’t on Home.',
      'Home: on a small screen, the next bus keeps its row over a pickup that can wait. Alerts and anything due today or tomorrow still come first.',
    ],
  },
  {
    version: '1.17.88',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'Council items near home',
    new: [
      'My Markham: Near home now lists Council agenda items about your street or ward, with the meeting and when it is. Tap one to open the agenda.',
    ],
    fixed: [
      'School reminders: a PA day followed by a holiday no longer sends two reminders the same evening.',
      'What’s on: events that end after midnight stay on today’s list.',
      'Libraries and community centres: a place with no hours listed for today no longer says Closed.',
    ],
  },
  {
    version: '1.17.87',
    date: '2026-12-19',
    delivery: 'automatic',
    title: 'School days off',
    new: [
      'My schools: each York Region public and Catholic school shows its next PA day, holiday or break. Turn on a reminder to get a notification the evening before.',
    ],
    improved: [
      'Home: late at night, with no bus in the next 90 minutes, the bus row shows when the next one leaves.',
    ],
  },
  {
    version: '1.17.86',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'Live GO train times',
    new: [
      'Next bus: at a GO station, train times are now GO’s live ones, with the platform and how late a train is, or Cancelled. Times from the timetable keep the calendar icon.',
    ],
  },
  {
    version: '1.17.85',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'Roads on a map',
    new: [
      'Roads: tap the pin beside a closure or construction project to see it on a map. With your home saved, it shows the spot nearest you.',
    ],
  },
  {
    version: '1.17.84',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'Quicker way to the City’s page',
    improved: [
      'On a services topic, tap its title to open the City’s page for it. The rest of the City’s pages stay listed below.',
      'Roads now includes highway events from Ontario 511.',
    ],
  },
  {
    version: '1.17.83',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'Open today',
    new: [
      'Open today: whether each outdoor rink is open, the public skates and swims left today, and parks by what they have, like playgrounds, washrooms, tennis or an off-leash area. With your home saved, the nearest come first. Open it from Recreation or Parks & trails.',
    ],
  },
  {
    version: '1.17.82',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'Roads',
    new: [
      'Roads: closures, collisions and lane work in Markham now, plus the road and water construction under way. With your home saved, the nearest come first. Open it from Roads & snow.',
      'In winter, Roads shows the street parking rule and any snow on the way, with a link to see where the plows are.',
    ],
  },
  {
    version: '1.17.81',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'What’s on this month',
    new: [
      'What’s on: City and Visit Markham events for the next month by day, filtered by family, arts and shows, festivals, or outdoors and sports. Open it from Events.',
      'Ask about drop-ins, like “When is lane swim today?” or “Any public skating tonight?”, and get that day’s sessions with booking links.',
    ],
  },
  {
    version: '1.17.80',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'Drop-ins and community centre hours',
    new: [
      'Community centres: this week’s drop-in swims, skates, sports, fitness and 55+ activities by day, with spots left, each opening the City’s booking page. Open it from Recreation.',
      'Each community centre’s hours today, whether it’s open now, and pool or rink closures.',
    ],
  },
  {
    version: '1.17.79',
    date: '2026-12-18',
    delivery: 'automatic',
    title: 'Library hours and recreation registration dates',
    new: [
      'Library: each branch’s hours today, whether it’s open now, coming holiday closures, and the next two weeks of programs. Open it from Library & culture.',
      'Recreation: when registration opens for each coming season, with a reminder the evening before or just before it opens.',
      'In Chinese and Cantonese, the home screen shows the lunar date and the next solar term.',
    ],
    fixed: [
      'Next bus: the stop list no longer goes blank each time you tick a stop.',
      'Delete account: when you’re offline, it now says it can’t connect instead of asking you to sign in again.',
      'Turning on pickup or tax reminders no longer fails without a message.',
      'Try again in Ask now answers in your current language’s voice.',
      'Screen readers now read the email and Journey button on your profile.',
    ],
  },
  {
    version: '1.17.78',
    date: '2026-12-17',
    delivery: 'automatic',
    title: 'A plainer air quality line',
    improved: ['The air quality line no longer has an ⓘ. Tap it for Environment Canada’s page.'],
  },
  {
    version: '1.17.77',
    date: '2026-12-17',
    delivery: 'automatic',
    title: 'Air quality every day',
    improved: [
      'The air quality now shows every day under the temperature and in your morning brief, in plain words: “Air quality: Good · 2”, Moderate, Poor or Very poor, and whether it’s rising. The ⓘ explains the scale.',
    ],
    new: ['Special air quality statements from Environment Canada, such as for wildfire smoke, now appear with the weather alerts in My Markham.'],
  },
  {
    version: '1.17.76',
    date: '2026-12-17',
    delivery: 'automatic',
    title: 'Air quality under the weather',
    new: [
      'When the air isn’t good, the home screen and your morning brief show the air quality under the temperature, such as “Air quality 5 · Moderate risk”, or warn when it’s rising. Tap it for Environment Canada’s page, or the ⓘ for what the numbers mean. On clean-air days nothing extra shows.',
    ],
    fixed: [
      'A notification you tap opens its screen once, not twice.',
      'Property-tax due dates that fail to load offer Try again.',
      'A search in Services that matches nothing says so instead of showing a blank page, and official pages no longer open twice on a double tap.',
      'Screens that need you signed in offer Sign in instead of a Try again that can’t work, and unknown links take you home.',
      'My Markham and Your schools refresh on a new day, and the pickup calendar counts today in Markham’s time.',
    ],
  },
  {
    version: '1.17.75',
    date: '2026-12-16',
    delivery: 'automatic',
    title: 'Library on the Services screen',
    improved: [
      'Library now has its own tile at the top of Services, beside Waste, Roads and School bus. Parking is in the list below.',
    ],
  },
  {
    version: '1.17.74',
    date: '2026-12-16',
    delivery: 'automatic',
    title: 'Simpler screens',
    improved: [
      'How memory works is now in the ⓘ beside the memory switch, instead of a list on the page.',
      'In Report a problem, where your report goes is in an ⓘ beside Send.',
      'The ⓘ on a general (not official) answer opens a short tip instead of a pop-up.',
      'What goes where items and deals show their name once, and the journey quiz has no extra lines under your result.',
    ],
    fixed: ['Public meeting times in Local updates now read in your language.'],
  },
  {
    version: '1.17.73',
    date: '2026-12-16',
    delivery: 'automatic',
    title: 'Markham’s time, everywhere',
    fixed: [
      'Council meetings, weather alerts, snow, next bus, your morning brief, property-tax reminders, events and message times now follow Markham’s time, even when your phone is set to another time zone.',
      'An invite is counted once, whether it comes from a link or a typed code.',
      'Tapping a calendar suggestion twice no longer adds the event twice.',
      'Saving your home address and loading My deals show a plain message if something goes wrong, and My deals has Try again.',
      'The refresh spinner on Follows stops when you remove one while it refreshes, and “York Region” is translated in Local updates.',
    ],
  },
  {
    version: '1.17.72',
    date: '2026-12-16',
    delivery: 'automatic',
    title: 'Planning near your home',
    new: [
      'My Markham now lists planning applications and public meetings near your home, with the address, the meeting or received date and the file number. A planning notification opens My Markham.',
    ],
    fixed: [
      'Reinstalling the app on iPhone no longer signs you back in by itself, and signing out stops notifications to that phone.',
      'In voice, retrying a question reads the answer, and a second tap on the mic on Home finishes your question.',
      'Chat stays at the latest message when the keyboard opens.',
      'Home’s deal refreshes at 6 PM and midnight, the bus row follows a new address, and Today uses Markham’s time.',
      'Turning Memory off now asks first, plus smaller fixes in Matters, Follows, invites and My reports.',
    ],
  },
  {
    version: '1.17.71',
    date: '2026-12-15',
    delivery: 'automatic',
    title: 'Small fixes',
    fixed: [
      'Without a connection, your morning brief keeps the reminders you already have instead of losing the pickup line.',
      'After Not interested on a Home offer, the next offer no longer appears half swiped.',
      'In voice, “Anything else?” now comes after the answer, not before it.',
      'Clear history now shows the empty list, even after an earlier error.',
    ],
  },
  {
    version: '1.17.70',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'Planning and trees in Services',
    new: [
      'Planning & development in Services: see what’s planned near you on the City’s map, check your property’s zoning or heritage status, and find out how to comment on an application or speak at a Committee of Adjustment hearing.',
      'Trees in Services: when you need a permit to remove a tree, how to ask for a new street tree or pruning, how to report a damaged City tree, discounted backyard trees, and spongy moth.',
    ],
  },
  {
    version: '1.17.69',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'Quick questions when they matter',
    improved: [
      'The quick questions above the question bar on Home now appear only when they’re timely: holiday hours before a holiday, snow clearing when it snows, road closures in the rain, power outages in a storm, and what’s on this weekend from Thursday.',
      'On an ordinary day there are none, so Home is calmer.',
    ],
  },
  {
    version: '1.17.68',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'Keep tapping, no typing',
    improved: [
      'After you tap a suggested question, more questions to tap appear under the answer, so you can keep going without typing.',
      'Every kind of answer now suggests what to ask next, like the forecast after the weather or what goes in which bin after your pickup day, in your language.',
      'A question you’ve already asked in the chat isn’t suggested again.',
    ],
  },
  {
    version: '1.17.67',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'Clearer city updates on Home',
    improved: [
      'City updates on Home say how long ago they were posted, like “Yesterday” or “3d ago”, so a date isn’t mistaken for when something happens.',
      'Older notices step off Home after a week (GO train notices after a day). You’ll still find them in Inbox.',
      'Longer titles on Home get a second line instead of being cut off.',
      'Zeros are now plain ovals, without a slash through them.',
    ],
  },
  {
    version: '1.17.66',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'Quick questions that fit the day',
    improved: [
      'On Home, three quick questions sit across the bottom, with nothing to scroll. They change with the day: holiday hours before a holiday, snow clearing while it snows, road closures in the rain, and what’s on this weekend from Thursday.',
      'The quick questions are lighter, so the cards above them stand out.',
    ],
  },
  {
    version: '1.17.65',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'Clearer Next bus, and polish everywhere',
    improved: [
      'In Next bus, each time has a small timetable mark, so you know it’s the scheduled time, not a live arrival.',
      'Choose stops is now at the top right of Next bus.',
      'Pages that can’t load now say so in one line with Try again, instead of a blank or a spinner.',
      'Lists, switches and cards look the same on every page, with larger tap targets and text that fits at large sizes.',
    ],
    fixed: [
      'Deleting a reminder or ticking a step can no longer be undone by a refresh that was already on its way.',
      'If the City’s events can’t load in Services, you can now try again.',
      'The notification permission pop-up now appears even if the phone has trouble setting up notification channels.',
    ],
  },
  {
    version: '1.17.64',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'A few more small fixes',
    fixed: [
      'On a reminder that’s been deleted, “See reminders” takes you back to your list instead of opening a second one.',
      'Services shows how many services you’ve hidden again, with a tap to bring them back.',
      'On Home, the quick questions no longer show a coloured strip at the right edge over a weather or season background.',
    ],
  },
  {
    version: '1.17.63',
    date: '2026-12-14',
    delivery: 'automatic',
    title: 'More small fixes',
    fixed: [
      'A suggestion under an answer that you already answered in Memory no longer says “Kept in Memory”. It says it’s no longer there.',
      'When an answer offers both a suggestion and to remember your ward, both now show.',
      'Next bus: “Your home address wasn’t found” stays on screen instead of turning back into a loading spinner every few minutes.',
      'A reminder you just deleted no longer comes back when the list refreshes.',
      'On iPhone, the memory file you export is removed even if sharing doesn’t go through.',
    ],
  },
  {
    version: '1.17.62',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'Small fixes across the app',
    fixed: [
      'Next bus: after a failure, Try again now shows it’s loading instead of the same message, and two buses leaving at the same minute in different directions both show.',
      'Home updates show the right date in Markham, whatever your phone’s settings.',
      'Opening a reminder that has been deleted now says so, with a button back to your reminders.',
      'The Reminders list is up to date when you come back from a reminder you changed.',
      'In Memory, a change you make while the page is still loading is no longer undone.',
      'On iPhone, the memory file you export is removed from the phone once you’ve shared it.',
    ],
  },
  {
    version: '1.17.61',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'Clearer Services icons',
    improved: [
      'In Services, My Markham has a single, cleaner icon: a house with a pin.',
      'The School bus shortcut’s icon is a little bigger, so all four shortcuts look the same weight.',
    ],
  },
  {
    version: '1.17.60',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'Answers that remember for you',
    new: [
      'Under an answer that used your saved ward, “Not Ward 3?” lets you fix or forget it in one tap.',
      'When you mention your ward, Hey Markham can offer to remember it. Nothing is kept unless you say yes.',
      'Hey Markham can suggest marking a step done in something you’re working on, and Continue on Home picks up your next step.',
    ],
    improved: [
      'Services and My Markham now match the look of every other page.',
      'On Android, the last card on these pages no longer sits under the navigation bar.',
    ],
  },
  {
    version: '1.17.59',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'A clearer Notifications page',
    improved: [
      'On Android, switches fill completely when they’re on, so it’s easy to tell on from off.',
      'In Notifications, Offers & ads has its own card, apart from City news and alerts, and stays off until you turn it on.',
      'Follow streets and events shows how many you follow.',
    ],
  },
  {
    version: '1.17.58',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'One look across every page',
    improved: [
      'Cards on every page now share the home screen’s look, with a soft edge and shadow.',
      'Icons sit on lighter tiles of their own colour, as on the home screen, and stay easy to see in every theme.',
      'Highlights follow the theme you chose, so a theme looks the same from page to page.',
    ],
  },
  {
    version: '1.17.57',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'A tidier Services page',
    improved: [
      'On Services, Customise is at the top right, and the search box stays in view as you scroll.',
      'When snow is on the way, the Parking tile shows it too: there’s no street parking while the City clears snow.',
      'Every topic’s icon now has the same weight, so the list is easier to scan.',
    ],
  },
  {
    version: '1.17.56',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'Three new dark themes',
    new: [
      'Three new dark themes in Settings: Dracula, Nord and Monokai, each with its own colours and accent.',
    ],
  },
  {
    version: '1.17.55',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'Four new themes',
    new: [
      'Four new themes in Settings: Catppuccin, Rosé Pine, Gruvbox and Solarized, each with its own accent colour.',
    ],
    improved: [
      'Home has a lighter, calmer look: softer cards, frosted quick questions that fade out at the edge, and a glassier question bar.',
      'In the Forest theme, Home’s cards and question bar are layered glass, with a green mic.',
      '“Feels like” and today’s high and low are larger and darker, easier to read in bright sun.',
      'In Inbox, messages you’ve read have a lighter title, so unread ones stand out.',
    ],
    fixed: [
      'After Try again, a saved matter that loads no longer shows “Something went wrong” under it.',
      'Spoken bus times say “in 1 minute”, not “in 1 minutes”.',
    ],
  },
  {
    version: '1.17.54',
    date: '2026-12-13',
    delivery: 'automatic',
    title: 'Clouds that drift',
    new: [
      'A saved matter you haven’t touched in over 3 months asks whether you’re still working on it, or lets you mark it done.',
    ],
    improved: [
      'With Weather background on, the clouds behind Home now drift slowly across the sky.',
      'In the Light, Sand, Sage and Lavender themes, Home shows the weather in the background too.',
      'A reminder for a saved matter opens that matter.',
    ],
  },
  {
    version: '1.17.53',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Pick up where you left off',
    new: [
      'Signed in with memory on, Home shows the next step of what you were working on; tap it to open it.',
      'From a saved matter, Continue in chat goes back to the chat it came from.',
    ],
    improved: [
      'My Markham’s button at the top is a simple map pin.',
      'In the Sage theme, the mic button is a deep green to match.',
    ],
  },
  {
    version: '1.17.52',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Home answers your touch',
    improved: [
      'Cards on Home react when you press them, and their arrow nudges toward where they go.',
      'Holding a card opens its menu a little sooner.',
    ],
  },
  {
    version: '1.17.51',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'A tidier Home and Deals',
    improved: [
      'Fewer, fainter stars on a clear night, kept to the top of the sky.',
      'Older city updates on Home show the day they were posted.',
      'Deals open with a tap anywhere on the card; the Show deal button is gone.',
      'In the menu, Temporary chat sits right under Your chats.',
      'In Your chats, tap your name to open your account; the gear opens Settings.',
      'My Markham no longer has a home button at the top.',
    ],
  },
  {
    version: '1.17.50',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Next bus near home',
    new: [
      'Home shows the next bus from the stop closest to home, and when the one after it comes. Tap it to see the stops near you and the nearest GO train.',
      'Choose up to four stops of your own, or turn the bus off Home.',
      'Memory: turn each kind on or off, forget a preference, keep or decline suggestions, see recent activity and export what Hey Markham remembers.',
    ],
    improved: ['Reminders open their matter, with steps you can tick off.'],
  },
  {
    version: '1.17.49',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'A link to who makes the app',
    improved: ['On About, tap Aydenait Solutions to open its website.'],
  },
  {
    version: '1.17.48',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'A simpler Contact the City',
    improved: ['Contact the City no longer has a home button at the top; Back takes you where you were.'],
  },
  {
    version: '1.17.47',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Sun behind the cloud',
    improved: ['On mostly cloudy days, the weather shows the sun behind a cloud (the moon at night).'],
  },
  {
    version: '1.17.46',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Services, polished',
    improved: [
      'School bus is a brighter colour, and every service icon is easier to read.',
      'Roads shows a yellow ! while it’s snowing, and a blue dot when snow is on the way.',
      'The search box stands out more and sits closer under the title.',
      'My Markham has a card of its own at the top.',
    ],
  },
  {
    version: '1.17.45',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'The top four services as app icons',
    improved: ['On Services, Waste, Roads, Parking and School bus are colourful icons, with your next pickup day and snow alerts on their corners.'],
  },
  {
    version: '1.17.44',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Your own first on Services',
    improved: ['On Services, My Markham and your address come first, before Contact the City and Report a problem.'],
    fixed: ['The Services panel you swipe in from the home screen has room under its last topic again.'],
  },
  {
    version: '1.17.43',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'A simpler problem report',
    improved: ['Report a problem has no mic button in the details box. Type the details, or use your keyboard’s own dictation.'],
  },
  {
    version: '1.17.42',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'A lighter Services page',
    improved: [
      'The four top services sit straight on the page, a little wider, with their status in the same corner of each.',
      'Report a problem stands out with a stronger orange icon.',
    ],
  },
  {
    version: '1.17.41',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'The top four services in one row',
    improved: [
      'On Services, Waste, Roads, Parking and School bus sit side by side, so more of the list fits on the screen.',
      'Waste shows the day of your next pickup, and Roads shows a dot when snow is on the way.',
    ],
  },
  {
    version: '1.17.40',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'What’s new today stands out',
    improved: [
      'City updates sent today are marked Today on the home screen, so new road work or closures stand out.',
      'The quick questions sit a little further from the question box, with a clearer sign that there are more to scroll to.',
    ],
  },
  {
    version: '1.17.39',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'A roomier home screen',
    improved: ['The home screen has more space around the weather and the greeting, so it is easier to take in at a glance.'],
  },
  {
    version: '1.17.38',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'A tidier home screen and Services page',
    improved: [
      'Continue your chat shows the question you asked in full, so you can pick up where you left off.',
      'The quick questions above the question box show more of the last one, with a faint bar that tells you there are more to scroll to.',
      'On Services, Roads & snow has a snowflake, and the last topics are no longer greyed out at the bottom of the screen.',
      'The home screen only shows real local offers. Demo offers stay in Deals.',
    ],
  },
  {
    version: '1.17.37',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Pickup opens straight away, and typing in a card works on Android',
    improved: [
      'Tapping your pickup on the home screen opens the pickup page straight away. Touch and hold it to ask about it.',
    ],
    fixed: [
      'On Android, the question box at the bottom of a home card or Inbox message stays above the keyboard instead of being covered by it.',
    ],
  },
  {
    version: '1.17.36',
    date: '2026-12-12',
    delivery: 'automatic',
    title: 'Home cards open in place, with questions to ask',
    new: [
      'Tap a card on the home screen to see it in full without leaving home, with questions to ask about it: which bin things go in, how to pay your tax, what else is open, how to get around road work.',
      'Swipe a card left to be reminded in 2 hours or to hide it. Undo is right there, and Settings brings hidden cards back.',
      'Touch and hold a card to ask about it, hide it for today, or manage that kind of notification.',
      'The home weather shows today’s high and tonight’s low, how cold it feels and the chance of rain or snow.',
    ],
    improved: [
      'The buttons at the top of the home screen are smaller, and My Markham has a clearer icon.',
      'The sun on the home screen is sharp, without a blurry shadow.',
    ],
    fixed: [
      'The home screen no longer shows the moon during the day after installing a new version.',
    ],
  },
  {
    version: '1.17.35',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'A tidier Services page',
    improved: [
      'Customizing Services shows just the topics you can move or hide.',
      'With one of the top four services hidden, the rest keep their size.',
    ],
    fixed: [
      'In the dark themes, Not interested no longer shows through a deal on the home screen until you swipe it.',
    ],
  },
  {
    version: '1.17.34',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'Quieter search and updates',
    improved: [
      'Searching in Services finds services only, without an Ask AI suggestion.',
      'City updates on the home screen show just their title. Tap one to read it.',
    ],
  },
  {
    version: '1.17.33',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'A cleaner Services page',
    improved: [
      'Services is simpler: the settings button and the Ask AI tags are gone. Settings is still in the menu on the home screen.',
    ],
  },
  {
    version: '1.17.32',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'A fix for Trending',
    fixed: [
      'The Trending title and handle are no longer covered when the list is long.',
    ],
  },
  {
    version: '1.17.31',
    date: '2026-12-11',
    delivery: 'store',
    title: 'Fixes for times, answers and sign-in',
    improved: [
      'Lists and the Home screen line up better, and the History drawer matches your dark theme at night.',
    ],
    fixed: [
      'Pickup days, reminders and the morning greeting follow Markham time, even if your phone is set to another time zone.',
      'Links inside bold text in answers work, and an answer that gets cut off shows Retry.',
      'Answers are read aloud in the language you asked in.',
      'Inbox dates near the new year show the right year.',
      'A report you’re writing isn’t lost if you swipe back by accident.',
      'Signing out clears your deal codes from the phone.',
    ],
  },
  {
    version: '1.17.30',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'Simpler deal cards',
    improved: [
      'Deal cards are tidier: the shop’s details fit on one line, with fewer labels and a smaller icon, and you can tap anywhere on a card to open the deal.',
      'Themes in Settings → Appearance sit in one row you can swipe through.',
      'About links to the Aydenait Solutions website.',
    ],
  },
  {
    version: '1.17.29',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'Easier-to-read text',
    improved: [
      'Text is the same size wherever it does the same job, and the cards on Home are easier to read.',
    ],
  },
  {
    version: '1.17.28',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'A tidier menu',
    improved: [
      'The Home menu sorts its items into clear groups and dims the page behind it.',
      'Trending questions line up neatly, and each one shows an arrow you can tap.',
    ],
  },
  {
    version: '1.17.27',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'Three more themes',
    new: [
      'Sage, Lavender and Forest join the themes in Settings → Appearance.',
    ],
    improved: [
      'City updates on Home show a coloured icon for each kind of update.',
      'In the Inbox, the road reopening button simply reads Reopening Reminder.',
      'Links in the app go to the website’s new address, heymarkham.aydenait.com.',
    ],
  },
  {
    version: '1.17.26',
    date: '2026-12-11',
    delivery: 'store',
    title: 'Four themes',
    new: [
      'Choose Light, Sand, Dark or Midnight in Settings → Appearance, or let the app follow your phone.',
    ],
    improved: [
      'Not interested on a Home offer hides just that offer, and the next one takes its place. Settings can show hidden offers again.',
      'On Android, the back button in a chat takes you to Home instead of closing the app.',
      'On Android, page titles sit closer to the back arrow.',
      'In the Inbox, the calendar button simply reads Add to Calendar.',
    ],
  },
  {
    version: '1.17.25',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'Trending in your language',
    improved: [
      'Trending shows residents’ questions in the language you use the app in.',
      'Icons on Settings and About are softer at night.',
    ],
  },
  {
    version: '1.17.24',
    date: '2026-12-11',
    delivery: 'store',
    title: 'A new logo',
    new: [
      'A new Hey Markham logo on your home screen, the start-up screen and notifications.',
      'Swipe the offer on Home left, or press and hold it, to stop showing offers there. Undo brings it back, and so does a switch in Settings.',
    ],
    improved: [
      'The offer on Home is a simple white card.',
      'The question bar suggests real questions, like “Is it green bin day today?”',
    ],
  },
  {
    version: '1.17.23',
    date: '2026-12-11',
    delivery: 'automatic',
    title: 'Deals that work like coupons',
    new: [
      'A deal’s code now shows like a coupon, with a large QR code and the live time; your screen brightens while it’s open.',
      'Deal codes stay on your phone, so you can show them without a connection. A code turns to Used by itself once the shop scans it.',
      'Tap a Trending question to ask it straight away, or ask your own by typing or by voice.',
    ],
    improved: [
      'Pull a message up to read it in full; web addresses in it open with a tap.',
      'Dark mode uses a deep night-sky colour on every page.',
      'The bell on Home shows a red dot when something is unread.',
      'The Deals page is simpler, without filters.',
    ],
    fixed: [
      'Closing a message you had asked about no longer asks the question again.',
    ],
  },
  {
    version: '1.17.22',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'One look on every page',
    improved: [
      'Every page uses the same rounded cards as Services, in light and dark mode; the home screen keeps its sky.',
      'My Markham and Settings are easier to scan, with quieter section headings.',
    ],
  },
  {
    version: '1.17.21',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Services, easier to search',
    new: [
      'Search Services at the top; if no topic fits, ask Hey Markham what you typed.',
      'Report a problem, Property tax and Permits can start a question for Hey Markham, ready for you to change or send.',
    ],
    improved: [
      'Waste, roads and snow, parking and school buses sit as tiles at the top of Services.',
      'Services is easier to read in dark mode.',
    ],
  },
  {
    version: '1.17.20',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Ask about a message',
    new: [
      'Open a message from your inbox to ask Hey Markham about it, such as a detour around a road closure, or add a date it mentions to your calendar.',
      'Press and hold a message to select several, then mark them as read or delete them.',
    ],
    improved: [
      'Filter your inbox by unread or by kind of message.',
      'Tapping a Trending question puts it in the question bar, so you can change it before you send it.',
    ],
  },
  {
    version: '1.17.19',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Trending, as a sheet',
    improved: [
      'Trending opens as a sheet over the home screen; pull it down or tap the home to close it.',
      'Trending has fewer, clearer labels (hot, rising, new), each in its own colour, and you can ask your own question from the bottom.',
      'Your chats is cleaner, with no icon before each chat.',
      'City updates rows are easier to tell apart, and the offer card glows softly in the evening.',
    ],
  },
  {
    version: '1.17.18',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Search your chats',
    improved: [
      'Your chats has search across the top, with the words you searched for highlighted.',
      'New chat sits beside the title, and your name and Settings are at the bottom of Your chats.',
      'In dark mode, Your chats matches the home screen’s navy.',
    ],
    fixed: [
      'The sun and moon catch up when you come back to the app, so the moon no longer lingers into the afternoon.',
    ],
  },
  {
    version: '1.17.17',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'The home screen follows the sun',
    improved: [
      'The home screen switches to the moon and night sky at Markham’s real sunset, and back to the sun at sunrise.',
      'The greeting says “Good afternoon” until sunset and “Good evening” after it.',
    ],
  },
  {
    version: '1.17.16',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Your chats, tidied up',
    improved: [
      'On a partly cloudy day the weather shows the sun behind a cloud, and the moon at night.',
      'Each chat and saved question in Your chats has a ⋯ button with its actions: open, save, share or delete.',
      'Your chats lines up with the home screen, and its buttons sit clear of the swipe bar.',
    ],
    fixed: [
      'Voice questions that mishear Markham’s Chinese name are put right.',
    ],
  },
  {
    version: '1.17.15',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'A home screen that follows the weather',
    new: [
      'Small handles at the left and right edges of the home screen open your chats and city services.',
    ],
    improved: [
      'The home screen turns a pale sky on a bright day and deep navy at night or in cloud, rain or snow.',
      'The question bar sits a little higher, clear of the swipe bar at the bottom of the screen.',
      'Tags on the home screen are easier to read.',
    ],
  },
  {
    version: '1.17.14',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Clearer home screen buttons and deals',
    improved: [
      'The local deal shows the shop’s photo and a View button.',
      'The weather on the home screen shows just the temperature and its icon. Tap it for the full forecast.',
      'The buttons at the top of the home screen are larger and easier to tap.',
    ],
    fixed: [
      'On a small screen, pickup days that don’t fit show as +1, +2 and so on instead of disappearing.',
    ],
  },
  {
    version: '1.17.13',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'A tidier home screen',
    improved: [
      'The weather shows the daytime sky when the greeting says good morning, even before a winter sunrise.',
      'The local deal is tagged Offer and stands out from the city updates, and City updates always ends with a link to your Inbox.',
      'Press and hold an icon at the top of the home screen to see what it is.',
    ],
    fixed: [
      'On a small screen, items hidden to save room come back once there’s space.',
    ],
  },
  {
    version: '1.17.12',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'PDF page numbers, bakeries and a local deal on the home screen',
    new: [
      'When an answer cites a PDF, the source shows the page number, and View page opens the PDF at that page.',
      'Deals now include bakeries, and a deal’s sheet shows whether the shop is open now and where to park.',
      'The home screen can show one local deal under the city updates.',
      'City updates has a See all link when there are more than three.',
    ],
    improved: [
      'Deal cards show the deal’s main conditions, and questions you ask from a deal stay about that shop.',
      'The weather on the home screen has its own block, with a large temperature and the sky’s icon.',
      'The microphone button in the question bar is easier to see.',
      'In Chinese, English letters and numbers look cleaner.',
    ],
  },
  {
    version: '1.17.11',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Feels-like weather and a sheet for each deal',
    new: [
      'Tap a deal to open its sheet: the shop’s address, the code to show at the till, the terms, questions to ask about the shop, and directions.',
      'Filter deals in My Markham, including a Walkable filter for shops near you.',
    ],
    improved: [
      'The home screen shows a larger temperature, how cold it feels, and the chance of rain or snow.',
      'Weather warnings such as fog or a storm stand out in amber.',
      'When something goes wrong in the chat, it says what happened and what to do, with a clear Retry button.',
      'The + in the question bar is gone; an answer that needs your location asks for it.',
    ],
  },
  {
    version: '1.17.10',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Tidier chats, source previews and a night-sky dark mode',
    new: [
      'Tap a source number in an answer to preview the page (who published it, a quote and when it was updated) without leaving the app.',
      'In dark mode, every page has the home screen’s night sky.',
    ],
    improved: [
      'Long chats stay tidy: only your newest question is open, and earlier ones fold away until you need them.',
      'Long answers show their opening first, with Show full answer; long lists show four items and Show more.',
      'The weather is at the top left of the home screen, and swiping from the right edge opens Services again.',
    ],
    fixed: [
      'A message you open from the home screen is marked read in your inbox too.',
      'Send my location keeps anything you type while it finds you, and no longer cuts off an answer that’s coming in.',
    ],
  },
  {
    version: '1.17.9',
    date: '2026-12-10',
    delivery: 'automatic',
    title: 'Pickup day up front, and a cleaner chat',
    new: [
      'If Hey Markham doesn’t know where you are, the answer offers Use my location or a quick pick of Markham neighbourhoods.',
    ],
    improved: [
      'Your next curbside pickup is the main card on the home screen, with what goes out and when (Today, Tomorrow, or the day).',
      'City updates are colour-coded by urgency and show the first line of each message.',
      'The chat is a plain, light page; older questions fold away, and share, save and remind sit in a ⋯ menu under each answer.',
    ],
  },
  {
    version: '1.17.8',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'One simple screen, and a smarter question bar',
    new: [
      'Tap + in the question bar to send your location with a question.',
      'Seasonal quick questions: snow clearing in winter, outdoor pools in summer.',
    ],
    improved: [
      'No more tabs at the bottom: everything starts from the home screen. Your inbox is under the bell, and Services is in the menu.',
      'The question bar grows as you type, and the mic turns into Send once you’ve written something.',
      'Sources in answers are small numbers you can tap, and suggested follow-ups sit just above the question bar.',
    ],
    fixed: [
      'Swiping from the left edge to open your chats keeps working, however often you use it.',
    ],
  },
  {
    version: '1.17.7',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'Neater pickup tags and a clearer trending button',
    improved: [
      'Your next pickup’s tags sit neatly together and no longer run into the edge of the screen.',
      'The trending button at the top of the home screen now says “Popular” beside the flame.',
    ],
  },
  {
    version: '1.17.6',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'Tidier home screen details',
    improved: [
      'Two more quick questions: sorting your waste, and power outages.',
      'Chinese dates are more compact, and the temperature reads more clearly.',
      'Hanukkah keeps its greeting without candles over the sky.',
    ],
  },
  {
    version: '1.17.5',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'A leaner home screen',
    improved: [
      'Your next pickup shows what goes out as small coloured tags, and a holiday change is said first.',
      'City updates on the home screen show up to three at a glance, each tagged with its kind, such as traffic or GO train. The rest are in Inbox.',
      'Two quick questions to start: this week’s events and YRT.',
    ],
  },
  {
    version: '1.17.4',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'A dark glass tab bar',
    improved: [
      'The tab bar at the bottom is dark glass on every screen, and the current tab stands out in white.',
      'The first quick question shows this week’s community events.',
      'Events on the home screen get an icon for what they are, such as swimming, books or a class.',
      'The sky’s name sits centred under its weather icon.',
    ],
  },
  {
    version: '1.17.3',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'The home sky behind your chats',
    improved: [
      'A chat keeps the home screen’s sky softly behind it: its colour, a clear night’s stars and the season’s candles.',
      'Sources fold into one line under an answer, and follow-up questions sit in a single row beneath it.',
      'A road is mentioned once on the home screen, not again in the city updates.',
      'Chinese text reads more evenly next to numbers and English words.',
    ],
  },
  {
    version: '1.17.2',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'Quick questions, and a calmer home screen',
    new: [
      'Above the question bar, three quick questions (pickup calendar, community centre hours, YRT buses) ask in one tap.',
    ],
    improved: [
      'Today no longer repeats a closure or road that the city updates below it already mention.',
      'Hanukkah’s candles glow warmly, and the sky deepens a touch towards the bottom.',
    ],
  },
  {
    version: '1.17.1',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'Deals on cards, and Settings a swipe away',
    new: [
      'On the home screen, swipe from the right edge to open Settings.',
      '“Picked for you” at the top of Deals: one deal for this time of day, close to home.',
    ],
    improved: [
      'Each deal sits on its own card with the shop’s photo, and shows how many days or how many are left.',
      'Filter deals by kind of business, or by the nearest.',
      'The edges of the home screen are easier to swipe from.',
    ],
  },
  {
    version: '1.17.0',
    date: '2026-12-09',
    delivery: 'store',
    title: 'A friendlier first start, and deals that read like a local guide',
    new: [
      'The first time you open the app, pick your language and set home from your location, then see your next pickup.',
      'The home sky marks the seasons and holidays, from the calendar and the weather.',
      '“Around Markham” under Today shows up to three service updates, GO and road notices. Tap one to read it.',
      'With no connection, the Inbox and My Markham open on the copy saved on your phone, and say when it was saved.',
      'In a chat, swipe from the left edge to go back home.',
    ],
    improved: [
      'Deals show the offer, the shop and how far it is from home.',
      'On the home screen, the mic sits inside the question bar.',
      'Buttons, sheets and chips look the same everywhere in the app.',
      'Chinese text has more room between lines, and French labels no longer get cut off.',
      'City messages show their headings, links and lists properly.',
    ],
    fixed: [
      'The weather sky no longer shows a moon after sunrise.',
      'The note about local businesses shows only when there are deals.',
    ],
  },
  {
    version: '1.16.10',
    date: '2026-12-09',
    delivery: 'automatic',
    title: 'Chats that are easier to follow',
    new: [
      'Left a chat for the home screen? “Continue your chat” takes you back to it for 30 minutes.',
      'When you’re signed in, your next reminders show at the top of the Inbox.',
      'Each item in the sorting guide ends with “Ask Hey Markham about it”.',
    ],
    improved: [
      'In a chat, only the latest answer stays open. Earlier ones fold under their question, and a tap opens them again.',
      'The mic sits beside the question bar in a chat, and speaking opens a panel from the bottom, so the chat stays in view.',
      'On the home screen, the greeting and Today sit right under the weather.',
    ],
    fixed: ['The keyboard goes away when you start speaking a question.'],
  },
  {
    version: '1.16.9',
    date: '2026-12-08',
    delivery: 'automatic',
    title: 'A tidier Services page',
    improved: [
      'Services starts its questions higher up, and “Ask your own question” sits after them for when none fits.',
      'Other organizations now show one row each, with the phone number underneath and a call button.',
    ],
    fixed: ['The last row on Services no longer hides under the tab bar.'],
  },
  {
    version: '1.16.8',
    date: '2026-12-08',
    delivery: 'automatic',
    title: 'Fewer ways to the same page, and small fixes',
    improved: [
      'Services opens from its tab along the bottom; the panel that slid in from the right edge is gone.',
      'Deals now sit right under the page title.',
    ],
    fixed: [
      'Account details that couldn’t load no longer show a placeholder for ever; they’re tried again when you come back.',
      'Memory settings that couldn’t load say so instead of spinning.',
      'A deal that was taken down before you used its code now says so.',
      '“Copied” shows only when copying worked.',
      'In Chinese, page titles are bold again.',
    ],
  },
  {
    version: '1.16.7',
    date: '2026-12-08',
    delivery: 'automatic',
    title: 'A calmer home screen',
    improved: [
      'Home keeps to the weather, the microphone, your next pickup and the one thing worth knowing today: a City alert, a closure near home, or the day’s top City news.',
      'Trending questions open from the flame at the top of Home.',
      '“Remember your chats?” is now asked in My Markham instead of on Home.',
      'Answers have clearer headings for their sources and what to ask next.',
    ],
    fixed: [
      'The items on Home no longer show cut off above the microphone.',
      'In Chinese, lists like pickup items use 、 instead of an English comma.',
    ],
  },
  {
    version: '1.16.6',
    date: '2026-12-08',
    delivery: 'automatic',
    title: 'Tabs along the bottom, and quicker answers',
    new: [
      'Home, Inbox, Deals and Services now sit in a bar along the bottom, one tap away from anywhere. Inbox shows how many messages are unread.',
      'Deleted a message by mistake? Tap Undo in the note that appears.',
      'Home suggests two questions people ask this time of year, with More for the rest.',
    ],
    improved: [
      'Answers start with the short answer, in larger text, and the official sources fold away until you want them.',
      'The home screen sky is calmer, and at large text sizes today’s items come before the suggested questions.',
      'Buttons, notices, forms and empty pages look the same everywhere, and Services and Your profile are laid out like Settings.',
      'A show with several performances is one message in Inbox, listing every date.',
    ],
    fixed: [
      'In Chinese, dates in Inbox and elsewhere showed in English on Android. They’re now in Chinese.',
      'Switches on Android look right, with a white knob.',
      'A shop’s QR code no longer shows “No deals right now” right under that shop’s deals.',
    ],
  },
  {
    version: '1.16.5',
    date: '2026-12-07',
    delivery: 'automatic',
    title: 'Easier to read, in light and dark',
    improved: [
      'Lists like My reports and Popular questions are cleaner: plain rows, without boxes and shadows.',
      'Bin colours on the pickup calendar and the home-screen widget are a little deeper, so their icons are easier to see.',
      'Bold text looks properly bold on Android, and at large text sizes shop addresses and level names wrap instead of being cut off.',
    ],
    fixed: [
      'In dark mode, Delete buttons and the unread count on the bell are easier to read.',
      'With Reduce Motion on, the chat and My Markham jump instead of scrolling, and the microphone stays still.',
      'The ⓘ buttons are easier to tap, and VoiceOver and TalkBack name the button that closes your chats.',
    ],
  },
  {
    version: '1.16.4',
    date: '2026-12-07',
    delivery: 'automatic',
    title: 'Cleaner, less cluttered screens',
    improved: [
      'Screens are simpler: fewer lines of explanation, and anything worth knowing is a tap away behind ⓘ.',
    ],
    fixed: [
      'A deal you used now changes from the green Used card to “Used on …” after 15 minutes, even if you keep the deal open.',
      'VoiceOver reads out the “Which bin?” result only right after you answer.',
    ],
  },
  {
    version: '1.16.3',
    date: '2026-12-06',
    delivery: 'automatic',
    title: 'Easier to read, and a cleaner Services page',
    improved: [
      'The whole app now uses Atkinson Hyperlegible, a typeface drawn for people with low vision, so letters like I, l and 1 never look alike.',
      'Headings are easier to read, and anything urgent today, like a weather alert or snow on the way, now stands out in amber.',
      'Services is simpler: each service is just its icon and name, so you can find the one you need at a glance.',
    ],
  },
  {
    version: '1.16.2',
    date: '2026-12-06',
    delivery: 'automatic',
    title: 'A QR code for your deal codes',
    new: [
      'Your deal code now comes with a QR code, so a shop with a scanner can read it straight from your phone.',
    ],
  },
  {
    version: '1.16.1',
    date: '2026-12-06',
    delivery: 'automatic',
    title: 'Use a deal at the till, and tell your neighbours when snow is coming',
    new: [
      'At the till, slide “Slide to use” on your deal in front of the staff. The card turns green with a ticking clock, so they can see it’s really yours, and nothing is needed at the business.',
      'Every deal now has its own artwork, so “1+1”, “15% off” or a free gift stands out at a glance. All deals opens with a featured offer.',
      'When snow is on the way, My Winter Markham lets you share the parking and bin rules and the City’s plow map with your neighbours, in your language.',
    ],
    improved: [
      'Answers you share now end with a link to get Hey Markham, so whoever you send them to can ask their own questions.',
    ],
  },
  {
    version: '1.16.0',
    date: '2026-12-06',
    delivery: 'store',
    title: 'Deals from local businesses, and an easier Create account',
    new: [
      'My Markham’s What’s Happening now has a Deals tab: offers from Markham businesses, just for app users. Tap one to get a code to show at the till. You’ll see the same code whenever you come back. All deals lists every offer and the codes you’ve got.',
      'Create account now asks for your password twice, and can suggest a strong one for you.',
    ],
    improved: [
      'Road work and closures near your home now have their own section, just below What’s Happening.',
      'If Google sign-in doesn’t work, the message now says which step went wrong, so it’s easier to get help.',
    ],
    fixed: [
      'On iPhone, putting the keyboard away after typing a question no longer closes the app.',
    ],
  },
  {
    version: '1.15.0',
    date: '2026-12-05',
    delivery: 'store',
    title: 'Notifications now reach Android phones',
    fixed: [
      'On Android, notifications for things you follow, new inbox messages and reminders now reach your phone. Install this version and open the app once to turn them on.',
    ],
  },
  {
    version: '1.14.37',
    date: '2026-12-05',
    delivery: 'automatic',
    title: 'York Region and GO Transit as sources, and a steadier inbox',
    improved: [
      'Settings › Data sources now lists York Region (news and road closures) and Metrolinx (GO train news) beside the City’s sources.',
      'A translated message now suggests checking the English original, since messages also come from York Region and Metrolinx, not only the City.',
    ],
    fixed: [
      'After updating, a phone that already had notifications no longer has all its messages marked as read.',
      'Turning a notification choice on and off quickly now keeps the last choice you made.',
      'A past chat that finished loading after you started a new or temporary chat no longer replaced it.',
      'Searching Your chats ignores accents and curly quotes, so “ecole” finds “école”.',
      'Smaller fixes: Saved and the read-aloud and memory settings try again instead of spinning after a failed load, VoiceOver can close the home menu, and an invite link with a typo no longer causes trouble.',
    ],
  },
  {
    version: '1.14.36',
    date: '2026-12-03',
    delivery: 'automatic',
    title: 'GO train notifications for commuters',
    new: [
      'In Messages & notifications, a new Commute (GO train) choice tells you about Stouffville line delays, cancellations and service alerts. It’s off until you turn it on.',
    ],
    fixed: [
      'A new chat or a temporary chat keeps the microphone in the message bar.',
      'A level-up notice you closed no longer comes back, and coming back to the app on a new day shows that day’s “Which bin?” question.',
      'A notification choice or language change made while offline is now sent the next time you open the app.',
    ],
  },
  {
    version: '1.14.35',
    date: '2026-12-02',
    delivery: 'automatic',
    title: 'York Region news, and fewer “new” messages on a new phone',
    improved: [
      'My Markham’s News now lists York Region’s news about Markham beside the City’s, and each item says where it’s from: markham.ca or york.ca.',
      'On a new install, the inbox no longer shows weeks of old messages as new. They’re still there to read, but without a dot or a count on the bell.',
    ],
    fixed: [
      'My Markham could stay black when the phone was slow to read your saved home address. It now shows a spinner, and carries on after a few seconds.',
      'On the home screen, tapping outside the keyboard now puts it away.',
      'Smaller fixes: the invite screen’s “Copied” is for the code you copied, City events follow a change of language, and you’re no longer asked to add a home address you’ve already saved while your ward loads.',
    ],
  },
  {
    version: '1.14.34',
    date: '2026-12-02',
    delivery: 'automatic',
    title: 'A simpler Settings, and sign-in buttons in colour',
    improved: [
      'Account is simpler: tap your card to edit your profile. Delete account is now a small line at the end of the page, and it still asks before deleting anything.',
      'About shows the version under the app’s name, and every row fits on one line. “About Hey Markham” is now called Website.',
      'In Settings, Messages & notifications comes right after Language. To share the app, use the home screen’s menu.',
      'My Markham’s winter section is shorter: weather alerts and City announcements, snow plow status and winter parking come first, and the rest is under “More winter services”. What’s Happening’s tabs are now News, Events and Near you, so their names fit.',
      'The Google, Microsoft and email sign-in buttons are white, with their logos in full colour.',
    ],
  },
  {
    version: '1.14.33',
    date: '2026-12-01',
    delivery: 'automatic',
    title: 'Today’s brief, one tap from the morning brief',
    new: [
      'Tap the morning brief to open Today’s brief: the weather and any alerts, snow, your pickup, property tax due and Council, every closure and road work near home with how far, all of today’s events, the City’s latest news and your unread messages. Tap any of them to go straight there. You can also open it from Settings › Morning brief.',
    ],
    fixed: [
      'Tapping a notification while the app was closed could close the app instead of opening it.',
    ],
  },
  {
    version: '1.14.32',
    date: '2026-11-30',
    delivery: 'automatic',
    title: 'Less to read',
    improved: [
      'Shorter, clearer text across My Markham, Follows, memory, the morning brief and read-aloud minutes, in all four languages.',
    ],
    fixed: [
      'Garbage day reminders no longer reschedule before your saved choice has loaded when the app opens.',
      'The pickup day picker no longer starts with “Or” when there’s no home address or location to look up from.',
    ],
  },
  {
    version: '1.14.31',
    date: '2026-11-29',
    delivery: 'automatic',
    title: 'A morning brief for your day in Markham',
    new: [
      'Morning brief: one notification each morning, at a time you choose, with what matters that day: snow in the forecast, your garbage pickup, property tax due, closures and new road work near home, Council meetings and events. On a morning with nothing to tell you, it stays quiet. Turn it on in Settings › Notifications › Morning brief, or from My Markham.',
    ],
  },
  {
    version: '1.14.30',
    date: '2026-11-29',
    delivery: 'automatic',
    title: 'A clear word when read-aloud takes a break',
    improved: [
      'If Hey Markham’s read-aloud voice is paused for the rest of the month, the app tells you once a day, and your phone’s own voice reads answers until it’s back.',
    ],
  },
  {
    version: '1.14.29',
    date: '2026-11-29',
    delivery: 'automatic',
    title: 'A new look for Hey Markham',
    improved: [
      'The new Hey Markham logo appears on the sign-in screen, beside answers, in Settings › About and on the home-screen widget.',
    ],
  },
  {
    version: '1.14.28',
    date: '2026-11-29',
    delivery: 'automatic',
    title: 'More of the app in Chinese and French',
    improved: [
      'What’s Happening in My Markham shows City news and event titles in French, Simplified or Traditional Chinese once they’ve been translated. Street and facility names stay as the City writes them.',
      'Notifications about City news, events and alerts arrive in the language you chose.',
      'Weather warnings and watches from Environment Canada show their names in Chinese.',
      'What goes where keeps the item you tapped in your language in the search box.',
      'Following has a ? beside its title: tap it to see how following works.',
      'Read-aloud minutes in Settings also shows how many voice questions you have left today. When they’re used up, the app says you can still type, and more come at midnight.',
    ],
    fixed: [
      'A saved school’s Fraser rating no longer disappears after the app restarts.',
      'Local updates in My Markham no longer loads forever when your home couldn’t be looked up. It says “Not available right now”.',
      'Signing in on a stalled connection now stops after 20 seconds and says the service can’t be reached.',
    ],
  },
  {
    version: '1.14.27',
    date: '2026-11-28',
    delivery: 'automatic',
    title: 'School links that work',
    improved: ['Invite a neighbour in the menu is shorter: just the name and the minutes you earn.'],
    fixed: ['Website links for some York Region District School Board schools didn’t open. They now go to the school’s site.'],
  },
  {
    version: '1.14.26',
    date: '2026-11-28',
    delivery: 'automatic',
    title: 'A tidier My Markham, with school suggestions',
    new: [
      'Fold away any section of My Markham you don’t need right now: tap its title to hide it, and tap again to bring it back. The app remembers your choice.',
      'Your schools suggests the schools closest to your home. Add one with a tap. Your own schools show a little house on their icon.',
    ],
    improved: [
      'Removing a school now works the way you’d expect: tap the red button and it stays gone.',
      'Choosing your pickup day by hand: A and B now appear right under the week, on the same page.',
      'My Winter Markham only shows weather alerts and City announcements when there are some.',
      'My Neighbourhood Alerts shows which alerts are on in one line. Tap it to change them in Settings › Notifications. Garbage day reminders are on the pickup page.',
    ],
    fixed: [
      'If notifications are allowed but can’t reach your phone, the app now says so instead of staying silent.',
    ],
  },
  {
    version: '1.14.25',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'My Markham, one tap from the home screen',
    new: ['My Markham has its own button at the top of the home screen, next to notifications.'],
    improved: [
      'In My Councillor, tap your councillor’s photo to open their profile on markham.ca. Email and Call are now buttons right beside their name.',
      'Choosing your pickup day by hand: after your weekday, pick A or B, as on the City’s collection calendar. Not sure which? Each one shows when its garbage next goes out.',
    ],
  },
  {
    version: '1.14.24',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'Choose your kids’ schools in My Markham',
    improved: [
      'Schools in My Markham now shows your own schools. Tap Edit to remove a school or search every Markham school by name, so a gifted or IB program across town can be on your list, for as many kids as you have. Until you choose, the closest elementary and secondary school are shown. Your choices stay on your phone.',
      'Don’t need schools? Hide the whole block from the same screen, and bring it back with “Show schools” at the end of the page.',
      'My Markham is quieter: the small notes under each section are gone.',
    ],
  },
  {
    version: '1.14.23',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'Just the schools you care about in My Markham',
    improved: [
      'My Markham now shows only the closest elementary school and the closest secondary school. If one isn’t yours, tap the hide button next to it and the next closest takes its place. Hidden schools stay hidden, and “Show hidden schools” brings them back.',
    ],
  },
  {
    version: '1.14.22',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'Find your pickup day from your home address or where you are',
    fixed: [
      'On the Pickup day screen, you now find your pickup day with “Use my home address” or “Use my current location” instead of typing an address, the same way your home address is set. You can still choose your day by hand.',
    ],
  },
  {
    version: '1.14.21',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'Set your home address at home, from your location',
    improved: [
      'Your home address is now set from where you are, not typed. In My Markham, tap “Use my location”, then pick your home from the addresses around you. This keeps anyone from saving someone else’s home as theirs. Your location is used only to find the addresses and isn’t kept. An address you already saved stays.',
      'When you mark an answer as not helpful, you can now say whether the information was wrong, out of date or missing something.',
    ],
  },
  {
    version: '1.14.20',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'Starts faster, and service pages give answers about that service',
    improved: [
      'The app starts faster and does less in the background, which can help your battery.',
      'A question you ask from a page under Services, by tapping it or saying it, now stays on that service. For example, a question on the Pets page gets an answer about pets.',
    ],
  },
  {
    version: '1.14.19',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'A tidier About page',
    improved: [
      'About now shows the app’s version as its own row. Press and hold the number to copy it, for example when you write to us. The note that Hey Markham is independent of the City and YRT is now at the bottom of the page.',
    ],
  },
  {
    version: '1.14.18',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'My Markham no longer repeats the weather',
    improved: [
      'My Markham shows a weather warning, watch or advisory only when Environment Canada has one in effect for Markham. The weather itself, snow included, is on the home screen.',
    ],
  },
  {
    version: '1.14.17',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'One home address everywhere in the app',
    fixed: [
      'The home address in your profile and the one in My Markham are now the same. Change it in either place and the app uses the new one everywhere: My Markham, the home screen, your questions and garbage day lookup. If you sign out, it’s removed from your phone.',
    ],
    improved: [
      'About is shorter. Where the app’s information comes from is now under About › Data sources.',
      'The Trending button on the home screen now looks like the notifications and menu buttons next to it.',
      'Garbage day lookup offers your home address in one tap.',
    ],
  },
  {
    version: '1.14.16',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'My Markham, rebuilt: your season, your councillor, what’s happening and alerts',
    new: [
      'My Winter Markham shows weather alerts from Environment Canada, snow in the forecast, the City’s plow map and its latest snow announcement with its date, parking rules, sidewalk clearing and road conditions. In summer it becomes My Summer Markham, with heat, splash pads and pools.',
      'My Councillor is found from your address: your ward councillor’s photo, email, phone and website, and Council’s latest and next meetings with the agenda and video.',
      'What’s Happening has City News, Community Events and Local Updates near your home. Each item shows where it’s from, its date and a link to the official page, and old items are taken down.',
      'Nearby Facilities adds sports facilities, a park with walking paths, the City’s pools, and nearby schools with their school board.',
      'My Neighbourhood Alerts lets you choose, right there, the alerts you get: road work, snow and facility closures, City news and events, urgent alerts, and garbage day reminders.',
    ],
  },
  {
    version: '1.14.15',
    date: '2026-11-27',
    delivery: 'automatic',
    title: 'See which answers the Hey Markham team has checked',
    new: [
      'When a person on the Hey Markham team has checked an answer against the City’s own page, it now says so under the answer, with the date it was checked. Hey Markham is independent of the City, so this is our own check, not the City’s.',
    ],
  },
  {
    version: '1.14.14',
    date: '2026-11-26',
    delivery: 'automatic',
    title: 'Say English names in any language, and the app hears them',
    improved: [
      'Voice questions catch City names and terms better: Building Permit, Property Tax, Zoning By-law, Markham Civic Centre, neighbourhoods like Unionville and Cornell, and main roads like Highway 7 and Yonge Street.',
      'With the app in Chinese, you can still say English names, as in “我想申请 Building Permit”. The app listens for them, and the answer still comes back in Chinese.',
    ],
  },
  {
    version: '1.14.13',
    date: '2026-11-26',
    delivery: 'automatic',
    title: 'Ask when your next pickup is, and see what Hey Markham remembers',
    new: [
      'Ask “When is my next garbage day?” or “Is garbage tomorrow?” and get the date and what goes out, from the City’s calendar for the pickup zone you chose on the Pickup screen. With memory on, Hey Markham remembers your zone; otherwise it’s used only for that answer.',
      'Settings › Account › Memory shows what Hey Markham remembers about you (pickup day, ward, area, language), with a button to forget each one.',
    ],
  },
  {
    version: '1.14.12',
    date: '2026-11-25',
    delivery: 'automatic',
    title: 'Answers about places near you use your saved home address',
    improved: [
      'With a home address saved in My Markham, questions like “nearest park” or “who is my councillor” are answered for your home, without turning on location. It’s used only for those answers and isn’t stored.',
      'Ask about a part of Markham by name: “parks in Cornell”, “libraries near Markham Centre” or “which ward is Unionville in?”.',
      'Voice: when an answer takes a moment, you hear “Still checking, one moment”, and Chinese answers start being read sooner.',
      'Answers read aloud sound more natural: no more reading out decorative symbols, and phone numbers, lists and Chinese punctuation read properly.',
    ],
  },
  {
    version: '1.14.11',
    date: '2026-11-25',
    delivery: 'automatic',
    title: 'Business & licences, and who to contact when it isn’t the City',
    new: [
      'Business & licences in Services: business licences and renewals, home businesses, and lottery, bingo and raffle licences, with questions like what a licence costs and what a restaurant needs.',
      '“Not run by the City” on a Services page tells you who handles part of a service instead, with their page and a number to tap and call: Miller Waste for missed blue box pickups and new blue boxes (since January 1, 2026), MPAC for property assessments, York Region for its roads and YRT for buses, the Ontario SPCA and Shades of Hope Wildlife Refuge for animals, the Province for tobacco permits, York Region Public Health for health inspections, and Markham Public Library.',
    ],
    improved: [
      'Questions about business licence fees get the City’s latest published fees, from 2025, and a reminder to confirm with Business Licensing.',
      'Clearer answers on reporting potholes, damaged signs, blocked sidewalks and water leaks, on construction noise hours, and on overgrown yards and broken-down cars.',
      'School buses’ contact is in the same “Not run by the City” section.',
    ],
  },
  {
    version: '1.14.10',
    date: '2026-11-25',
    delivery: 'automatic',
    title: 'Contact the City, like every other page',
    improved: [
      'Contact the City opens like the other pages in Services, with the same Back and Home buttons.',
      'The temperature on the home screen is a more comfortable size, next to the weather icon.',
    ],
  },
  {
    version: '1.14.9',
    date: '2026-11-24',
    delivery: 'automatic',
    title: 'Celsius or Fahrenheit, and a livelier Trending',
    new: [
      'The temperature on the home screen shows °C or °F. Tap it to switch; Hey Markham remembers your choice.',
      'The Trending flame flares up when a question has become hot since you last looked.',
    ],
    improved: [
      'Tap the weather icon to open Environment Canada’s forecast for Markham.',
      'Trending has a brighter, two-tone flame.',
      'Invite a neighbour stands out in the menu, with the bonus minutes you earn for each neighbour who joins.',
    ],
  },
  {
    version: '1.14.8',
    date: '2026-11-24',
    delivery: 'automatic',
    title: 'Smoother pages from Services',
    fixed: [
      'Pages opened from Services on the home screen open straight away, and Back returns you to Services as you left it.',
    ],
  },
  {
    version: '1.14.7',
    date: '2026-11-24',
    delivery: 'automatic',
    title: 'What’s happening, right on Services',
    new: [
      'Services cards show what’s coming up: your next pickup, the next property tax due date, road work near home and events this week.',
      'My Markham shows your mayor and regional councillors.',
    ],
    improved: [
      'Building & permits is easier to find in Services, with questions on deck permits, basement second suites and the documents a permit needs.',
      'Your account page shows what each section holds, like how many chats you have.',
    ],
  },
  {
    version: '1.14.6',
    date: '2026-11-24',
    delivery: 'automatic',
    title: 'One invite code, one neighbour',
    improved: [
      'Each invite code is for one neighbour. Once it’s used, you get a new code to share with the next one, so your invites always count.',
      'If a code was already used, Hey Markham says so: ask your neighbour for their new code.',
    ],
  },
  {
    version: '1.14.5',
    date: '2026-11-24',
    delivery: 'automatic',
    title: 'A clearer Settings page',
    improved: [
      'Settings is grouped so things are easier to find: General, Read aloud, Privacy, and Help & about.',
      'Everything about answers read aloud is together: when to read aloud, the voice, and your minutes left.',
    ],
  },
  {
    version: '1.14.4',
    date: '2026-11-24',
    delivery: 'automatic',
    title: 'Invite a neighbour, on its own page',
    improved: [
      'Invite a neighbour has a page of its own: your code, a Share button, how many neighbours joined, and a place to enter a code you were given.',
      'Read-aloud minutes now shows just your minutes, with a link to invite a neighbour for more.',
      'Send feedback is shorter and quicker to fill in.',
    ],
  },
  {
    version: '1.14.3',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Your account, in one place',
    improved: [
      'Settings, then Account, is grouped: your profile and memory first, then your activity (your questions, reminders, what you follow and your Community Journey level), then read aloud.',
      'See how many read-aloud minutes you have left, and invite a neighbour for more, right from your account.',
    ],
  },
  {
    version: '1.14.2',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'A clearer menu',
    improved: [
      'The menu at the top right of the home screen is grouped: your account first, then Your chats, Temporary chat and Services, then Invite a neighbour, then Settings and help.',
      'Invite a neighbour now says what it earns: bonus read-aloud minutes.',
      'With large text, the menu scrolls so nothing is cut off, and screen readers read it as a menu.',
    ],
  },
  {
    version: '1.14.1',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Invite a neighbour from the menu, and Home a tap away',
    improved: [
      'Invite a neighbour is in the menu at the top right of the home screen: one tap to share your invite link.',
      'In a chat, tap Home at the top left to go back to the home screen. Your chat stays in Your chats.',
      'Pages in Services, like Recreation, My Markham and garbage pickup, have Home at the top right, straight back to the home screen.',
    ],
  },
  {
    version: '1.14.0',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Read-aloud minutes, and more for inviting a neighbour',
    new: [
      'Hey Markham reads answers aloud in a natural voice for a number of minutes every day. See what’s left in Settings, under Read-aloud minutes. When they run out, your phone’s own voice reads instead, until midnight.',
      'Invite a neighbour: share your link from Read-aloud minutes. When a neighbour signs up with it, you both get bonus read-aloud minutes, and bonus minutes don’t expire.',
      'Got an invite? Open the link, sign in, and your bonus minutes are added. You can also type the code in Settings, under Read-aloud minutes.',
      'Share the app in Settings now sends your own invite link.',
    ],
  },
  {
    version: '1.13.11',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'A simpler Services',
    improved: [
      'Services no longer has a search box: every topic is right there to tap. To ask about anything else, use the question bar on the home screen.',
    ],
  },
  {
    version: '1.13.10',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'About in the menu, and your address in one place',
    improved: [
      'About is in the menu at the top right of the home screen, and at the bottom of Settings.',
      'The menu is in a clearer order: Temporary chat is right under Your chats, and your Community Journey is under Settings.',
      'In My Markham, tap your address to change it or remove it. Remove address is no longer at the bottom of the page.',
    ],
  },
  {
    version: '1.13.9',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Notifications at a glance, and Services full screen',
    improved: [
      'Notifications has its own bell at the top right of the home screen, with the number of unread ones on it.',
      'Swipe in from the right edge and Services fills the screen. Tap the back arrow, or swipe to the right, to return home. Services is in the menu too.',
      'What’s trending now slides in from the side. Swipe to the right or tap ✕ to close it.',
      'The menu is narrower: the Community Journey shows just its name.',
    ],
  },
  {
    version: '1.13.8',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Services, a swipe away',
    improved: [
      'Swipe in from the right edge of the home screen and it slides aside to show Services, just as your chats are a swipe in from the left. The Services button at the top right opens it too.',
      'Everything from the Services page is there: search, Contact the City, Report a problem, My Markham and every topic. To arrange your topics, tap Customize services.',
      'Your Community Journey is in the menu at the top right.',
    ],
  },
  {
    version: '1.13.7',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'What’s trending, one tap from the top left',
    new: [
      'Swipe in from the right edge of the home screen to open your Community Journey.',
      'Your chats is in the menu at the top right, as well as a swipe in from the left edge.',
    ],
    improved: [
      'What’s trending (the flame) is now at the top left of the home screen. In a chat, the button for your chats is still there.',
    ],
  },
  {
    version: '1.13.6',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Your Community Journey, now a trail with a sky at every level',
    new: [
      'Your Community Journey is now a trail: one stop for each level, with yours glowing and the dots filling in as you go. Tap any stop to see what that level brings.',
      'Every level unlocks a sky: new colours for your home screen, buttons and questions, from Rouge Valley to Markham Gold. Choose any you’ve unlocked under Your skies.',
      'The daily “which bin?” question is back on your journey. Answer it, right or wrong, and it counts.',
    ],
    improved: ['When you reach a new level, you can put its new sky on straight away.'],
  },
  {
    version: '1.13.5',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Touch and hold a chat for more',
    new: [
      'Touch and hold a chat, in your chats or in Settings under Your questions, to open it, ask again, save the question, share it or delete it. Touch and hold a saved question to ask it again, share it or remove it. Swiping to delete still works.',
    ],
    improved: [
      'With large text turned on in your phone’s settings, Settings choices and the home menu no longer cut words off.',
      'The Home link at the top of your chats is gone, so the list starts right away. The app still opens on the home screen, with the weather and Today.',
    ],
    fixed: ['With large text, the numbers in an answer’s numbered list could be cut off.'],
  },
  {
    version: '1.13.4',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Your account and Settings, one tap from home',
    new: [
      'The menu at the top right of the home screen starts with your account: your picture, name and email. Tap it to edit your profile. Guests see Sign in there.',
      'Settings and Send feedback are in that menu too.',
    ],
    fixed: [
      'Settings could open as a blank screen when chosen from your chats.',
      'On Android, the back button could stop working after leaving the home screen with your chats open.',
      'If a page ever fails to open, you now see Try again and Go to the home screen instead of a blank page.',
    ],
  },
  {
    version: '1.13.3',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Every chat starts under Markham’s sky',
    improved: [
      'A new chat and a temporary chat start on the same screen as home, with the weather background and the big mic, instead of a blank page.',
      'In Settings, Send crash reports and Share anonymous usage counts are now under More. They and Weather background are on/off switches.',
    ],
  },
  {
    version: '1.13.2',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'New chat opens a fresh chat',
    improved: [
      'New chat opens an empty chat, ready for your question, instead of the home screen. Find it at the bottom right of your chats, or at the top right during a chat.',
      'At the bottom of your chats: Settings on the left, search in the middle, New chat on the right. To get back to the home screen with the weather and Today, tap Home at the top of your chats.',
    ],
  },
  {
    version: '1.13.1',
    date: '2026-11-23',
    delivery: 'automatic',
    title: 'Today on your home screen, your chats a swipe away, and a calmer header',
    new: [
      'Today, on the home screen: the few things worth knowing today, like a weather warning, your next pickup, property tax due this week, a closure or road work near home, and events today or this weekend. Tap one for the details.',
      'Your chats in a drawer: tap the clock icon at the top left and the home screen slides aside to show them. Search your chats and open Settings from the bottom of the drawer.',
      'A menu at the top right (the … button) has Notifications, your Community Journey and Temporary chat. A red dot means you have unread notifications.',
      'Community Journey lists every level, what each one brings, and where you are now.',
      'Anonymous usage counts, so we can tell which features help: once a day, that the app was opened, and which Today rows get tapped. Nothing you type, and nothing that identifies you. Turn it off in Settings.',
    ],
    improved: [
      'A temporary chat starts on a quiet screen of its own, so it’s clear that it won’t be saved or remembered.',
      'The temperature on the home screen is the one weather.gc.ca shows for Markham.',
      'Weather on the home screen is larger, shows the wind when it’s 20 km/h or more, and the background follows the sky: rain, snow, fog, storms and windy days, and darker at night.',
      'Your picture is your Community Journey level’s badge.',
      'As a guest, you can ask 3 questions a day by voice, on top of your 10 typed questions. Sign in to keep asking.',
      'Crash reports are on unless you turn them off in Settings. They don’t include your account or your photos.',
    ],
    fixed: [
      'The app no longer closes right after opening for some signed-in residents.',
      'Answers are no longer read aloud after you leave the chat.',
    ],
  },
  {
    version: '1.10.0',
    date: '2026-11-22',
    delivery: 'store',
    title: 'What’s happening near home, chats you choose to keep, and your Community Journey',
    new: [
      'My Markham, in Services: add your home address once and see your ward and councillor, your pickup day, and the closest community centre, library, parks and recycling depot. Your address stays on your phone.',
      'Winter in Markham: from November 1 to April 15, My Markham starts with the winter parking rules, the plow tracker and windrow clearing for seniors. When snow is coming, you get a heads-up with the parking rules.',
      'Happening near you, in My Markham: closures at nearby facilities, road work near you, and City events in the next two weeks. Tap one to see the City’s page.',
      'Today near you: under your next pickup on the home screen, the one thing near home most worth knowing today.',
      'Choose whether Hey Markham remembers your earlier chats. You can change it any time in Settings, under Account, then Memory.',
      'Private chats: tap Private before you ask, and that chat isn’t saved or remembered.',
      'Your Community Journey, in Settings: your level, your badges, and a “which bin?” question each day.',
      'Choose your language right on the sign-in screen.',
    ],
    improved: [
      'Answers start being read aloud while they’re still being written, and voice questions get a quick “let me check that for you” while Hey Markham looks.',
      'Brian is the new male voice, in place of Derek. If you chose Derek, you’ll hear Brian.',
      'Tap a place to get directions in Google Maps. Tap the (i) to ask Hey Markham about it.',
      'Weather icons are in colour.',
      'Answers that don’t come from the City’s pages show a small information icon instead of a long notice.',
      'Photos and your inbox load faster, and the app opens more smoothly.',
    ],
    fixed: [
      'Signing in or out with Report a problem open no longer closes the app.',
    ],
  },
  {
    version: '1.8.0',
    date: '2026-11-20',
    delivery: 'store',
    title: 'Markham’s weather on your home screen, and chats you can pick up where you left off',
    new: [
      'Markham’s weather on the home screen: the temperature and a sun, cloud, rain or snow icon, from Environment Canada. Tap it for the forecast, or in snow or freezing rain, to ask when your street will be plowed.',
      'A quiet weather scene behind the home screen, like falling snow or a glow of sun. Turn it off in Settings, under Preferences.',
      'Pick up a past chat: in Your questions, tap a chat to reopen it and keep asking, and Hey Markham remembers what you talked about. Swipe a chat to the left to delete it.',
      'An Account screen: tap your name in Settings to find your profile, your questions, Sign out and Delete account.',
      'As a guest, you can ask 10 questions a day. Sign in to keep asking.',
    ],
    improved: [
      'Trending questions are behind the fire icon at the top right of the home screen.',
      'Your profile shows your initials and fills in as you type, and Save is always at the bottom. If you signed in with Google or Apple, your email comes from there. To remove something, clear it and tap Save.',
      'Report a problem and What goes where: tap the camera to take a photo. On Report a problem and Pickup day, the location button is inside the address box.',
      'Send feedback: if you signed in with Google or Apple, turn on Reply to me instead of typing your email.',
      'Boxes you type in look and work the same everywhere, with an outline that stands out while you type and a message right under them if something’s wrong.',
      'Signing out removes your reports from this phone, with their photos and locations. Your pickup day, theme and language stay.',
      'Answers start sooner: Hey Markham waits less for your location before each question.',
      'Stop works right away, and tapping a notification opens that message.',
      'Your pickup card stays current: it moves on to the next pickup in the evening, after midnight, and once you’re back online.',
      'Leaving a report you haven’t sent asks first, so it isn’t lost by accident.',
      'Messages about problems, like “try again in a minute”, are in your language.',
    ],
    fixed: [
      'Deleting your account now deletes all of it, including your sign-in. If you signed in a while ago, you’re asked to sign in again first.',
      'Asking your next question right after an answer no longer marks that answer as stopped, and it’s still saved to Your questions.',
      'A phone call or a lost connection while you’re speaking no longer sends half a question.',
      'If your profile can’t load, you see Try again instead of an empty form that could clear your details when saved.',
      'When you’re offline, Hey Markham says it can’t connect instead of asking you to sign in.',
      'On Android, a report you didn’t send no longer shows as sent to the City.',
      'Words you’re still speaking when you tap Send are kept in your report.',
      'With VoiceOver, you can now choose options in Settings, like your language, and hear photo and safety messages on Report a problem.',
    ],
  },
  {
    version: '1.6.2',
    date: '2026-11-18',
    delivery: 'store',
    title: 'Your questions and reports, where you’d look for them',
    improved: [
      'Your questions: tap the clock at the top of the home screen to see what you’ve asked and ask again. It’s there when you’re signed in.',
      'My reports: find the problems you’ve reported in Services, right under Report a problem.',
      'Settings is just settings now.',
    ],
    fixed: [
      'Boxes you type in, like your profile or a report, have outlines that are easier to see, in light and dark mode.',
    ],
  },
  {
    version: '1.6.1',
    date: '2026-11-18',
    delivery: 'store',
    title: 'A calmer sign-in that’s easy to read in dark mode, and simpler screens',
    improved: [
      'A calmer sign-in screen: only the Hey Markham logo moves.',
      'Your profile is simpler: just your name, email, phone and address, in one list.',
      'Report a problem has fewer headings and notes. The safety warning, where your report goes and the link to the City’s own form are still there.',
      'In Settings, About and My reports show just their names.',
      'Your question history stays quick to scroll, even after you show many older questions.',
    ],
    fixed: [
      'In dark mode, Continue with Google and the Sign in / Create account switch were hard to read. They’re now white with blue text.',
    ],
  },
  {
    version: '1.6.0',
    date: '2026-11-18',
    delivery: 'store',
    title: 'A simpler sign-in, widgets you can see, and an easier way to set your pickup day',
    new: [
      'Share Hey Markham: tap Share Hey Markham in Settings to send the app to friends and family, by text, email or any app on your phone.',
      'Traffic alerts on their own: road closures and road work in Markham now come under Traffic in your notification settings, so you can turn them off and still get other service updates.',
    ],
    improved: [
      'A cleaner sign-in screen: choose Google, Apple or email, and the email form only appears when you need it.',
      'Set your pickup day faster: tap Use my current location to find your address, or pick your day on a simple week strip.',
      'Scrolling your inbox no longer opens a message’s Delete button by accident. Swipe clearly to the left when you want to delete one.',
      'Less clutter: official City links in Services show just their names, and Send feedback no longer asks for a rating. You can rate the app in the App Store or Google Play.',
    ],
    fixed: [
      'Hey Markham’s home-screen widgets on Android now show up. Before, they could be invisible after you added them.',
    ],
  },
  {
    version: '1.5.0',
    date: '2026-11-16',
    delivery: 'store',
    title: 'Pickup days in your calendar and on your home screen, and your reports in one place',
    new: [
      'Add your pickup days to your calendar: tap Add to my calendar on the Pickup day screen, and each coming pickup goes into the calendar your phone uses, like Google, iCloud or Outlook. Tap it again later to add new dates.',
      'A Pickup day widget for Android: see your next pickup and what goes out right on your home screen. Tap it to open your pickup calendar.',
      'My reports: problems you report to the City are kept on your phone, with your photo, so you can see what you sent and when. Follow up by email, track it on markham.ca, or call the City in one tap.',
      'School buses: find bus delays and cancellations, look up your bus stop, and sign up for email alerts, with Student Transportation Services of York Region, who run school buses for the school boards.',
    ],
    improved: [
      'Deleting inbox messages is easier: swipe a message left, or tap Select to choose several and delete them at once.',
      'A tidier Pickup day screen: the calendar’s icons are named in a legend below it.',
      'Services is simpler: Pickup day is in Waste & recycling, and Contact the City and Report a problem are just one tap.',
    ],
  },
  {
    version: '1.4.0',
    date: '2026-11-15',
    delivery: 'store',
    title: 'What goes where from a photo, reminders for tax and holiday pickups, and City messages in your language',
    new: [
      'Not sure what something is called? Take or choose a photo in What goes where, and Hey Markham names the item and shows where it goes in the City of Markham’s sorting guide. Your photo isn’t kept.',
      'Property tax reminders: the Property tax topic shows the due dates the City has published, and can remind you a week or a day before. Reminders are set on your phone, and new dates are picked up as soon as the City publishes them.',
      'Holiday pickup changes: when a holiday moves your pickup, like Christmas Day to Saturday, the app shows it on your Pickup day and home screen. With pickup reminders on, you also get a heads-up the day before your usual pickup, so you know not to put your bins out.',
      'City messages in your language: if you use Hey Markham in French, Mandarin or Cantonese, news, events and alerts in your inbox are translated for you. Tap a message to read it in full, or Learn more for the City’s original.',
      'Find your pickup day by address: type your Markham address, or use the one in your profile, and Hey Markham looks up your exact collection schedule with the City, so garbage weeks are never mixed up. Your address isn’t kept.',
      'A pickup calendar: see the coming months at a glance, with each pickup day’s bins shown in the City’s colours. Tap a day to see what goes out.',
      'Make Services your own: touch and hold a card to drag it where you want it, or hide services you don’t use. Contact the City and Report a problem are always at the top.',
    ],
    improved: [
      'Tidy your inbox: touch and hold a message to delete it, or delete the messages you’ve read, or all of them, at once.',
      'Search your inbox to find a message quickly.',
      'Pickup day now has its own place in Services, and if you chose your day by hand, the app offers to check it with your address.',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-11-15',
    delivery: 'store',
    title: 'What goes where, and pickup reminders',
    new: [
      'What goes where: search for any item, like a pizza box, batteries or an old TV, and see whether it goes in the blue box, green bin or garbage, out as a bulky item, or to a drop-off. It comes from the City of Markham’s sorting guide, with the City’s instructions and directions to depots.',
      'If an item goes out at the curb, you’ll see when it next goes out on your pickup day.',
      'Pickup reminders: get a reminder the night before at 7 PM, or the morning of at 6 AM. Turn it on from the Pickup day screen. Reminders are set on your phone and follow holiday changes.',
    ],
    improved: [
      'Settings is tidier: About Hey Markham, What’s new, the privacy policy and terms are now together under About, with Help & support and Send feedback on the main Settings page.',
    ],
    fixed: ['“Tap the mic to ask” and other centred text no longer lose their last word on some Android phones.'],
  },
  {
    version: '1.2.0',
    date: '2026-11-15',
    delivery: 'store',
    title: 'Your pickup day, with the next pickup on the home screen',
    new: [
      'Set your pickup day once and see your next curbside pickup and what goes out: garbage, green bin, blue box, yard material and bulky items. Choose your collection day, then the date your next garbage goes out.',
      'Your next pickup shows on the home screen, and the Pickup day screen lists the coming weeks, with holiday changes. It comes from the City of Markham’s collection calendar.',
      'Your pickup day stays on your phone. Your address isn’t sent, and markham.ca’s address lookup is one tap away if you’re not sure of your day.',
    ],
    fixed: ['Send feedback now says what’s missing, instead of seeming to do nothing.'],
  },
  {
    version: '1.1.0',
    date: '2026-11-15',
    delivery: 'store',
    title: 'Report a problem with a photo, get directions to parks and see City events',
    new: [
      'Report a problem to the City with a photo, like a pothole, graffiti or a missed pickup. Hey Markham suggests the type of problem and drafts the details; you check them and send the report to the City from your own email.',
      'Say the details instead of typing them, and tap Use where I am to add the exact spot and street address.',
      'Parks & trails: the nearest park, splash pads, trails and how to book a park.',
      'Directions to nearby parks, libraries, community centres and recycling depots in Apple Maps or Google Maps. Parks show their size and how many kilometres of paths they have, and About tells you more.',
      'Events: what’s coming up at the City, from markham.ca’s event listings.',
    ],
    improved: [
      'Reports can fill in your name, email, phone and address from your profile, only if you turn on Fill in from my profile.',
      'Photos are made smaller and their location data is removed before they leave your phone.',
      'Fixes can now reach you without waiting for a store update.',
      'Send feedback from Settings: rate the app, share an idea or report a problem.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-11-14',
    delivery: 'store',
    title: 'The first release of Hey Markham',
    new: [
      'Ask about City of Markham services by voice or by typing. Answers link to the official pages they come from.',
      'Answers can be read aloud. Choose the voice and how it reads.',
      'English, French, Mandarin or Cantonese, for menus, answers, listening and reading aloud.',
      'Services: topics with common questions, official links and search.',
      'Trending and seasonal questions to get you started.',
      'Use your location, if you allow it, for your ward and the nearest places.',
      'Contact the City from the app: the Contact Centre, email and the City’s request form.',
      'An inbox, with choices about which notifications you get.',
      'Sign in with Apple, Google or email to keep your questions and settings, or continue as a guest. You can delete your account in the app.',
      'App icon shortcuts and an Android home-screen widget.',
      'Light and dark appearance, and screen readers announce when an answer is ready.',
    ],
  },
]

export const latestRelease = releases[0]

/** The page anchor for a version: /app/releases#v1.1.0 */
export function releaseId(version: string): string {
  return `v${version}`
}

/** -1, 0 or 1, comparing MAJOR.MINOR.PATCH numerically */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1
  }
  return 0
}

/** "November 15, 2026" */
export function formatReleaseDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/Toronto',
  })
}
