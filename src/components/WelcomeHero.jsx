import { useState, useEffect } from 'react'
import { getGreeting, getFormattedDate, getRandomQuote } from '../utils/quotes.js'
import styles from './WelcomeHero.module.css'

export default function WelcomeHero({ userName }) {
  const [greeting]  = useState(() => getGreeting())
  const [date]      = useState(() => getFormattedDate())
  const [quote]     = useState(() => getRandomQuote())
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60)
    return () => clearTimeout(t)
  }, [])

  // Use first name only if available
  const firstName = userName ? userName.split(' ')[0] : null
  const greetText = firstName
    ? `${greeting.text}, ${firstName}!`
    : greeting.text

  return (
    <section className={`${styles.hero} ${visible ? styles.heroVisible : ''}`} aria-label="Welcome">
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.orb3} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Left: greeting block */}
        <div className={styles.greetingBlock}>
          <div className={styles.emojiWrap}>
            <span className={styles.greetEmoji}>{greeting.emoji}</span>
          </div>
          <div>
            <p className={styles.greetLabel}>{greetText}</p>
            <h2 className={styles.dateStr}>{date}</h2>
          </div>
        </div>

        <div className={styles.heroDivider} aria-hidden="true" />

        {/* Right: quote */}
        <div className={styles.quoteBlock}>
          <div className={styles.quoteIconWrap} aria-hidden="true">
            <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
              <path d="M0 22V13.2C0 9.73333 0.933333 6.8 2.8 4.4C4.66667 2 7.2 0.533333 10.4 0L11.6 2.4C9.6 2.93333 8.06667 3.93333 7 5.4C5.93333 6.8 5.4 8.4 5.4 10.2H10.8V22H0ZM17.2 22V13.2C17.2 9.73333 18.1333 6.8 20 4.4C21.8667 2 24.4 0.533333 27.6 0L28.8 2.4C26.8 2.93333 25.2667 3.93333 24.2 5.4C23.1333 6.8 22.6 8.4 22.6 10.2H28V22H17.2Z" fill="currentColor"/>
            </svg>
          </div>
          <blockquote className={styles.quoteText}>{quote.text}</blockquote>
          <cite className={styles.quoteAuthor}>— {quote.author}</cite>
        </div>
      </div>
    </section>
  )
}
