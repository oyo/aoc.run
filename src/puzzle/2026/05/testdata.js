export default {
  valid: (T) => /(\[([*/]?\d|\d->\d|oct|bksp)\]\s)+/.test(T),
  input: `[9] [*9] [/2] [1->9] [oct] [bksp]`,
  expect1: 4268,
  expect2: 35332647,
}
