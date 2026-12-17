export default {
  valid: (T) => /^(( *\d+ *)+\n)+([+*] {0,4})+\n?$/.test(T),
  input: `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  
`,
  expect1: 4277556,
  expect2: 3263827,
}
