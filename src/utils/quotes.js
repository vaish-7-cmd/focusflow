export const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The more that you read, the more things you will know.", author: "Dr. Seuss" },
  { text: "Small steps every day lead to massive results over time.", author: "Anonymous" },
  { text: "Concentration is the root of all the higher abilities in man.", author: "Bruce Lee" },
  { text: "Learning is not attained by chance — it must be sought with ardor.", author: "Abigail Adams" },
  { text: "Your future is created by what you do today, not tomorrow.", author: "Robert Kiyosaki" },
  { text: "Deep work is the superpower of the 21st century.", author: "Cal Newport" },
  { text: "Education is the passport to the future.", author: "Malcolm X" },
  { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { text: "Don't watch the clock — do what it does. Keep going.", author: "Sam Levenson" },
  { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "Curiosity is the engine of achievement.", author: "Ken Robinson" },
  { text: "Either you run the day or the day runs you.", author: "Jim Rohn" },
  { text: "Do the hard jobs first. The easy jobs will take care of themselves.", author: "Dale Carnegie" },
]

export function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)]
}

export function getGreeting() {
  const hour = new Date().getHours()
  if (hour >= 5  && hour < 12) return { text: 'Good Morning',  emoji: '🌅' }
  if (hour >= 12 && hour < 17) return { text: 'Good Afternoon', emoji: '☀️' }
  if (hour >= 17 && hour < 21) return { text: 'Good Evening',  emoji: '🌇' }
  return { text: 'Burning Midnight Oil', emoji: '🌙' }
}

export function getFormattedDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}
