export default {
  valid: (T) => /^(\d+-\d+(,\d+)*\n?)+$/.test(T),
  input: `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`,
  expect1: '6',
  expect2: '12,22',
}
