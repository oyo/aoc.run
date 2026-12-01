export const valid = (T) => /.*/.test(T)

const prep = (T) =>
  T.trim()
    .split('\n')
    .map((l) => l.split(',').map(Number))

export const part1 = (T) => {
  return prep(T).length
}

export const part2 = (T) => {
  return T.split(/[,\n]/)
    .map(Number)
    .reduce((a, c) => a + c, 0)
}
