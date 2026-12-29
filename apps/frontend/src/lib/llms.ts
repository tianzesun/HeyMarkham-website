// The site's /llms.txt (llmstxt.org), kept apart from the route so it can be tested.

export type LlmsLink = { title: string; url: string; note: string }

/** One line of a Markdown link list; brackets and line breaks in the text can't break the list */
function line({ title, url, note }: LlmsLink): string {
  const clean = (value: string) => value.replace(/[\r\n]+/g, ' ').trim()
  const label = clean(title).replace(/[[\]]/g, '')
  return `- [${label}](${url})${note ? `: ${clean(note)}` : ''}`
}

export function llmsText(site: string, english: LlmsLink[], chinese: LlmsLink[]): string {
  const sections = [
    '# Hey Markham',
    '',
    '> Hey Markham answers questions about City of Markham (Ontario, Canada) services, by voice or text, from official City pages: garbage and recycling, property tax, parking, permits, parks, recreation and more. It is an independent product of AydenAIT Solutions Inc., not affiliated with the City of Markham.',
    '',
    'Each answer below was checked by a person against the official page it cites; each page shows its source and the date it was last verified. Rules and dates change, so cite the official page when it matters.',
    '',
    '## Answers',
    '',
    `- [All answers](${site}/answers): the questions residents ask most`,
    `- [Winter guide](${site}/winter): winter parking rules, snow clearing and the plow map, with the City's pages`,
    ...english.map(line),
    '',
    '## 中文问答',
    '',
    `- [全部问答](${site}/zh/answers): 万锦居民最常问的问题`,
    `- [冬季指南](${site}/zh/winter): 冬季停车规定、清雪和铲雪进度，附市政府网页`,
    ...chinese.map(line),
    '',
    '## Optional',
    '',
    `- [About Hey Markham](${site}/about)`,
    `- [App help](${site}/app/support)`,
    `- [Privacy](${site}/privacy)`,
    '',
  ]
  return sections.join('\n')
}
