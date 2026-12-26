import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import './TypeText.css'

// types the text one letter at a time once "start" becomes true
export default function TypeText({ text, start, speed = 30, keepCursor = false, onDone }) {
  const reduceMotion = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const count = reduceMotion ? text.length : typed
  const finished = count >= text.length

  useEffect(() => {
    if (!start || finished) return
    const timer = setTimeout(() => setTyped((n) => n + 1), speed)
    return () => clearTimeout(timer)
  }, [start, finished, typed, speed])

  useEffect(() => {
    if (start && finished) onDone?.()
  }, [start, finished, onDone])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {start && (!finished || keepCursor) && <span className={finished ? 'type-cursor blink' : 'type-cursor'} />}
        {/* the rest is invisible but holds its space, so nothing jumps */}
        <span className="type-hidden">{text.slice(count)}</span>
      </span>
    </>
  )
}