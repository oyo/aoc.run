export const valid = (T) => /.*/.test(T)

const prep = (T) =>
  T.trim()
    .split('\n')
    .map((l) => Number(l))

export const part1 = (T) => {
  const p = prep(T)
  return p.length
}

export const part2 = (T) => {
  const p = prep(T)
  return p[0]
}
