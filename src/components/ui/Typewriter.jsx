import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useMedia.js'

/**
 * Types each phrase, pauses, deletes, moves to the next.
 * Under reduced motion it shows all phrases joined, without animation.
 * The full list is always available to screen readers.
 */
export default function Typewriter({ words, typeMs = 70, deleteMs = 35, holdMs = 1500 }) {
  const reduce = usePrefersReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), holdMs)
    else if (deleting && text === '') { setDeleting(false); setI((v) => v + 1) }
    else t = setTimeout(() => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)), deleting ? deleteMs : typeMs)
    return () => clearTimeout(t)
  }, [text, deleting, i, words, reduce, typeMs, deleteMs, holdMs])

  return (
    <span>
      <span className="sr-only">{words.join(' | ')}</span>
      <span aria-hidden="true">
        {reduce ? words.join(' | ') : text}
        {!reduce && <span className="caret" />}
      </span>
    </span>
  )
}
