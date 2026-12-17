export default {
  valid: (T) => /^([.#]+\n?)+$/.test(T),
  input: `#.###
.##.#
##.##
.#.#.
.##.#`,
  expect1: 1,
  expect2: 5,
}
