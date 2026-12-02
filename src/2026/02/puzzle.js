export const valid = (T) => /^[roygbv]+\s*$/.test(T)

const wp = 'roygbv'.split('').reduce((a, c, i) => ((a[c] = i), a), {})

const state = { r: 0, dist: 0 }

const move1 = (a, c) => {
  const t = (6 + wp[c] - a.r) % 6 || 6
  a.r = (a.r + t) % 6
  a.dist += t
  return a
}

export const part1 = (T) => T.trim().split('').reduce(move1, state).dist

export const part2 = (T) => {
  const p = T.trim().split('')
  let pns = Object.keys(wp)
    .map((c) => [c, p.filter((pc) => c === pc).length], [])
    .filter((pc) => pc[1] > 0)
  let r = 0
  let dist = 0
  for (; pns.length > 0;) {
    const np = pns
      .map((pc) => [...pc, (6 + wp[pc[0]] - r) % 6 || 6])
      .sort((a, b) => a[2] - b[2])
      .slice(-1)[0]
    pns = pns.filter((pc) => pc[0] !== np[0])
    r = (r + np[2]) % 6
    dist += np[2] + (np[1] - 1) * 6
  }
  return dist
}
