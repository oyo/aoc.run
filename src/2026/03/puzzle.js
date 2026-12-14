export const valid = (T) => /^([.#]+\n?)+$/.test(T)
const N = BigInt
const MN = Math.min
const MX = Math.max

export const prep = (T) =>
  T.trim()
    .replace(/#/g, '1')
    .replace(/\./g, '0')
    .split('\n')
    .map((l) => N(`0b${l}`))

export const getX = (n, l) =>
  Array.from({ length: l }).reduce((a, _, i) => ((n >> N(i)) & 1n && a.push(i), a), [])

export const getCoords = (p) => {
  const y = p.map((y) => getX(y, p.length))
  const x = y.reduce(
    (a, xl, y) => (xl.forEach((x) => a[x].push(y)), a),
    Array.from({ length: y.length }).map(() => []),
  )
  return { y, x }
}

export const hasYX = (c, y, x) => ((yx) => yx && yx.includes(x))(c.y[y])

export const getCubesYX = (c, y, x, d) =>
  ((x1) =>
    [y + d]
      .map((y1) =>
        hasYX(c, y1, x1) && hasYX(c, y1, x)
          ? `${MN(y, y1)},${MN(x, x1)},${MX(y, y1)},${MX(x, x1)}`
          : undefined,
      )
      .filter((cube) => cube))(x + d)

export const getCubes = (c, y, x) => {
  const b = []
  const yx = c.y[y]
  if (!yx) return b
  const xidx = yx.indexOf(x)
  if (xidx === -1) return b
  for (let xi = 0; xi < yx.length; xi++) if (xi !== xidx) b.push(getCubesYX(c, y, x, yx[xi] - x))
  return b.flat()
}

export const part1 = (T) =>
  ((c) =>
    c.y
      .reduce((a, yx, y) => (yx.forEach((x) => a.push([y, x])), a), [])
      .reduce((a, p) => (getCubes(c, p[0], p[1]).forEach((b) => a.add(b)), a), new Set()).size)(
    getCoords(prep(T)),
  )

const getRVs = (c) => {
  const rv = []
  for (let y = 0; y < c.y.length; y++) {
    let cy = c.y[y]
    for (let xi = 0; xi < cy.length; xi++) {
      let x = cy[xi]
      for (let y1 = y; y1 < c.y.length; y1++) {
        let cy1 = c.y[y1]
        for (let xi1 = y === y1 ? xi + 1 : 0; xi1 < cy1.length; xi1++) {
          let x1 = cy1[xi1]
          console.log(y, x, y1, x1)
          rv.push([y, x, y1 - y, x1 - x])
        }
      }
    }
  }
  return rv
}

export const part2 = (T) => {
  const c = getCoords(prep(T))
  /*
  console.log(c)
  const rv = getRVs(c)
  console.log(rv)
  const b = rv.map(
    (r) => hasYX(c, r[0] - r[3], r[1] + r[2]) && hasYX(c, r[0] - r[3] + r[2], r[1] + r[2] + r[3]),
  )
  console.log(b)
  */
  return c.length
}
