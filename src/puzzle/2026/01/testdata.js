export default {
  valid: (T) => /^(\d+\n?)+$/.test(T),
  input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
  expect1: 186276,
  expect2: 193050,
}
