export const valid = (T) => /^([roygbv?]+\n?)+$/.test(T)

const groups = Array.from({ length: 9 }).map((_, l) => new RegExp('(.{1,' + (l + 2) + '})', 'g'))

const prep = (T) => T.trim().split('\n')

const uniq = (b) =>
  b
    .split('')
    .filter((c) => c !== '?')
    .reduce((a, c) => (a.add(c), a), new Set())

export const match = (b) => {
  const u = uniq(b)
  if (u.size < 2) return 1
  let l = u.size
  let minstr = 0
  for (; l < b.length + 1 && minstr === 0; l++) {
    const re = l <= 10 ? groups[l - 2] : new RegExp('(.{1,' + l + '})', 'g')
    const t = b.match(re)
    let merge = true
    for (let ci = 0; ci < t[0].length && merge; ci++) {
      let c = t[0][ci]
      for (let ti = 1; ti < t.length && merge; ti++) {
        const tc = t[ti][ci] ?? '?'
        if (c === '?') c = tc
        else if (tc !== '?' && tc !== c) merge = false
      }
    }
    if (merge) minstr = l
  }
  return minstr
}

export const part1 = (T) =>
  prep(T)
    .map(match)
    .reduce((a, c) => a + c, 0)

export const part2 = (T) => match(prep(T).join(''))
