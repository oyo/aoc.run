export const valid = (T) => /.*/.test(T)
const N = BigInt

export const prep = (T) =>
  T.trim()
    .replace(/#/g, '1')
    .replace(/\./g, '0')
    .split('\n')
    .map((l) => N('0b' + l))

export const dump = (p) =>
  console.log(p.map((n) => n.toString(2).padStart(p.length, '0')).join('\n'))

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
    [y - d, y + d]
      .map((y1) =>
        hasYX(c, y1, x1) && hasYX(c, y1, x)
          ? `${Math.min(y, y1)},${Math.min(x, x1)},${Math.max(y, y1)},${Math.max(x, x1)}`
          : undefined,
      )
      .filter((cube) => cube))(x + d)

export const getCubes = (c, y, x) => {
  const yx = c.y[y]
  if (!yx) return []
  const xidx = yx.indexOf(x)
  if (xidx === -1) return []
  const cubes = []
  for (let xi = xidx + 1; xi < yx.length; xi++) {
    const cx = yx[xi]
    const d = cx - x
    cubes.push(getCubesYX(c, y, x, d))
  }
  for (let xi = xidx - 1; xi >= 0; xi--) {
    const cx = yx[xi]
    const d = cx - x
    cubes.push(getCubesYX(c, y, x, d))
  }
  return cubes.flat()
}

export const part1 = (T) =>
  ((c) =>
    c.y
      .reduce((a, yx, y) => (yx.forEach((x) => a.push([y, x])), a), [])
      .reduce((a, p) => {
        getCubes(c, p[0], p[1]).forEach((b) => a.add(b))
        return a
      }, new Set()).size)(getCoords(prep(T)))

export const part2 = (T) => {
  const p = prep(T)
  return p[0]
}
