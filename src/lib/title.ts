// American title case (AP): articles, conjunctions and prepositions of three letters or fewer stay
// lowercase unless they open or close the title, or open a sentence.
const SMALL = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'of', 'in', 'on', 'at', 'to', 'by', 'as'])

export function title(text: string) {
  const words = text.split(' ')
  return words
    .map((w, i) => {
      const opens = i === 0 || /[.?!]$/.test(words[i - 1])
      const closes = i === words.length - 1 || /[.?!]$/.test(w)
      if (!opens && !closes && SMALL.has(w.toLowerCase())) return w.toLowerCase()
      return w.replace(/(^|[-\u2011])([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase())
    })
    .join(' ')
}
