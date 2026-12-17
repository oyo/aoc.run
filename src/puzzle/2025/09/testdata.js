export default {
  valid: (T) => /^(\d+,\d+\n)+\d+,\d+\n?$/.test(T),
  input: `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`,
  expect1: 50,
  expect2: 24,
}
