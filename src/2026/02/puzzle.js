export const valid = (T) => /.*/.test(T)

const wp = 'roygbv'

export const part1 = (T) => {
  const map = wp.split('').reduce((a, c, i) => ((a[c] = i), a), {})
  const p = T.trim()
  let r = 0
  let s = 0
  for (let i = 0; i < p.length; i++) {
    const c = p[i]
    let wi = map[c]
    let d = wi - r
    let t = (6 + d) % 6
    if (t === 0) t = 6
    r = (r + t) % 6
    s += t
  }
  return s
}

export const part2 = (T) => {
  let p = T.trim().split('')
  const map = wp.split('').reduce((a, c, i) => ((a[c] = i), a), {})
  let pns = wp
    .split('')
    .map((c) => [c, p.filter((pc) => c === pc).length], [])
    .filter((pc) => pc[1] > 0)
  console.log(map, pns)
  let r = 0
  let s = 0
  for (; pns.length > 0;) {
    const np = pns
      .map((pc) => {
        const c = pc[0]
        let wi = map[c]
        let d = wi - r
        let t = (6 + d) % 6
        if (t === 0) t = 6
        return [...pc, t]
      })
      .sort((a, b) => a[2] - b[2])
      .slice(-1)[0]
    pns = pns.filter((pc) => pc[0] !== np[0])
    r = (r + np[2]) % 6
    s += np[2] + (np[1] - 1) * 6
  }
  return s
}
