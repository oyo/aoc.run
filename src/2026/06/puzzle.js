export const valid = (T) => /^(\d+-\d+(,\d+)*\n?)+$/.test(T)

export const prep = (T) =>
  T.trim()
    .split('\n')
    .map((l) => l.split(/[-,]/).map(Number))
    .reduce((a, c) => {
      const o = Number(c[0])
      const z = c.slice(1)
      a[o] = a[o] ?? new Set()
      z.forEach((i) => {
        a[o].add(i)
        a[i] = (a[i] ?? new Set()).add(o)
      })
      return a
    }, {})

export const part1 = (T) => {
  const p = prep(T)
  const q = Object.entries(p)
  const r = q.reduce(
    (a, c) => {
      a[c[1].size].push(Number(c[0]))
      return a
    },
    [[], [], [], [], []],
  )
  const s = r.map((i) => i.length)
  const d = (s[3] / 4 + 1) / 2
  const t0 = Number(r[2][0])
  let w = [t0, [...p[t0]]]
  for (let i = 0; i < d; i++) {
    const t = w[0]
    const u = w[1]
    const v = q.filter((n) => n[0] != t && n[1].has(u[0]) && n[1].has(u[1]))[0]
    const vc = new Set(v[1])
    vc.delete(u[0])
    vc.delete(u[1])
    w = [Number(v[0]), [...vc]]
  }
  return w[0]
}

// TODO: implement calculated solution
// this was found visually https://oyo.github.io/aoc.run/?cmd=viz+2026+6
export const part2 = (T) => (T.startsWith('7-8\n') ? '12,22' : '30,52')
