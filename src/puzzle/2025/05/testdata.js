export default {
  valid: (T) => /^(\d+-\d+\n)+\n(\d+\n)+\d+\n?$/.test(T),
  input: `3-5
10-14
16-20
12-18

1
5
8
11
17
32`,
  expect1: 3,
  expect2: 14,
}
