import {
  Mic, Search, ShieldCheck, Mail, Phone, CheckCircle2, Clock, AlertCircle, Users, Link2, Home, Zap,
  CreditCard, BookOpen, Car, Droplets, Leaf, Waves, CalendarDays, Camera, Navigation, Languages,
  LayoutGrid, Bell, ArrowRight, ArrowUpRight, Signpost, ClipboardCheck, FileText, Sun, MapPin,
  Lock, ListChecks
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroTryLive, StoreButton } from '../HeroTryLive';
import { ContactForm } from '../ContactForm';
import { RevealOnScroll } from '../RevealOnScroll';
import { AnswerSource } from '../AnswerSource';
import { APP_STORE_URL, GOOGLE_PLAY_URL, LIVE_URL } from '../../lib/links';
import { latestRelease } from '../../lib/releases';
import { localeHome, localisePath, type Locale } from '../../lib/i18n';
import { NewTabHint } from '../NewTabHint';
import { InfoTip } from '../InfoTip';

// /, /zh and /fr. One structure, every language: every string lives in `en` / `zh` below, and icons,
// links and layout stay in the JSX. List items line up by position with the icon lists in the
// component, so keep the order the same in every language.
//
// Claims must match what the app and live assistant really do today (see lib/releases.ts), and
// the answer steps mirror the HeyMarkham API's answer layers (docs/ANSWER_LAYERS.md,
// app/rag/fact_support.py, app/services/referrals.py); don't promise more than those do.
// When the English changes, change the Chinese with it.

const en = {
  // Positioning: not a search box but an assistant, shown as the three jobs it does
  pillarsEyebrow: 'Not a search box. An assistant.',
  pillarsTitle: 'You say what you’re trying to do. Hey Markham does the rest.',
  pillars: [
    {
      verb: 'Finds out',
      title: 'The answer, and where it came from',
      description: 'Answers come from official City of Markham information, with every page they used. It knows your Markham too.',
      examples: [
        'Your pickup day, from your address',
        'Your ward, councillor and mayor',
        'The closest library, park, community centre or depot',
      ],
    },
    {
      verb: 'Points you the right way',
      title: 'Who actually handles it',
      description: 'Not everything in Markham is run by the City. Hey Markham tells you who handles it, with their page and a number to tap and call.',
      examples: [
        'Missed blue box? Miller Waste',
        'Property assessment? MPAC',
        'Regional roads and buses? York Region and YRT',
      ],
    },
    {
      verb: 'Helps you get it done',
      title: 'From question to done',
      description: 'Not just a link to read. The next step, ready to take.',
      examples: [
        'Report a pothole with a photo',
        'Reminders for pickup and property tax',
        'Directions, or straight to the page to apply',
      ],
    },
  ],


  // The four things residents come back for, in the owner's order: pickup, snow, buses and GO, City news.
  // Keep each "does" item to what a release note says
  featuresEyebrow: 'What it does',
  featuresTitle: 'The things you check every week',
  scenarios: [
    {
      title: 'Pickup days',
      ask: '“When is my next pickup?”',
      shotAlt: 'The Hey Markham app’s Curbside pickup card: today, garbage, green bin and three more',
      does: [
        'Your next pickup is the main card on the home screen: what goes out, and when',
        'Your exact pickup day from your address, with a calendar of the coming months',
        'A reminder the night before or the morning of, and a warning when a holiday moves your pickup',
        'Your next pickup on an Android home-screen widget',
      ],
    },
    {
      title: 'Snow & plows',
      ask: '“Are the plows out? Can I park on the street tonight?”',
      shotAlt: 'My winter Markham in the app: snow plow status, no street parking during snow clearing, and overnight parking',
      does: [
        'Snow plow status and the City’s plow map, with its latest snow announcement and its date',
        'A heads-up when snow is on the way: no street parking while the City clears snow',
        'Weather alerts from Environment Canada, sidewalk clearing and road conditions',
        'Share the parking and bin rules and the plow map with your neighbours, in your language',
      ],
    },
    {
      title: 'School buses & GO trains',
      ask: '“Is my school bus late? Any delays on the GO train?”',
      does: [
        'Stouffville line delays, cancellations and service alerts, when you turn on GO train notifications',
        'School bus delays and cancellations, your bus stop and email alerts, from Student Transportation Services of York Region',
        'The next YRT bus from the stop closest to home, and the nearest GO train',
      ],
    },
    {
      title: 'City news',
      ask: '“What’s new from the City this week?”',
      shotAlt: 'A City news message in the app’s Inbox: Markham City Clerk certifies 2026 municipal election results',
      does: [
        'City news and York Region’s news about Markham, each saying where it’s from',
        'Closures, road work and service updates in your Inbox',
        'Ask about a message, like a detour around a road closure, or add its date to your calendar',
        'You choose which notifications you get',
      ],
    },
  ],
  moreLifeTitle: 'And the rest of life in Markham',
  moreLife: [
    { title: 'Property tax', description: 'The due dates the City has published, with a reminder a week or a day before.' },
    { title: 'Parking & traffic', description: 'Parking regulations, permits, tickets and road restrictions.' },
    { title: 'Report a problem', description: 'Snap a pothole, graffiti or a missed pickup: Hey Markham drafts the report, and you send it to the City from your own email.' },
    { title: 'Parks & places', description: 'The nearest park, splash pads and trails, and directions to libraries and community centres. Or ask by neighbourhood: “parks in Cornell”.' },
    { title: 'Events', description: 'What’s on at the City this week, with dates, times and places.' },
    { title: 'Your ward', description: 'Your ward, your councillor, the mayor and your regional councillors.' },
    { title: 'Permits & licences', description: 'Building permits, business and pet licences and overnight parking exemptions, then straight to the City page to apply.' },
    { title: 'Business services', description: 'Business licensing, zoning and operating requirements.' },
  ],
  appOnlyStart: 'Reminders, photos, My Markham and reports are in the app. Anyone can ask questions ',
  appOnlyLink: 'in a web browser',
  appOnlyEnd: '.',

  trustBar: ['No account needed', 'Answers link to official sources', 'Powered by public city data', 'Available 24/7'],

  // App section: each spotlight pairs a screenshot with the feature it shows; keep in step with lib/releases.ts
  appEyebrow: 'The Hey Markham app',
  appTitle: 'Your Markham, in your pocket',
  spotlights: {
    answer: {
      title: 'Answers you can check',
      description: 'Ask by voice or text and get a short answer, with every official markham.ca page it came from. Tap Listen to hear it read aloud.',
      alt: 'Hey Markham answering "When is yard waste picked up?", with five official markham.ca sources and a Listen button',
    },
    report: {
      title: 'Report a problem with a photo',
      description: 'Snap a pothole, graffiti or a missed pickup. Hey Markham suggests the type of problem and drafts the details; you check them and send the report to the City from your own email.',
      alt: 'Hey Markham Report a problem screen with Take a photo, a problem type, details and Use where I am',
    },
    events: {
      title: 'What’s on around the city',
      description: 'Upcoming City events from markham.ca, with dates, times and places.',
      alt: 'Hey Markham Events screen listing upcoming City events with dates, times and places',
    },
    inbox: {
      title: 'Service updates in your inbox',
      description: 'Closures, road work and City news, and you choose which notifications you get.',
      alt: 'Hey Markham Inbox with service updates such as a facility closure and road work, and City news',
    },
  },
  appExtras: [
    { title: 'Today, on your home screen', description: 'The few things worth knowing today: a weather warning, your next pickup, tax due, road work near home.' },
    { title: 'My Markham', description: 'Add your home address once, and “nearest park” or “who is my councillor” is answered for your home. It’s saved on your phone, not in your account.' },
    { title: 'Ask out loud, hear it back', description: 'Speak your question and hear the answer read aloud in a natural voice you choose.' },
    { title: 'Four languages', description: 'English, French, Mandarin or Cantonese, for menus, answers and reading aloud. City messages are translated too.' },
    { title: 'Directions to nearby places', description: 'Parks, libraries, community centres and recycling depots, in Apple Maps or Google Maps.' },
    { title: 'You choose what it remembers', description: 'Turn memory of earlier chats on or off, or use a temporary chat that isn’t saved to your chats or remembered.' },
    { title: 'Widgets & shortcuts', description: 'Your next pickup on an Android home-screen widget, and app icon shortcuts.' },
    { title: 'Use it as a guest', description: 'Ask without an account, or sign in with Apple, Google or email to keep your chats and settings.' },
  ],

  downloadTitle: 'Get the Hey Markham app',
  whatsNew: 'What’s new in version {version}',
  googlePlayLead: 'Get it on',
  appStoreLead: 'Download on',
  appStore: 'the App Store',
  comingSoon: 'Coming soon to',

  // How an answer is made, in residents' words
  trustEyebrow: 'Why you can trust it',
  trustTitle: 'It knows where to look, and says when it doesn’t know',
  answerSteps: [
    {
      title: 'Understands what you mean',
      description: 'Ask the same question in different words: Hey Markham understands the meaning behind your question rather than exact keyword matches. Your own words, by voice or text, in four languages, with follow-ups like “and on weekends?”',
    },
    {
      title: 'Knows where to look',
      description: 'Official information first: answers come from City of Markham pages and other official sources, with the pages they used. Common questions get answers people have checked; your ward, pickup day and nearby places come from your address; events, closures and road work come from the City’s own listings.',
    },
    {
      title: 'Checks before it answers',
      description: 'New knowledge is researched and reviewed before it’s added: AI assists with research and organization, and human review keeps answer quality up. At answer time, fees, times, phone numbers and links must appear in the pages it read, or they’re left out: a wrong fee is worse than none.',
    },
    {
      title: 'Says so when it can’t',
      description: 'If the answer isn’t there, Hey Markham says so and tells you who can help: the City’s Contact Centre at 905-477-5530, or the agency that handles it.',
    },
  ],
  exampleLabel: 'A real example',
  // A real worked example for the three steps; every fact is on the City's pet licence page
  workedExample: {
    question: 'Does my cat need a licence if it’s microchipped?',
    answer: 'Yes. Dogs and cats in Markham need a licence, even if they have a microchip. You can register online, and licences expire on December 31 each year.',
    action: 'Register your pet online',
  },
  trustPoints: [
    'Every page an answer used, one tap away',
    'Answers not from City pages are marked',
    'The conditions and exceptions that apply',
  ],
  step: 'Step {n}',

  // "Why not just search markham.ca?" runs one real question through three paths.
  // The menu path and the search results were checked on markham.ca on November 15, 2026; the
  // answer and its source come from lib/faq-data.ts, which cites the City's page for it
  hardEyebrow: 'The hard part',
  hardTitle: 'Why not just search markham.ca?',
  hardSubtitle:
    'The answers are on markham.ca. Reaching them is the hard part: long menus, separate systems, and a search box that matches words rather than what you mean.',
  realQuestionLabel: 'A real question',
  realQuestion: '“How tall can my backyard fence be?”',
  menusTitle: 'Click through the menus',
  menusNote: 'Fence rules sit under “About the City”, and the link is about 100 links down the By-Laws page, after a long list of by-law PDFs.',
  menusResult: '4 clicks, then a long scroll',
  searchTitle: 'Search the site',
  searchYouSearch: 'You search for',
  searchReturns: 'markham.ca returns',
  searchNoResults: 'No results found.',
  searchNote: 'Search one word instead and you get everything it can mean: “park” alone returns 1,976 results, from Parks to Parking.',
  searchResult: 'Nothing for the question you actually asked',
  askTitle: 'Ask Hey Markham',
  fenceAnswer:
    'Front-yard fences can be up to 1.2 m (4 ft) high, and fences along rear and interior side property lines up to 1.8 m (6 ft). On corner lots, the side facing the street is limited to 1.2 m. Pools deeper than 0.6 m need a 1.2 m fence and a pool enclosure permit before filling.',
  askResult: 'One question, answered with the page it came from',
  hardChecked: 'The menu path and the search results above were checked on markham.ca on November 15, 2026.',
  payoffTitle: 'Don’t search for it. Ask for it.',
  payoffText:
    'Hey Markham reads the page, gives you the answer, and links the page it came from. Four clicks and a long scroll become one question.',
  tryLive: 'Try it live',
  seeHowItChecks: 'See how it checks its answers',

  // How a new question becomes a verified answer, in the order the team does it
  improveEyebrow: 'Always improving',
  improveTitle: 'Answers that keep getting better',
  improvementSteps: [
    { title: 'Collect new questions', description: 'Every question we can’t answer well is collected, and the gaps in what we know are identified.' },
    { title: 'Organize and group', description: 'Similar questions are grouped together, so one round of research covers them all.' },
    { title: 'Research official sources', description: 'Relevant official municipal sources are found and read for the real requirements.' },
    { title: 'Prepare answers with AI', description: 'AI assists with research and organization, drafting the answer from those sources.' },
    { title: 'Review and verify', description: 'New information is reviewed and verified before it’s approved.' },
    { title: 'Add to the knowledge base', description: 'Approved answers join a growing, structured collection of municipal questions, verified answers and the different ways residents ask them.' },
  ],

  // Roadmap stages, from what works today to what's planned; Now must match what the app and site really do
  roadmapEyebrow: 'Roadmap',
  roadmapTitle: 'A city assistant for every resident',
  roadmapStages: [
    {
      label: 'Live now',
      theme: 'Find out, route & report',
      description: 'Answers from official City information, the right contact when it isn’t the City, and the everyday jobs done in the app.',
      items: [
        { title: 'Garbage & recycling', description: 'Your pickup day, reminders, what goes where from a photo' },
        { title: 'Report a problem', description: 'Potholes, graffiti, missed pickups, with a photo' },
        { title: 'Permits & licences', description: 'What you need, what it costs, where to apply' },
        { title: 'My Markham', description: 'Your ward, councillor, pickup day and closest places' },
        { title: 'Who handles it', description: 'The right agency when it isn’t the City' },
      ],
    },
    {
      label: 'Next',
      theme: 'Step by step, then book & apply',
      description: 'Every City service mapped to the department that runs it, the steps and what you need, then connected to City systems so you can act without leaving the conversation.',
      items: [
        { title: 'Service guides', description: 'Who runs it, the steps, what to bring' },
        { title: 'Library system', description: 'Check books, renew items' },
        { title: 'Recreation booking', description: 'Book pools, courts' },
        { title: 'Permit applications', description: 'Parking, building permits' },
      ],
    },
    {
      label: 'Later',
      theme: 'Pay',
      description: 'Bills and payments in the same place you ask your questions.',
      items: [
        { title: 'Property tax', description: 'View, pay, payment plans' },
        { title: 'Water bills', description: 'View and pay water bills' },
        { title: 'Fines & fees', description: 'Parking tickets' },
      ],
    },
  ],
  roadmapNote: 'Next and Later are plans, and may change.',
  infoLabel: 'More information',
  checkedFoot: 'Examples checked on markham.ca, November 15, 2026',

  // Closing pitch for residents, before the municipal contact form
  closingEyebrow: 'For every resident',
  closingTitle: 'Better access to City information. Less time searching.',
  closingTagline: 'Ask Hey Markham. Get to know your city.',
  closingAsk: 'Ask Hey Markham',
  closingContact: 'Get in touch',

  // Careers band: the open roles in short; the details are on /careers
  hiringEyebrow: 'We’re hiring',
  hiringTitle: 'Help build Hey Markham',
  hiringText: 'We’re a small team in Markham, hiring for six roles. Hybrid in Markham and the GTA.',
  hiringRoles: ['Business development, municipal partnerships', 'Data quality intern', 'Community and growth', 'AI/RAG engineer', 'Full-stack engineer, mobile and web', 'Privacy, security and accessibility (contract)'],
  hiringLink: 'See open roles',

  contactEyebrow: 'For the City of Markham and other municipalities',
  contactTitle: 'Bring Hey Markham to your residents',
  contactSubtitle: 'Start with a pilot. See the results. Then decide.',
  contactResidents: 'Residents: have feedback or a question about Hey Markham? Use the same form.',
  whyTitle: 'Why choose Hey Markham?',
  why: [
    { title: 'Quick implementation', description: 'Starts from the information already on your public website. No system replacement needed.' },
    { title: 'Fewer calls in the wrong place', description: 'Sends residents to the department or agency that handles their request, including the ones that aren’t the City.' },
    { title: 'Answers you can audit', description: 'Every answer traces back to the pages it came from, and staff review the answers to the most common questions.' },
    { title: 'Ease the load on staff', description: 'Answers routine questions around the clock, so staff can focus on the complex ones.' },
    { title: 'Privacy and accessibility first', description: 'Designed around Canadian privacy law and accessibility standards. We’ll walk your team through our approach during the pilot.' },
  ],
  getInTouchTitle: 'Get in touch',
};

type HomeCopy = typeof en;

// Chinese: see the translation notes in lib/i18n.ts. Menu names and search text on markham.ca stay
// in English, because that's what residents will see there.
const zh: HomeCopy = {
  pillarsEyebrow: '不是搜索框，而是助手。',
  pillarsTitle: '您说想办什么事，剩下的交给 Hey Markham。',
  pillars: [
    {
      verb: '查清楚',
      title: '答案，以及答案的出处',
      description: '答案来自万锦市官方信息，并附上用到的每一个网页。它也了解您所在的万锦市。',
      examples: [
        '根据您的地址查到收垃圾的日子',
        '您的选区、市议员和市长',
        '离您最近的图书馆、公园、社区中心或回收站',
      ],
    },
    {
      verb: '指对方向',
      title: '这件事到底归谁管',
      description: '万锦市的事务并非都由市政府负责。Hey Markham 会告诉您该找谁，附上对方的网页和一键拨打的电话。',
      examples: [
        '蓝色回收箱漏收？找 Miller Waste',
        '物业评估？找 MPAC',
        '区域道路和公交？找约克区和 YRT',
      ],
    },
    {
      verb: '帮您办成',
      title: '从提问到办妥',
      description: '不只是给您一个链接去读，而是把下一步准备好，等您去做。',
      examples: [
        '拍照报告路面坑洼',
        '收垃圾和缴地税的提醒',
        '路线导航，或直达申请页面',
      ],
    },
  ],


  featuresEyebrow: '功能介绍',
  featuresTitle: '您每周都要查看的事',
  scenarios: [
    {
      title: '收垃圾日',
      ask: '“下次什么时候收垃圾？”',
      shotAlt: 'Hey Markham 应用的“路边收集”卡片：今天收垃圾、绿色厨余桶等',
      does: [
        '下一次路边收集是主屏幕上的主卡片：收什么、什么时候收',
        '根据您的地址查到准确的收集日，并显示未来几个月的日历',
        '在前一晚或当天早上提醒您，节假日收集日变动时也会提前告知',
        'Android 主屏幕小组件上也能看到下一次收集',
      ],
    },
    {
      title: '下雪与铲雪',
      ask: '“铲雪车出动了吗？今晚可以在街边停车吗？”',
      shotAlt: '应用中的“我的冬季万锦”：铲雪状态、清雪期间禁止街边停车和夜间停车规定',
      does: [
        '铲雪状态和市政府的铲雪地图，以及最新的下雪公告和发布日期',
        '下雪前提醒您：市政府清雪期间不能在街边停车',
        '加拿大环境部的天气警报、人行道清雪和道路状况',
        '用您的语言，把停车和垃圾桶规定以及铲雪地图分享给邻居',
      ],
    },
    {
      title: '校车与 GO 列车',
      ask: '“我的校车晚点了吗？GO 列车有没有延误？”',
      does: [
        '开启 GO 列车通知后，接收 Stouffville 线的延误、取消和服务提醒',
        '校车延误和取消信息、您的校车站和电子邮件提醒，来自约克区学生交通服务处（Student Transportation Services of York Region）',
        '离家最近车站的下一班 YRT 公交车，以及最近的 GO 列车站',
      ],
    },
    {
      title: '市政新闻',
      ask: '“市政府这周有什么新消息？”',
      shotAlt: '应用收件箱中的一条市政新闻：万锦市书记官认证 2026 年市政选举结果',
      does: [
        '万锦市新闻和约克区有关万锦的新闻，每条都注明来源',
        '设施关闭、道路施工和服务动态都在您的收件箱里',
        '可以就某条消息提问，例如道路封闭时怎么绕行，或把消息里的日期加到日历',
        '您可以选择接收哪些通知',
      ],
    },
  ],
  moreLifeTitle: '以及万锦市生活的方方面面',
  moreLife: [
    { title: '地税', description: '市政府公布的缴税截止日期，并在到期前一周或一天提醒您。' },
    { title: '停车与交通', description: '停车规定、许可证、罚单和道路限制。' },
    { title: '报告问题', description: '拍下坑洼、涂鸦或漏收垃圾，Hey Markham 帮您起草报告，您用自己的电子邮件发送给市政府。' },
    { title: '公园与场所', description: '最近的公园、戏水池和步道，以及前往图书馆和社区中心的路线。也可以按社区提问：“Cornell 的公园”。' },
    { title: '活动', description: '本周市政府举办的活动，附日期、时间和地点。' },
    { title: '您的选区', description: '您的选区、市议员、市长和区域议员。' },
    { title: '许可证与执照', description: '建筑许可证、营业和宠物执照、夜间停车豁免，然后直达市政府的申请页面。' },
    { title: '商业服务', description: '营业执照、分区和经营要求。' },
  ],
  appOnlyStart: '提醒、拍照、“我的万锦”和报告功能在应用中提供。任何人都可以',
  appOnlyLink: '在网页浏览器中',
  appOnlyEnd: '提问。',

  trustBar: ['无需注册账户', '答案附官方来源链接', '基于市政府公开数据', '全天候服务'],

  appEyebrow: 'Hey Markham 应用',
  appTitle: '把万锦市装进口袋',
  spotlights: {
    answer: {
      title: '可以核对的答案',
      description: '用语音或文字提问，得到简短的答案，并附上它参考的每一个 markham.ca 官方网页。点击“朗读”即可收听。',
      alt: 'Hey Markham 回答“庭院垃圾什么时候收？”，附五个 markham.ca 官方来源和朗读按钮',
    },
    report: {
      title: '拍照报告问题',
      description: '拍下路面坑洼、涂鸦或漏收的垃圾。Hey Markham 会判断问题类型并起草详细说明；您确认后，用自己的电子邮件把报告发送给市政府。',
      alt: 'Hey Markham 的报告问题页面，包含拍照、问题类型、详细说明和使用我的位置',
    },
    events: {
      title: '城中活动一览',
      description: '来自 markham.ca 的市政府近期活动，附日期、时间和地点。',
      alt: 'Hey Markham 的活动页面，列出市政府近期活动的日期、时间和地点',
    },
    inbox: {
      title: '服务动态直达收件箱',
      description: '设施关闭、道路施工和市政新闻，接收哪些通知由您决定。',
      alt: 'Hey Markham 收件箱，显示设施关闭、道路施工等服务动态和市政新闻',
    },
  },
  appExtras: [
    { title: '今日要闻，就在首页', description: '今天值得知道的几件事：天气警报、下次收垃圾、地税到期、家附近的道路施工。' },
    { title: '我的万锦', description: '添加一次家庭住址，“最近的公园”或“我的市议员是谁”就会按您家的位置回答。地址保存在您的手机上，不在您的账户里。' },
    { title: '开口提问，听取回答', description: '说出您的问题，用您选择的自然语音朗读答案。' },
    { title: '四种语言', description: '菜单、答案和朗读均支持英语、法语、普通话或粤语。市政府的消息也会翻译。' },
    { title: '附近场所导航', description: '公园、图书馆、社区中心和回收站，可在 Apple 地图或 Google 地图中打开。' },
    { title: '记住什么由您决定', description: '可以开启或关闭对过往对话的记忆，也可以使用不保存、不被记住的临时对话。' },
    { title: '小组件与快捷方式', description: '在 Android 主屏幕小组件上查看下次收垃圾时间，还有应用图标快捷方式。' },
    { title: '以访客身份使用', description: '无需账户即可提问，也可以用 Apple、Google 或电子邮件登录，保存您的对话和设置。' },
  ],

  downloadTitle: '下载 Hey Markham 应用',
  whatsNew: '{version} 版更新内容',
  googlePlayLead: '立即下载',
  appStoreLead: '前往下载',
  appStore: 'App Store',
  comingSoon: '即将登陆',

  trustEyebrow: '为何可信',
  trustTitle: '知道去哪里找，不知道时会直说',
  answerSteps: [
    {
      title: '理解您的意思',
      description: '同一个问题换种说法也没关系：Hey Markham 理解的是问题背后的意思，而不是逐字匹配关键词。用您自己的话，语音或文字，四种语言都可以，还能接着追问，比如“那周末呢？”',
    },
    {
      title: '知道去哪里找',
      description: '官方信息优先：答案来自万锦市网页和其他官方来源，并附上用到的网页。常见问题的答案经过人工核对；您的选区、收垃圾日和附近场所根据您的地址查找；活动、设施关闭和道路施工来自市政府自己发布的信息。',
    },
    {
      title: '回答前先核实',
      description: '新知识在加入之前都会经过研究和审核：AI 协助研究和整理，人工审核保证答案质量。回答时，费用、时间、电话号码和链接必须出现在它读过的网页中，否则一律不写：错误的费用比没有更糟。',
    },
    {
      title: '答不了就直说',
      description: '如果找不到答案，Hey Markham 会直说，并告诉您谁能帮忙：万锦市客服中心 905-477-5530，或负责此事的机构。',
    },
  ],
  exampleLabel: '真实示例',
  workedExample: {
    question: '我的猫已经植入芯片了，还需要办执照吗？',
    answer: '需要。万锦市的狗和猫都必须办理执照，即使已植入芯片也一样。可以在线登记，执照每年 12 月 31 日到期。',
    action: '在线登记宠物',
  },
  trustPoints: [
    '答案用到的每个网页，一键即可打开',
    '并非来自市政府网页的答案会特别标注',
    '列出适用的条件和例外情况',
  ],
  step: '第 {n} 步',

  hardEyebrow: '难在哪里',
  hardTitle: '为什么不直接搜索 markham.ca？',
  hardSubtitle: '答案都在 markham.ca 上，难的是找到它们：冗长的菜单、各自独立的系统，还有只匹配字词、不理解意思的搜索框。',
  realQuestionLabel: '一个真实的问题',
  realQuestion: '“我家后院的围栏最高可以建多高？”',
  menusTitle: '逐层点击菜单',
  menusNote: '围栏规定放在“About the City”下面，而且链接位于 By-Laws 页面往下约 100 个链接处，排在一长串附例 PDF 之后。',
  menusResult: '点击 4 次，再往下滚动很久',
  searchTitle: '搜索网站',
  searchYouSearch: '您在搜索框输入',
  searchReturns: 'markham.ca 返回',
  searchNoResults: 'No results found.（未找到结果）',
  searchNote: '改搜一个词，就会得到它所有可能的意思：单搜“park”就返回 1,976 条结果，从公园（Parks）到停车（Parking）都有。',
  searchResult: '您真正想问的问题，一条结果也没有',
  askTitle: '问 Hey Markham',
  fenceAnswer:
    '前院围栏最高 1.2 米（4 英尺），后院及内侧边界的围栏最高 1.8 米（6 英尺）。转角地块临街一侧限高 1.2 米。深度超过 0.6 米的泳池需要 1.2 米高的围栏，并须在注水前取得泳池围栏许可证。',
  askResult: '一个问题，答案附上出处网页',
  hardChecked: '以上菜单路径和搜索结果于 2026 年 11 月 15 日在 markham.ca 上核实。',
  payoffTitle: '不用搜，直接问。',
  payoffText: 'Hey Markham 替您读网页、给出答案，并附上出处网页。四次点击加一长段滚动，变成一个问题。',
  tryLive: '在线体验',
  seeHowItChecks: '看看它如何核实答案',

  improveEyebrow: '持续改进',
  improveTitle: '越来越好的答案',
  improvementSteps: [
    { title: '收集新问题', description: '收集每一个我们还答不好的问题，找出知识上的空白。' },
    { title: '整理归类', description: '把相似的问题归为一组，一轮研究就能全部覆盖。' },
    { title: '研究官方来源', description: '找到相关的市政官方来源，读清楚实际要求。' },
    { title: '借助 AI 准备答案', description: 'AI 协助研究和整理，根据这些来源起草答案。' },
    { title: '审核与核实', description: '新信息在批准前都要经过审核和核实。' },
    { title: '加入知识库', description: '获批的答案会加入一个不断扩充、结构化的知识库，收录市政问题、经过核实的答案，以及居民提问的各种说法。' },
  ],

  roadmapEyebrow: '发展路线图',
  roadmapTitle: '人人都有的城市助手',
  roadmapStages: [
    {
      label: '现已上线',
      theme: '查询、转介与报告',
      description: '来自市政府官方信息的答案，不归市政府管时告诉您该找谁，以及在应用中办好日常事务。',
      items: [
        { title: '垃圾与回收', description: '您的收垃圾日、提醒，拍照识别物品该放哪里' },
        { title: '报告问题', description: '路面坑洼、涂鸦、漏收垃圾，附照片' },
        { title: '许可证与执照', description: '需要什么、费用多少、去哪里申请' },
        { title: '我的万锦', description: '您的选区、市议员、收垃圾日和最近的场所' },
        { title: '归谁负责', description: '不归市政府管时，指向正确的机构' },
      ],
    },
    {
      label: '下一步',
      theme: '分步指引，然后预订与申请',
      description: '把每项市政服务对应到负责的部门，列出步骤和所需材料，再接入市政府系统，让您不用离开对话就能办理。',
      items: [
        { title: '服务指南', description: '谁负责、有哪些步骤、要带什么' },
        { title: '图书馆系统', description: '查询图书、续借' },
        { title: '康乐设施预订', description: '预订泳池、球场' },
        { title: '许可证申请', description: '停车许可、建筑许可证' },
      ],
    },
    {
      label: '以后',
      theme: '缴费',
      description: '在提问的同一个地方查看账单、完成缴费。',
      items: [
        { title: '地税', description: '查看、缴纳、分期付款计划' },
        { title: '水费', description: '查看并缴纳水费账单' },
        { title: '罚款与费用', description: '停车罚单' },
      ],
    },
  ],
  roadmapNote: '“下一步”和“以后”是计划，可能会有调整。',
  infoLabel: '更多信息',
  checkedFoot: '示例于 2026 年 11 月 15 日在 markham.ca 上核实',

  closingEyebrow: '为每一位居民',
  closingTitle: '更方便获取市政信息，更少时间在搜索上。',
  closingTagline: '问问 Hey Markham，更了解您的城市。',
  closingAsk: '问 Hey Markham',
  closingContact: '联系我们',

  hiringEyebrow: '正在招聘',
  hiringTitle: '一起打造 Hey Markham',
  hiringText: '我们是万锦市的一支小团队，正在招聘六个职位。万锦市及大多伦多地区混合办公。',
  hiringRoles: ['业务拓展（市政合作）', '数据质量实习生', '社区与增长', 'AI／RAG 工程师', '全栈工程师（移动端与网页）', '隐私、安全与无障碍顾问（合同制）'],
  hiringLink: '查看招聘职位',

  contactEyebrow: '面向万锦市及其他市政机构',
  contactTitle: '为您的居民引入 Hey Markham',
  contactSubtitle: '从试点开始。看到成效，再做决定。',
  contactResidents: '居民朋友：对 Hey Markham 有意见或疑问？也请使用同一个表单。',
  whyTitle: '为什么选择 Hey Markham？',
  why: [
    { title: '快速部署', description: '直接利用您公共网站上已有的信息，无需更换任何系统。' },
    { title: '减少打错电话', description: '把居民引导到负责其事务的部门或机构，包括不属于市政府的机构。' },
    { title: '答案可以审计', description: '每个答案都能追溯到出处网页，最常见问题的答案由工作人员审核。' },
    { title: '减轻员工负担', description: '全天候回答常规问题，让员工专注处理复杂的事务。' },
    { title: '隐私与无障碍优先', description: '依照加拿大隐私法律和无障碍标准设计。试点期间，我们会向您的团队详细介绍我们的做法。' },
  ],
  getInTouchTitle: '联系方式',
};

// French (Canada): see the translation notes in lib/i18n.ts. Feature names match the app's own French
// labels (HeyMarkham-mobile src/i18n): Mon Markham, Signaler un problème, Utiliser ma position, Écouter.
// Menu names and search text on markham.ca stay in English, because that's what residents see there.
const fr: HomeCopy = {
  pillarsEyebrow: 'Pas un moteur de recherche. Un assistant.',
  pillarsTitle: 'Dites ce que vous voulez faire. Hey Markham s’occupe du reste.',
  pillars: [
    {
      verb: 'Il trouve',
      title: 'La réponse, et d’où elle vient',
      description: 'Les réponses proviennent de l’information officielle de la Ville de Markham, avec chaque page utilisée. Il connaît aussi votre coin de Markham.',
      examples: [
        'Votre jour de collecte, d’après votre adresse',
        'Votre quartier, votre conseiller municipal et le maire',
        'La bibliothèque, le parc, le centre communautaire ou le dépôt le plus proche',
      ],
    },
    {
      verb: 'Il vous oriente',
      title: 'Qui s’en occupe vraiment',
      description: 'Tout ne relève pas de la Ville à Markham. Hey Markham vous dit qui s’en charge, avec sa page et un numéro à composer d’un simple toucher.',
      examples: [
        'Bac bleu oublié? Miller Waste',
        'Évaluation foncière? La SEFM (MPAC)',
        'Routes et autobus régionaux? La Région de York et YRT',
      ],
    },
    {
      verb: 'Il vous aide à passer à l’action',
      title: 'De la question à la solution',
      description: 'Pas seulement un lien à lire. La prochaine étape, prête à franchir.',
      examples: [
        'Signaler un nid-de-poule avec une photo',
        'Des rappels pour la collecte et l’impôt foncier',
        'L’itinéraire, ou directement la page pour faire une demande',
      ],
    },
  ],


  featuresEyebrow: 'Ce qu’il fait',
  featuresTitle: 'Ce que vous vérifiez chaque semaine',
  scenarios: [
    {
      title: 'Jour de collecte',
      ask: '« Quand a lieu ma prochaine collecte? »',
      shotAlt: 'La carte Collecte en bordure de rue de l’application Hey Markham : aujourd’hui, ordures, bac vert et trois autres',
      does: [
        'Votre prochaine collecte en vedette sur l’écran d’accueil : ce qui sort, et quand',
        'Votre jour de collecte exact d’après votre adresse, avec un calendrier des prochains mois',
        'Un rappel la veille au soir ou le matin même, et un avertissement quand un jour férié déplace votre collecte',
        'Votre prochaine collecte dans un widget Android sur l’écran d’accueil',
      ],
    },
    {
      title: 'Neige et chasse-neige',
      ask: '« Les chasse-neige sont-ils passés? Puis-je me garer dans la rue ce soir? »',
      shotAlt: 'Mon Markham hivernal dans l’application : état du déneigement, stationnement interdit pendant le déneigement et stationnement de nuit',
      does: [
        'L’état du déneigement et la carte des chasse-neige de la Ville, avec sa dernière annonce et sa date',
        'Un avertissement quand la neige arrive : pas de stationnement dans la rue pendant que la Ville déneige',
        'Les alertes météo d’Environnement Canada, le déneigement des trottoirs et l’état des routes',
        'Partagez les règles de stationnement et de collecte et la carte des chasse-neige avec vos voisins, dans votre langue',
      ],
    },
    {
      title: 'Autobus scolaires et trains GO',
      ask: '« Mon autobus scolaire est-il en retard? Des retards sur le train GO? »',
      does: [
        'Retards, annulations et avis de service de la ligne Stouffville, si vous activez les notifications du train GO',
        'Retards et annulations des autobus scolaires, votre arrêt et les alertes par courriel, de Student Transportation Services of York Region',
        'Le prochain autobus YRT à l’arrêt le plus proche de chez vous, et le train GO le plus proche',
      ],
    },
    {
      title: 'Nouvelles de la Ville',
      ask: '« Quoi de neuf à la Ville cette semaine? »',
      shotAlt: 'Une nouvelle de la Ville dans la boîte de réception de l’application : la greffière de Markham certifie les résultats des élections municipales de 2026',
      does: [
        'Les nouvelles de la Ville et celles de la Région de York sur Markham, chacune avec sa source',
        'Fermetures, travaux routiers et avis de service dans votre boîte de réception',
        'Posez une question sur un message, comme un détour autour d’une fermeture de route, ou ajoutez sa date à votre calendrier',
        'Vous choisissez les notifications que vous recevez',
      ],
    },
  ],
  moreLifeTitle: 'Et le reste de la vie à Markham',
  moreLife: [
    { title: 'Impôt foncier', description: 'Les échéances publiées par la Ville, avec un rappel une semaine ou un jour avant.' },
    { title: 'Stationnement et circulation', description: 'Règles de stationnement, permis, contraventions et restrictions routières.' },
    { title: 'Signaler un problème', description: 'Photographiez un nid-de-poule, un graffiti ou une collecte oubliée : Hey Markham rédige le signalement, et vous l’envoyez à la Ville depuis votre propre courriel.' },
    { title: 'Parcs et lieux', description: 'Le parc le plus proche, les jeux d’eau et les sentiers, et l’itinéraire vers les bibliothèques et centres communautaires. Ou demandez par quartier : « parcs à Cornell ».' },
    { title: 'Événements', description: 'Ce qui se passe à la Ville cette semaine, avec les dates, heures et lieux.' },
    { title: 'Votre quartier', description: 'Votre quartier, votre conseiller municipal, le maire et vos conseillers régionaux.' },
    { title: 'Permis et licences', description: 'Permis de construire, licences d’entreprise et d’animaux, exemptions de stationnement de nuit, puis directement la page de la Ville pour faire la demande.' },
    { title: 'Services aux entreprises', description: 'Permis d’entreprise, zonage et exigences d’exploitation.' },
  ],
  appOnlyStart: 'Les rappels, les photos, Mon Markham et les signalements sont dans l’application. Tout le monde peut poser des questions ',
  appOnlyLink: 'dans un navigateur Web',
  appOnlyEnd: '.',

  trustBar: ['Aucun compte requis', 'Réponses liées aux sources officielles', 'Fondé sur les données publiques de la Ville', 'Offert 24 heures sur 24, 7 jours sur 7'],

  appEyebrow: 'L’application Hey Markham',
  appTitle: 'Votre Markham, dans votre poche',
  spotlights: {
    answer: {
      title: 'Des réponses vérifiables',
      description: 'Posez votre question à voix haute ou par écrit et obtenez une réponse courte, avec chaque page officielle de markham.ca utilisée. Touchez Écouter pour l’entendre lue à voix haute.',
      alt: 'Hey Markham répondant à « When is yard waste picked up? », avec cinq sources officielles de markham.ca et un bouton Écouter',
    },
    report: {
      title: 'Signaler un problème avec une photo',
      description: 'Photographiez un nid-de-poule, un graffiti ou une collecte oubliée. Hey Markham propose le type de problème et rédige les détails; vous les vérifiez et envoyez le signalement à la Ville depuis votre propre courriel.',
      alt: 'Écran Signaler un problème de Hey Markham, avec Prendre une photo, un type de problème, des détails et Utiliser ma position',
    },
    events: {
      title: 'Ce qui se passe en ville',
      description: 'Les prochains événements de la Ville, tirés de markham.ca, avec les dates, heures et lieux.',
      alt: 'Écran Événements de Hey Markham listant les prochains événements de la Ville avec dates, heures et lieux',
    },
    inbox: {
      title: 'Les avis de service dans votre boîte de réception',
      description: 'Fermetures, travaux routiers et nouvelles de la Ville, et vous choisissez les notifications que vous recevez.',
      alt: 'Boîte de réception de Hey Markham avec des avis de service, comme une fermeture d’installation et des travaux routiers, et des nouvelles de la Ville',
    },
  },
  appExtras: [
    { title: 'Aujourd’hui, sur votre écran d’accueil', description: 'Les quelques choses à savoir aujourd’hui : un avertissement météo, votre prochaine collecte, l’impôt à payer, des travaux près de chez vous.' },
    { title: 'Mon Markham', description: 'Ajoutez votre adresse une fois, et « le parc le plus proche » ou « qui est mon conseiller » obtient une réponse pour chez vous. Elle est enregistrée sur votre téléphone, pas dans votre compte.' },
    { title: 'Demandez à voix haute, écoutez la réponse', description: 'Dites votre question et écoutez la réponse lue dans une voix naturelle de votre choix.' },
    { title: 'Quatre langues', description: 'Anglais, français, mandarin ou cantonais, pour les menus, les réponses et la lecture à voix haute. Les messages de la Ville sont traduits aussi.' },
    { title: 'Itinéraires vers les lieux proches', description: 'Parcs, bibliothèques, centres communautaires et dépôts de recyclage, dans Apple Plans ou Google Maps.' },
    { title: 'Vous choisissez ce qu’il retient', description: 'Activez ou désactivez la mémoire des conversations précédentes, ou utilisez une conversation temporaire, qui n’est ni enregistrée ni retenue.' },
    { title: 'Widgets et raccourcis', description: 'Votre prochaine collecte dans un widget d’écran d’accueil Android, et des raccourcis sur l’icône de l’application.' },
    { title: 'Utilisez-la en tant qu’invité', description: 'Posez vos questions sans compte, ou connectez-vous avec Apple, Google ou un courriel pour garder vos conversations et vos paramètres.' },
  ],

  downloadTitle: 'Téléchargez l’application Hey Markham',
  whatsNew: 'Nouveautés de la version {version} (en anglais)',
  googlePlayLead: 'Disponible sur',
  appStoreLead: 'Télécharger dans',
  appStore: 'l’App Store',
  comingSoon: 'Bientôt sur',

  trustEyebrow: 'Pourquoi vous pouvez vous y fier',
  trustTitle: 'Il sait où chercher, et dit quand il ne sait pas',
  answerSteps: [
    {
      title: 'Il comprend ce que vous voulez dire',
      description: 'Posez la même question autrement : Hey Markham comprend le sens de votre question plutôt que de chercher des mots-clés exacts. Dans vos propres mots, à voix haute ou par écrit, en quatre langues, avec des questions de suivi comme « et la fin de semaine? »',
    },
    {
      title: 'Il sait où chercher',
      description: 'L’information officielle d’abord : les réponses proviennent des pages de la Ville de Markham et d’autres sources officielles, avec les pages utilisées. Les questions courantes ont des réponses vérifiées par des personnes; votre quartier, votre jour de collecte et les lieux proches viennent de votre adresse; les événements, fermetures et travaux viennent des propres listes de la Ville.',
    },
    {
      title: 'Il vérifie avant de répondre',
      description: 'Les nouvelles connaissances sont recherchées et révisées avant d’être ajoutées : l’IA aide à la recherche et à l’organisation, et une révision humaine maintient la qualité des réponses. Au moment de répondre, les frais, heures, numéros de téléphone et liens doivent figurer dans les pages consultées, sinon ils sont omis : un mauvais tarif est pire que pas de tarif du tout.',
    },
    {
      title: 'Il le dit quand il ne peut pas',
      description: 'Si la réponse n’y est pas, Hey Markham le dit et vous indique qui peut vous aider : le Centre de contact de la Ville au 905-477-5530, ou l’organisme qui s’en occupe.',
    },
  ],
  exampleLabel: 'Un exemple réel',
  workedExample: {
    question: 'Mon chat a-t-il besoin d’une licence s’il a une micropuce?',
    answer: 'Oui. À Markham, les chiens et les chats doivent avoir une licence, même s’ils ont une micropuce. Vous pouvez faire l’inscription en ligne, et les licences expirent le 31 décembre de chaque année.',
    action: 'Inscrire votre animal en ligne',
  },
  trustPoints: [
    'Chaque page utilisée pour une réponse, à un toucher',
    'Les réponses qui ne viennent pas des pages de la Ville sont signalées',
    'Les conditions et exceptions qui s’appliquent',
  ],
  step: 'Étape {n}',

  hardEyebrow: 'Le plus difficile',
  hardTitle: 'Pourquoi ne pas simplement chercher sur markham.ca?',
  hardSubtitle:
    'Les réponses sont sur markham.ca. Les atteindre, c’est là que ça se complique : de longs menus, des systèmes distincts, et une barre de recherche qui repère des mots plutôt que ce que vous voulez dire.',
  realQuestionLabel: 'Une vraie question',
  realQuestion: '« Quelle hauteur peut avoir la clôture de ma cour arrière? »',
  menusTitle: 'Cliquer dans les menus',
  menusNote: 'Les règles sur les clôtures se trouvent sous « About the City », et le lien est à une centaine de liens plus bas sur la page By-Laws, après une longue liste de règlements en PDF.',
  menusResult: '4 clics, puis un long défilement',
  searchTitle: 'Chercher sur le site',
  searchYouSearch: 'Vous cherchez',
  searchReturns: 'markham.ca répond',
  searchNoResults: 'No results found. (Aucun résultat)',
  searchNote: 'Cherchez un seul mot et vous obtenez tout ce qu’il peut vouloir dire : « park » seul donne 1 976 résultats, des parcs (Parks) au stationnement (Parking).',
  searchResult: 'Rien pour la question que vous avez vraiment posée',
  askTitle: 'Demander à Hey Markham',
  fenceAnswer:
    'Les clôtures de cour avant peuvent mesurer jusqu’à 1,2 m (4 pi), et celles le long des limites arrière et latérales intérieures, jusqu’à 1,8 m (6 pi). Sur un terrain d’angle, le côté donnant sur la rue est limité à 1,2 m. Une piscine de plus de 0,6 m de profondeur exige une clôture de 1,2 m et un permis d’enceinte de piscine avant le remplissage.',
  askResult: 'Une question, une réponse avec la page d’où elle vient',
  hardChecked: 'Le parcours des menus et les résultats de recherche ci-dessus ont été vérifiés sur markham.ca le 15 novembre 2026.',
  payoffTitle: 'Ne cherchez pas. Demandez.',
  payoffText:
    'Hey Markham lit la page, vous donne la réponse et met en lien la page d’où elle vient. Quatre clics et un long défilement deviennent une seule question.',
  tryLive: 'Essayer en ligne',
  seeHowItChecks: 'Voir comment il vérifie ses réponses',

  improveEyebrow: 'Toujours en amélioration',
  improveTitle: 'Des réponses qui s’améliorent sans cesse',
  improvementSteps: [
    { title: 'Recueillir les nouvelles questions', description: 'Chaque question à laquelle nous répondons mal est recueillie, et les lacunes dans nos connaissances sont repérées.' },
    { title: 'Organiser et regrouper', description: 'Les questions semblables sont regroupées, pour qu’une seule recherche les couvre toutes.' },
    { title: 'Consulter les sources officielles', description: 'Les sources municipales officielles pertinentes sont trouvées et lues pour connaître les vraies exigences.' },
    { title: 'Préparer les réponses avec l’IA', description: 'L’IA aide à la recherche et à l’organisation, et rédige la réponse à partir de ces sources.' },
    { title: 'Réviser et vérifier', description: 'La nouvelle information est révisée et vérifiée avant d’être approuvée.' },
    { title: 'Ajouter à la base de connaissances', description: 'Les réponses approuvées rejoignent une collection structurée et grandissante de questions municipales, de réponses vérifiées et des différentes façons dont les résidents les formulent.' },
  ],

  roadmapEyebrow: 'Feuille de route',
  roadmapTitle: 'Un assistant municipal pour chaque résident',
  roadmapStages: [
    {
      label: 'Offert maintenant',
      theme: 'S’informer, s’orienter et signaler',
      description: 'Des réponses tirées de l’information officielle de la Ville, la bonne personne-ressource quand ce n’est pas la Ville, et les tâches de tous les jours faites dans l’application.',
      items: [
        { title: 'Ordures et recyclage', description: 'Votre jour de collecte, des rappels, où va un article d’après une photo' },
        { title: 'Signaler un problème', description: 'Nids-de-poule, graffitis, collectes oubliées, avec une photo' },
        { title: 'Permis et licences', description: 'Ce qu’il vous faut, ce que ça coûte, où faire la demande' },
        { title: 'Mon Markham', description: 'Votre quartier, votre conseiller, votre jour de collecte et les lieux les plus proches' },
        { title: 'Qui s’en occupe', description: 'Le bon organisme quand ce n’est pas la Ville' },
      ],
    },
    {
      label: 'Ensuite',
      theme: 'Étape par étape, puis réserver et faire une demande',
      description: 'Chaque service de la Ville associé au service municipal qui le gère, avec les étapes et ce qu’il vous faut, puis relié aux systèmes de la Ville pour agir sans quitter la conversation.',
      items: [
        { title: 'Guides des services', description: 'Qui s’en occupe, les étapes, quoi apporter' },
        { title: 'Bibliothèque', description: 'Chercher des livres, renouveler des prêts' },
        { title: 'Réservations de loisirs', description: 'Réserver piscines et terrains' },
        { title: 'Demandes de permis', description: 'Stationnement, permis de construire' },
      ],
    },
    {
      label: 'Plus tard',
      theme: 'Payer',
      description: 'Les factures et les paiements au même endroit que vos questions.',
      items: [
        { title: 'Impôt foncier', description: 'Consulter, payer, plans de paiement' },
        { title: 'Factures d’eau', description: 'Consulter et payer les factures d’eau' },
        { title: 'Amendes et frais', description: 'Contraventions de stationnement' },
      ],
    },
  ],
  roadmapNote: 'Les étapes Ensuite et Plus tard sont des projets et peuvent changer.',
  infoLabel: 'Plus d’information',
  checkedFoot: 'Exemples vérifiés sur markham.ca le 15 novembre 2026',

  closingEyebrow: 'Pour chaque résident',
  closingTitle: 'Un meilleur accès à l’information municipale. Moins de temps à chercher.',
  closingTagline: 'Demandez à Hey Markham. Apprenez à connaître votre ville.',
  closingAsk: 'Demander à Hey Markham',
  closingContact: 'Nous joindre',

  hiringEyebrow: 'Nous recrutons',
  hiringTitle: 'Aidez-nous à bâtir Hey Markham',
  hiringText: 'Nous sommes une petite équipe à Markham et recrutons pour six postes. Mode hybride à Markham et dans la RGT.',
  hiringRoles: ['Développement des affaires, partenariats municipaux', 'Stage en qualité des données', 'Communauté et croissance', 'Ingénierie IA/RAG', 'Développement full stack, mobile et Web', 'Confidentialité, sécurité et accessibilité (contrat)'],
  hiringLink: 'Voir les postes ouverts',

  contactEyebrow: 'Pour la Ville de Markham et les autres municipalités',
  contactTitle: 'Offrez Hey Markham à vos résidents',
  contactSubtitle: 'Commencez par un projet pilote. Constatez les résultats. Puis décidez.',
  contactResidents: 'Résidents : vous avez un commentaire ou une question sur Hey Markham? Utilisez le même formulaire.',
  whyTitle: 'Pourquoi choisir Hey Markham?',
  why: [
    { title: 'Mise en place rapide', description: 'Part de l’information déjà publiée sur votre site Web. Aucun système à remplacer.' },
    { title: 'Moins d’appels au mauvais endroit', description: 'Dirige les résidents vers le service ou l’organisme qui traite leur demande, y compris ceux qui ne relèvent pas de la Ville.' },
    { title: 'Des réponses vérifiables', description: 'Chaque réponse renvoie aux pages d’où elle vient, et le personnel révise les réponses aux questions les plus courantes.' },
    { title: 'Moins de pression sur le personnel', description: 'Répond aux questions courantes jour et nuit, pour que le personnel puisse se concentrer sur les cas complexes.' },
    { title: 'Confidentialité et accessibilité d’abord', description: 'Conçu en fonction des lois canadiennes sur la protection de la vie privée et des normes d’accessibilité. Nous présenterons notre approche à votre équipe pendant le projet pilote.' },
  ],
  getInTouchTitle: 'Nous joindre',
};

const copy: Record<Locale, HomeCopy> = { en, zh, fr };

// Icons line up by position with the lists in `copy`
const pillarIcons = [<Search key="s" className="w-5 h-5" />, <Signpost key="p" className="w-5 h-5" />, <ClipboardCheck key="c" className="w-5 h-5" />];
const scenarioKeys = ['pickup', 'winter', 'transit', 'news'];
// The app, cropped to the part each feature shows (no GO train screenshot yet); alts are in `scenarios`
const scenarioShots: (string | null)[] = ['/screenshots/app-pickup.png', '/screenshots/app-winter.png', null, '/screenshots/app-news.png'];
const scenarioShotSize = [[1008, 220], [1040, 800], null, [1040, 528]] as const;
const appExtraIcons = [Sun, MapPin, Mic, Languages, Navigation, Lock, LayoutGrid, Users];
const trustPointIcons = [Link2, AlertCircle, ListChecks];
const whyIcons = [Zap, Signpost, Link2, Users, ShieldCheck];
const roadmapStyles = [
  { key: 'now', Icon: CheckCircle2, itemIcons: [Leaf, Camera, FileText, MapPin, Signpost] },
  { key: 'next', Icon: Clock, itemIcons: [ListChecks, BookOpen, Waves, Car] },
  { key: 'later', Icon: CreditCard, itemIcons: [Home, Droplets, CreditCard] },
];

// Per-stage colours: the node and badge report the stage (live green, next amber, planned slate);
// everything else stays Counter Slate, with the live stage as the featured card
const roadmapTones: Record<string, { node: string; badge: string; card: string; icon: string }> = {
  now: {
    node: 'bg-green-600 text-white ring-green-100 dark:ring-green-900/60',
    badge: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    card: 'border-2 border-primary-600 dark:border-primary-500 shadow-lg',
    icon: 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-300',
  },
  next: {
    node: 'bg-amber-600 text-white ring-amber-100 dark:ring-amber-900/60',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
    card: 'border border-slate-200 dark:border-slate-700',
    icon: 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-300',
  },
  later: {
    node: 'bg-white text-slate-500 ring-slate-200 border-2 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600 dark:ring-slate-800',
    badge: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
    card: 'border border-dashed border-slate-200 dark:border-slate-700',
    icon: 'bg-slate-100 text-slate-600 dark:bg-slate-700/60 dark:text-slate-300',
  },
};

// Examples in the app section were checked on markham.ca on November 15, 2026; recheck before changing them
const FENCE_URL = 'https://www.markham.ca/about-city-markham/city-hall/bylaw/fences-swimming-pools';
const PET_LICENCE_URL = 'https://www.markham.ca/permits-licences-taxes/animal-services/pet-licence';
// The real menu labels and search text on markham.ca, which is in English
const CLICK_PATH = ['Home', 'About the City of Markham', 'City Hall', 'By-Laws', 'Fences & Swimming Pools'];
const SEARCHED_FOR = '“How tall can my backyard fence be?”';

// Server-rendered; only ContactForm and RevealOnScroll hydrate in the browser
export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const home = localeHome(locale);
  const answerSource = (source: string) => (
    <AnswerSource source={source} locale={locale} linkClassName="hover:text-primary-600 dark:hover:text-primary-300" />
  );

  const spotlights = {
    answer: { ...t.spotlights.answer, icon: <CheckCircle2 className="w-5 h-5" />, src: '/screenshots/app-answer.png' },
    report: { ...t.spotlights.report, icon: <Camera className="w-5 h-5" />, src: '/screenshots/app-report.png' },
    events: { ...t.spotlights.events, icon: <CalendarDays className="w-5 h-5" />, src: '/screenshots/app-events.png' },
    inbox: { ...t.spotlights.inbox, icon: <Bell className="w-5 h-5" />, src: '/screenshots/app-inbox.png' },
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-white dark:bg-slate-950">
      <RevealOnScroll />
      <div className="flex-grow">
        <HeroTryLive locale={locale} />

        {/* The four things residents check every week, first after the hero: the title holds the left
            column while the features and the rest of city life read down the right, as ruled rows */}
        <section id="features" className="py-16 md:py-24 px-6 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 scroll-mt-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-10">
            <div className="lg:col-span-4">
              <div data-reveal className="lg:sticky lg:top-28">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-3">
                  {t.featuresEyebrow}
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white text-balance">
                  {t.featuresTitle}
                </h2>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="border-t border-slate-900 dark:border-slate-200">
                {t.scenarios.map((scenario, i) => (
                  <li
                    data-reveal
                    key={scenarioKeys[i]}
                    className="grid md:grid-cols-5 gap-x-10 gap-y-5 py-8 md:py-10 border-b border-slate-200 dark:border-slate-800"
                  >
                    <div className="md:col-span-2">
                      <p className="text-sm font-semibold tabular-nums text-primary-600 dark:text-primary-400 mb-2" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-900 dark:text-white text-balance">
                        {scenario.title}
                      </h3>
                      <p className="mt-3 text-lg leading-snug text-primary-700 dark:text-primary-300 text-pretty">
                        {scenario.ask}
                      </p>
                      {scenarioShots[i] && scenario.shotAlt && (
                        <Image
                          src={scenarioShots[i]!}
                          alt={scenario.shotAlt}
                          width={scenarioShotSize[i]![0]}
                          height={scenarioShotSize[i]![1]}
                          sizes="(min-width: 768px) 320px, 90vw"
                          className="mt-6 w-full max-w-xs rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg"
                        />
                      )}
                    </div>
                    <ul className="md:col-span-3 space-y-3 md:pt-7">
                      {scenario.does.map(item => (
                        <li key={item} className="flex gap-3 text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-prose">
                          <CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              {/* The rest of city life: a two-column index, title and one line each */}
              <h3 data-reveal className="mt-14 mb-2 text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {t.moreLifeTitle}
              </h3>
              <dl data-reveal className="grid sm:grid-cols-2 gap-x-10">
                {t.moreLife.map(item => (
                  <div key={item.title} className="py-4 border-t border-slate-200 dark:border-slate-800">
                    <dt className="font-semibold text-slate-900 dark:text-white">{item.title}</dt>
                    <dd className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
                {t.appOnlyStart}
                <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:no-underline text-slate-800 dark:text-slate-200">{t.appOnlyLink}<NewTabHint /></a>
                {t.appOnlyEnd}
              </p>
            </div>
          </div>
        </section>

        {/* Positioning: the three jobs side by side in one ruled panel (rows aligned by subgrid), the verbs
            set large so they carry the section, rather than three identical icon cards */}
        <section className="py-16 md:py-24 px-6 bg-primary-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div data-reveal className="max-w-4xl mb-10 md:mb-14">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300 mb-4">
                {t.pillarsEyebrow}
              </p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight text-slate-900 dark:text-white text-balance">
                {t.pillarsTitle}
              </h2>
            </div>

            <ol
              data-reveal
              className="grid lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800"
            >
              {t.pillars.map((pillar, i) => (
                <li key={pillar.verb} className="flex flex-col lg:grid lg:[grid-template-rows:subgrid] lg:row-span-5 p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6 text-primary-600 dark:text-primary-300">
                    <span className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-900/50 flex items-center justify-center flex-shrink-0">
                      {pillarIcons[i]}
                    </span>
                    <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
                    <span className="text-sm font-semibold tabular-nums" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-2xl xl:text-[1.75rem] font-serif font-bold leading-snug text-slate-900 dark:text-white text-balance">
                    {pillar.verb}
                  </h3>
                  <p className="mt-2 text-lg font-semibold text-primary-700 dark:text-primary-300 text-pretty">{pillar.title}</p>
                  <p className="mt-3 mb-6 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose text-pretty">{pillar.description}</p>
                  <ul className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                    {pillar.examples.map(example => (
                      <li key={example} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>


        {/* Trust bar: four facts on one ruled line, no repeated icon */}
        <section className="py-5 bg-primary-50 dark:bg-primary-950 border-y border-primary-100 dark:border-primary-700">
          <ul className="max-w-7xl mx-auto px-6 grid grid-cols-2 gap-y-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-y-2 sm:divide-x sm:divide-primary-200 dark:sm:divide-primary-700 text-center text-sm font-medium text-primary-800 dark:text-primary-100">
            {t.trustBar.map(item => (
              <li key={item} className="px-3 sm:px-6">{item}</li>
            ))}
          </ul>
        </section>

        {/* In the App: a bento grid, each screenshot in the tile for its feature */}
        <section id="app" className="py-16 md:py-20 px-6 bg-gradient-to-b from-white to-primary-50 dark:from-slate-950 dark:to-slate-900 scroll-mt-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-3">
                {t.appEyebrow}
              </p>
              <h2 data-reveal className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white text-balance">
                {t.appTitle}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Answers: the tall tile */}
              <SpotlightTile
                feature={spotlights.answer}
                infoLabel={t.infoLabel}
                tone="bg-primary-600 border-primary-700 dark:bg-primary-800 dark:border-primary-700"
                chip="bg-white/15 text-white"
                filled
                className="sm:col-span-2 lg:row-span-2"
                peek="min-h-[22rem] lg:min-h-0 flex-1"
                phone="w-56 sm:w-64"
              />
              {/* Report: wide tile, phone beside the text on larger screens */}
              <SpotlightTile
                feature={spotlights.report}
                infoLabel={t.infoLabel}
                tone="bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                chip="bg-white text-primary-700 dark:bg-slate-800 dark:text-primary-200"
                className="sm:col-span-2 sm:flex-row"
                body="sm:w-1/2 sm:pr-0"
                peek="h-64 sm:h-auto sm:w-1/2"
                phone="w-44 sm:top-8"
              />
              <SpotlightTile
                feature={spotlights.events}
                infoLabel={t.infoLabel}
                tone="bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                chip="bg-white text-primary-700 dark:bg-slate-800 dark:text-primary-200"
                peek="h-52"
                phone="w-44"
              />
              <SpotlightTile
                feature={spotlights.inbox}
                infoLabel={t.infoLabel}
                tone="bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                chip="bg-white text-primary-700 dark:bg-slate-800 dark:text-primary-200"
                peek="h-52"
                phone="w-44"
              />

            </div>

            {/* The rest of the app: a ruled list, each explanation behind its ⓘ */}
            <ul data-reveal className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-slate-200 dark:border-slate-700">
              {t.appExtras.map((extra, i) => {
                const Icon = appExtraIcons[i];
                return (
                  <li key={extra.title} className="flex items-center gap-3 py-4 border-b border-slate-200 dark:border-slate-700">
                    <Icon className="w-5 h-5 flex-shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                    <span className="font-medium text-slate-900 dark:text-white">{extra.title}</span>
                    <span className="ml-auto">
                      <InfoTip label={t.infoLabel} text={extra.description} />
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Download band: white on the section's light tint, dark in dark mode */}
            <div data-reveal className="mt-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-8 md:px-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white">{t.downloadTitle}</h3>
                {/* The release notes are English-only, so every language links to the same page */}
                <Link href="/app/releases" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-300 hover:underline">
                  {t.whatsNew.replace('{version}', latestRelease.version)}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="flex flex-wrap justify-center gap-3 flex-shrink-0">
                <StoreButton href={GOOGLE_PLAY_URL} store="Google Play" lead={t.googlePlayLead} soon={t.comingSoon} />
                <StoreButton href={APP_STORE_URL} store={t.appStore} lead={t.appStoreLead} soon={t.comingSoon} />
              </div>
            </div>
          </div>
        </section>

        {/* How it answers: the numbered steps on a rail, beside the worked example, which stays in view
            on wide screens while the steps scroll past. The example's markers point back to the steps it shows */}
        <section id="trust" className="relative py-16 md:py-24 px-6 bg-white dark:bg-slate-950 scroll-mt-16">
          {/* Old links to /#solution land here too */}
          <span id="solution" className="absolute top-0 scroll-mt-16" aria-hidden="true" />
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-x-12 xl:gap-x-16 gap-y-12">
            <div className="lg:col-span-5">
              <div data-reveal className="mb-10 md:mb-12">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-4">
                  {t.trustEyebrow}
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight text-slate-900 dark:text-white text-balance">
                  {t.trustTitle}
                </h2>
              </div>

              {/* The steps, numbered and joined by a line */}
              <ol data-reveal className="space-y-7">
                {t.answerSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-5">
                    {i < t.answerSteps.length - 1 && (
                      <span className="absolute left-5 top-10 -bottom-7 w-px -translate-x-1/2 bg-primary-200 dark:bg-primary-800" aria-hidden="true" />
                    )}
                    <StepNumber n={i + 1} label={t.step} size="lg" />
                    <h3 className="flex items-center gap-1 pt-2 text-lg font-semibold text-slate-900 dark:text-white text-balance">
                      {step.title}
                      <InfoTip label={t.infoLabel} text={step.description} />
                    </h3>
                  </li>
                ))}
              </ol>
            </div>

            {/* Ask, answer with its source, then the next step, on a real question */}
            <div className="lg:col-span-7">
              <figure
                data-reveal
                className="lg:sticky lg:top-24 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden"
              >
                <figcaption className="px-5 sm:px-8 py-4 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.exampleLabel}
                </figcaption>

                <div className="px-5 sm:px-8 py-6 sm:py-8 space-y-5">
                  <div className="flex justify-end items-start gap-3">
                    <StepNumber n={1} label={t.step} />
                    <p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary-700 text-white px-4 sm:px-5 py-3 sm:py-4 text-base sm:text-lg leading-snug text-pretty">
                      {t.workedExample.question}
                    </p>
                  </div>

                  <div className="sm:mr-10 rounded-2xl rounded-tl-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <div className="px-4 sm:px-5 pt-3 sm:pt-4 pb-4 sm:pb-5">
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Hey Markham</p>
                      <p className="text-base sm:text-lg text-slate-900 dark:text-slate-100 leading-relaxed text-pretty">{t.workedExample.answer}</p>
                    </div>
                    <div className="flex items-center gap-3 px-4 sm:px-5 py-3 border-t border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400">
                      <StepNumber n={2} label={t.step} />
                      <p>{answerSource(PET_LICENCE_URL)}</p>
                    </div>
                  </div>

                  <a
                    href={PET_LICENCE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-11 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-sm sm:text-base font-semibold px-5 py-2.5 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
                  >
                    {t.workedExample.action}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    <NewTabHint />
                  </a>
                </div>

                <ul className="px-5 sm:px-8 py-5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 grid sm:grid-cols-3 gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
                  {t.trustPoints.map((point, i) => {
                    const Icon = trustPointIcons[i];
                    return (
                      <li key={point} className="flex gap-2 text-pretty">
                        <Icon className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                        {point}
                      </li>
                    );
                  })}
                </ul>
              </figure>
            </div>
          </div>
        </section>

        {/* Why not just search markham.ca? One real question, then the three ways residents try to answer it */}
        <section className="py-16 px-6 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-3">
                {t.hardEyebrow}
              </p>
              <h2 data-reveal className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-4 text-balance">
                {t.hardTitle}
              </h2>
              <p data-reveal className="text-lg text-slate-600 dark:text-slate-400 text-pretty" style={{ transitionDelay: '0.1s' }}>
                {t.hardSubtitle}
              </p>
            </div>

            {/* The one question every path below starts from */}
            <div data-reveal className="max-w-3xl mx-auto mb-8 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-6 py-6 md:px-8 text-center shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {t.realQuestionLabel}
              </p>
              <p className="text-xl md:text-2xl font-medium text-slate-900 dark:text-white text-balance">
                {t.realQuestion}
              </p>
            </div>

            {/* Three ways to answer it, in the order most residents try them */}
            <ol className="grid lg:grid-cols-3 gap-6">
              {/* Path 1: the menus on markham.ca */}
              <li data-reveal className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-semibold flex items-center justify-center flex-shrink-0">
                    1
                  </span>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{t.menusTitle}</h3>
                </div>

                <ul className="space-y-1.5 text-sm mb-4" lang="en-CA">
                  {CLICK_PATH.map((step, i) => (
                    <li key={step} className="flex gap-2">
                      <span className="w-4 flex-shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true">{i > 0 ? '→' : ''}</span>
                      <span className={i === CLICK_PATH.length - 1 ? 'font-medium text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}>
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.menusNote}
                </p>

                <p className="mt-auto pt-4 text-xs font-semibold text-red-600 dark:text-red-400">
                  {t.menusResult}
                </p>
              </li>

              {/* Path 2: the site's search box */}
              <li data-reveal className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6" style={{ transitionDelay: '0.1s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-semibold flex items-center justify-center flex-shrink-0">
                    2
                  </span>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{t.searchTitle}</h3>
                </div>

                <div className="space-y-3 mb-4 text-sm">
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 px-3 py-2.5">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{t.searchYouSearch}</p>
                    <p className="text-slate-900 dark:text-white" lang="en-CA">{SEARCHED_FOR}</p>
                  </div>
                  <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/40 px-3 py-2.5">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{t.searchReturns}</p>
                    <p className="text-red-700 dark:text-red-300 font-medium">{t.searchNoResults}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.searchNote}
                </p>

                <p className="mt-auto pt-4 text-xs font-semibold text-red-600 dark:text-red-400">
                  {t.searchResult}
                </p>
              </li>

              {/* Path 3: the answer, with the page it came from */}
              <li data-reveal className="flex flex-col rounded-2xl border-2 border-primary-600 dark:border-primary-500 bg-white dark:bg-slate-800 p-6 shadow-xl" style={{ transitionDelay: '0.2s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full bg-primary-600 text-white text-sm font-semibold flex items-center justify-center flex-shrink-0">
                    3
                  </span>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{t.askTitle}</h3>
                </div>

                <div className="rounded-lg bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  {t.fenceAnswer}
                </div>

                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  {answerSource(FENCE_URL)}
                </p>

                <p className="mt-auto pt-4 text-xs font-semibold text-green-700 dark:text-green-400">
                  {t.askResult}
                </p>
              </li>
            </ol>

            {/* The payoff: the section's own question, answered */}
            <div data-reveal className="mt-10 rounded-2xl bg-primary-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-6 py-8 md:px-10 text-center">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2 text-balance">
                {t.payoffTitle}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                {t.payoffText}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={LIVE_URL}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-sm transition-all shadow-sm hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
                >
                  {t.tryLive}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  <NewTabHint />
                </a>
                <Link
                  href={`${home}#trust`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg font-medium text-sm transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
                >
                  {t.seeHowItChecks}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* How the answer collection grows: a numbered sequence on a rule, not six cards */}
        <section className="py-16 md:py-24 px-6 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto">
            <div data-reveal className="max-w-2xl mb-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-3">
                {t.improveEyebrow}
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white text-balance">
                {t.improveTitle}
              </h2>
            </div>

            <ol data-reveal className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-x-8 gap-y-8">
              {t.improvementSteps.map((step, i) => (
                <li key={step.title} className="pt-4 border-t-2 border-slate-900 dark:border-slate-200">
                  <p className="text-3xl font-bold tabular-nums leading-none text-primary-600 dark:text-primary-400 mb-3" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-semibold text-slate-900 dark:text-white text-balance">
                    {step.title}{' '}
                    <InfoTip label={t.infoLabel} text={step.description} />
                  </h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Roadmap: a journey from Now to Later; a rail across the top on desktop, down the left on phones */}
        <section className="py-16 md:py-20 px-6 bg-slate-100 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
              <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-3">
                {t.roadmapEyebrow}
              </p>
              <div data-reveal className="flex items-center justify-center gap-1">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white text-balance">
                  {t.roadmapTitle}
                </h2>
                <InfoTip label={t.infoLabel} text={t.roadmapNote} />
              </div>
            </div>

            <div className="relative">
              {/* Desktop rail through the stage nodes: live, then in progress, then planned */}
              <div className="hidden lg:block absolute top-6 left-[16.66%] right-[16.66%] h-1 rounded-full bg-slate-300 dark:bg-slate-700" aria-hidden="true" />

              <ol className="relative grid lg:grid-cols-3 lg:items-start gap-8 lg:gap-6">
                {t.roadmapStages.map((stage, i) => {
                  const { key, Icon, itemIcons } = roadmapStyles[i];
                  const tone = roadmapTones[key];
                  const last = i === t.roadmapStages.length - 1;
                  return (
                    <li data-reveal key={key} className="relative pl-16 lg:pl-0" style={{ transitionDelay: `${i * 0.12}s` }}>
                      {/* Phone rail down to the next stage */}
                      {!last && <div className="lg:hidden absolute left-6 top-12 -bottom-8 w-1 -translate-x-1/2 rounded-full bg-slate-300 dark:bg-slate-700" aria-hidden="true" />}

                      <div className="absolute left-0 top-0 lg:static lg:flex lg:justify-center lg:mb-6">
                        <span className={`relative z-10 w-12 h-12 rounded-full ring-8 flex items-center justify-center ${tone.node}`}>
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>

                      <div className={`rounded-2xl bg-white dark:bg-slate-800 p-6 ${tone.card}`}>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <h3 className="text-xl font-semibold text-slate-900 dark:text-white text-balance">
                            {stage.theme}{' '}
                            <InfoTip label={t.infoLabel} text={stage.description} />
                          </h3>
                          <span className={`text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full flex-shrink-0 ${tone.badge}`}>
                            {stage.label}
                          </span>
                        </div>
                        <ul className="space-y-3">
                          {stage.items.map((item, j) => {
                            const ItemIcon = itemIcons[j];
                            return (
                              <li key={item.title} className="flex gap-3">
                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${tone.icon}`}>
                                  <ItemIcon className="w-4 h-4" />
                                </span>
                                <div>
                                  <p className="text-sm font-medium text-slate-900 dark:text-white">{item.title}</p>
                                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.description}</p>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* Closing pitch for residents: one large left-set headline, with the actions beside it */}
        <section className="py-16 md:py-24 px-6 bg-primary-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <div data-reveal className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-8 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300 mb-4">
                {t.closingEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-tight text-slate-900 dark:text-white text-balance">
                {t.closingTitle}
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-lg font-medium text-primary-700 dark:text-primary-300 text-pretty">
                {t.closingTagline}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={LIVE_URL}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-sm transition-all shadow-sm hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
                >
                  {t.closingAsk}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  <NewTabHint />
                </a>
                <Link
                  href={`${home}#contact`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg font-medium text-sm transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
                >
                  {t.closingContact}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Careers: the open roles as a plain ruled list, linking to /careers */}
        <section className="py-14 md:py-16 px-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div data-reveal className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-2">{t.hiringEyebrow}</p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-3 text-balance">{t.hiringTitle}</h2>
              <p className="text-slate-600 dark:text-slate-400 text-pretty">{t.hiringText}</p>
            </div>
            <div className="lg:col-span-8">
              <ul className="grid sm:grid-cols-2 gap-x-10 border-t border-slate-200 dark:border-slate-700">
                {t.hiringRoles.map(role => (
                  <li key={role} className="py-3 border-b border-slate-200 dark:border-slate-700 text-base font-medium text-slate-800 dark:text-slate-200">
                    {role}
                  </li>
                ))}
              </ul>
              <Link
                href={localisePath('/careers', locale)}
                className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
              >
                {t.hiringLink}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="surface-blue py-16 md:py-20 px-6 bg-primary-50 dark:bg-primary-900">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-200 mb-3">
                {t.contactEyebrow}
              </p>
              <h2 data-reveal className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-4 text-balance">
                {t.contactTitle}
              </h2>
              <p data-reveal className="flex items-center justify-center gap-1 text-slate-700 dark:text-primary-100" style={{ transitionDelay: '0.1s' }}>
                {t.contactSubtitle}
                <InfoTip label={t.infoLabel} text={t.contactResidents} />
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div data-reveal className="space-y-8">
                <div className="text-left">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{t.whyTitle}</h3>
                  <ul className="space-y-3">
                    {t.why.map((reason, i) => {
                      const Icon = whyIcons[i];
                      return (
                        <li key={reason.title} className="flex items-center gap-4">
                          <span className="w-10 h-10 bg-white dark:bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-primary-700 dark:text-primary-200" aria-hidden="true" />
                          </span>
                          <span className="text-slate-900 dark:text-white font-medium">{reason.title}</span>
                          <InfoTip label={t.infoLabel} text={reason.description} />
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{t.getInTouchTitle}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-primary-700 dark:text-primary-200">
                      <Mail className="w-5 h-5" />
                      <a href="mailto:contact@aydenait.com" className="hover:text-slate-900 dark:hover:text-white transition-colors">contact@aydenait.com</a>
                    </div>
                    <div className="flex items-center gap-3 text-primary-700 dark:text-primary-200">
                      <Phone className="w-5 h-5" />
                      <a href="tel:+12898599523" className="hover:text-slate-900 dark:hover:text-white transition-colors">289-859-9523</a>
                    </div>
                  </div>
                </div>
              </div>

              <ContactForm locale={locale} />
            </div>
          </div>
        </section>

        {/* The page's one line about when its examples were checked (CLAUDE.md: once, at the foot) */}
        <div className="px-6 py-4 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <p className="max-w-7xl mx-auto text-sm text-slate-600 dark:text-slate-400">
            {t.checkedFoot}{' '}
            <InfoTip label={t.infoLabel} text={t.hardChecked} />
          </p>
        </div>
      </div>
    </div>
  );
}

interface SpotlightFeature {
  icon: React.ReactNode
  title: string
  description: string
  src: string
  alt: string
}

// An app feature with its screenshot rising from the bottom edge of the tile; the explanation is
// behind an ⓘ beside the title. `filled` is the one Counter Slate tile, with white text
function SpotlightTile({ feature, infoLabel, tone, chip, filled = false, className = '', body = '', peek, phone }: {
  feature: SpotlightFeature
  infoLabel: string
  tone: string
  chip: string
  filled?: boolean
  className?: string
  body?: string
  peek: string
  phone: string
}) {
  return (
    <div data-reveal className={`group flex flex-col overflow-hidden rounded-2xl border ${tone} ${className}`}>
      <div className={`p-6 md:p-8 ${body}`}>
        <span className={`inline-flex w-10 h-10 rounded-xl items-center justify-center shadow-sm mb-4 ${chip}`}>
          {feature.icon}
        </span>
        <h3 className={`flex items-center gap-1 text-xl md:text-2xl font-serif font-bold text-balance ${
          filled ? 'text-white [&_button]:text-primary-100 [&_button:hover]:text-white' : 'text-slate-900 dark:text-white'
        }`}>
          {feature.title}
          <InfoTip label={infoLabel} text={feature.description} />
        </h3>
      </div>
      <div className={`relative ${peek}`}>
        <div className={`absolute left-1/2 top-0 -translate-x-1/2 ${phone} transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0`}>
          <div className="bg-slate-900 rounded-t-[2rem] p-2 pb-0 border-4 border-b-0 border-slate-700 shadow-2xl">
            <Image
              src={feature.src}
              alt={feature.alt}
              width={1080}
              height={2424}
              sizes="256px"
              className="w-full h-auto rounded-t-[1.5rem]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// A step's number: large on the rail of answer steps, small where the worked example points back to
// that step. The visible digit is hidden from screen readers, which hear "Step {n}" in the page's language
function StepNumber({ n, label, size = 'sm' }: { n: number; label: string; size?: 'sm' | 'lg' }) {
  return (
    <span
      className={`relative z-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold tabular-nums bg-primary-600 text-white ${
        size === 'lg' ? 'w-10 h-10 text-base ring-8 ring-white dark:ring-slate-950' : 'w-7 h-7 text-xs'
      }`}
    >
      <span aria-hidden="true">{n}</span>
      <span className="sr-only">{label.replace('{n}', String(n))}</span>
    </span>
  )
}
