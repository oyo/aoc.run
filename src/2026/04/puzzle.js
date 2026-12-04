export const valid = (T) => /^([roygbv?]+\n?)+$/.test(T)

const prep = (T) => T.trim().split('\n')

const uniq = (b) =>
  b
    .split('')
    .filter((c) => c !== '?')
    .reduce((a, c) => (a.add(c), a), new Set())

const cacheRE = 10
const groups = Array.from({ length: cacheRE }).map((_, l) => new RegExp(`(.{1,${l + 2}})`, 'g'))
const getRE = (l) => (l <= cacheRE + 1 ? groups[l - 2] : new RegExp(`(.{1,${l}})`, 'g'))

const match = (b) => {
  let minstr = 0
  const u = uniq(b)
  let l = u.size
  if (l < 2) return 1
  for (; l < b.length + 1 && minstr === 0; l++) {
    const t = b.match(getRE(l))
    let merge = true
    for (let ci = 0; ci < t[0].length && merge; ci++) {
      for (let c = t[0][ci], ti = 1; ti < t.length && merge; ti++) {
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
    .reduce((a, c) => a + c)

export const part2 = (T) => match(prep(T).join(''))
