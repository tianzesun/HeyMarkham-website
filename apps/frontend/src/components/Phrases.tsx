import { Fragment } from 'react'

// Chinese has no spaces, so a browser may break a heading inside a word (停车、铲 / 雪与清雪).
// For Chinese, split after full-width punctuation and keep each phrase on one line where it fits;
// a phrase wider than the line still wraps inside itself. Other languages pass through unchanged.
const AFTER_PUNCTUATION = /(?<=[，、：；。？！）》”])/u

export function Phrases({ text, lang }: { text: string; lang: string }) {
  if (!lang.startsWith('zh')) return <>{text}</>
  const parts = text.split(AFTER_PUNCTUATION).filter(Boolean)
  if (parts.length < 2) return <>{text}</>
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          <span className="inline-block">{part}</span>
          {/* An explicit break opportunity between phrases */}
          <wbr />
        </Fragment>
      ))}
    </>
  )
}
