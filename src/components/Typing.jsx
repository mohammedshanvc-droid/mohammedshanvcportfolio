import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

export default function Typing({ words }) {
  const [step, setStep] = useState(0)
  const [word, setWord] = useState(0)
  const reduce = useReducedMotion()
  const text = words[word]

  useEffect(() => {
    if (reduce) return
    const done = step === text.length * 2 + 15
    const timer = setTimeout(() => {
      if (done) { setStep(0); setWord((word + 1) % words.length) }
      else setStep(step + 1)
    }, 90)
    return () => clearTimeout(timer)
  }, [step, word, text, words, reduce])

  const length = Math.max(0, Math.min(step, text.length, text.length * 2 + 15 - step))
  return <span>{reduce ? text : text.slice(0, length)}|</span>
}