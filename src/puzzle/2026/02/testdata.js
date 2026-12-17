export default {
  valid: (T) => /^[roygbv]+\s*$/.test(T),
  input1: `obbvb`,
  input2: `rybryb`,
  expect1: 16,
  expect2: 32,
}
