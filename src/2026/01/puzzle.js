export const valid = (T) => /^(\d+\n?)+$/.test(T)

export const run = (T, o) =>
  Object.entries(
    T.trim()
      .split('\n')
      .reduce((a, c) => ((a[c] = (a[c] ?? 0) + 1), a), {}),
  )
    .sort((a, b) => o * (a[1] - b[1]))
    .slice(0, 3)
    .map((a) => Number(a[0]))
    .reduce((a, c) => a * c, 1)

export const part1 = (T) => run(T, -1)

export const part2 = (T) => run(T, 1)
