export const valid = (T) => /(\[([*/]?\d|\d->\d|oct|bksp)\]\s)+/.test(T)

const prep = (T) =>
  T.trim()
    .split(/[\]? [?]+/)
    .slice(1, -1)

const buttonMap = (p) =>
  p.reduce((a, c) => {
    if (a[c]) return a
    if (c.match(/^\d$/)) a[c] = (n) => n * 10 + Number(c)
    else if (c.match(/^\*/)) a[c] = (n) => n * Number(c.substring(1))
    else if (c.match(/^\//)) a[c] = (n) => Math.floor(n / Number(c.substring(1)))
    else if (c.match(/^\d->\d$/)) a[c] = (n) => Number(String(n).replaceAll(c[0], c[3]))
    else if (c.match(/^oct$/)) a[c] = (n) => Number(n.toString(8))
    else if (c.match(/^bksp$/)) a[c] = (n) => Math.floor(n / 10)
    return a
  }, {})

function* takeNfromM(m, n) {
  const um = [...new Set(m)]

  function* take(c = []) {
    if (c.length === n) {
      yield [...c]
      return
    }

    for (let i = 0; i < um.length; i++) {
      c.push(um[i])
      yield* take(c)
      c.pop()
    }
  }

  yield* take()
}

const press = (m, s) => s.reduce((n, b) => m[b](n), 0)

export const part1 = (T) => {
  const p = prep(T)
  const m = buttonMap(p)
  return [
    ...Array.from({ length: 3 })
      .map((_, i) => [...takeNfromM(p, i + 1)])
      .flat(1)
      .filter((b) => b[0].match(/^([1-9]$|0-)/))
      .reduce((a, c) => (a.add(press(m, c)), a), new Set()),
  ].reduce((a, c) => a + c)
}

export const part2 = (T) => {
  const o = Object.values(buttonMap(prep(T)))
  const s = new Set()
  const press = (n) => {
    s.add(n)
    for (let b of o) {
      const v = b(n)
      if (v < 10000 && !s.has(v)) press(v)
    }
  }
  press(0)
  return [...s].reduce((a, c) => a + c)
}
