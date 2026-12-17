export default {
  valid: (T) => /^([LR]\d+\n)+[LR]\d+\n?$/.test(T),
  input: `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`,
  expect1: 3,
  expect2: 6,
}
