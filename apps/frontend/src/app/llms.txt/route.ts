import { answerPath, fetchPublicAnswers, plainAnswer, shorten } from '@/lib/answers'
import { llmsText } from '@/lib/llms'

// /llms.txt (llmstxt.org): what the site is and where its verified answers are, in Markdown, for AI
// assistants. Re-read hourly with the answers.
export const revalidate = 3600

const SITE = 'https://heymarkham.aydenait.com'

export async function GET() {
  const answers = await fetchPublicAnswers()
  const list = (lang: 'en' | 'zh') =>
    answers.flatMap((a) => {
      const text = a.locales[lang]
      return text
        ? [{ title: text.question, url: `${SITE}${answerPath(a, lang)}`, note: shorten(plainAnswer(text.answer), 160) }]
        : []
    })
  return new Response(llmsText(SITE, list('en'), list('zh')), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
