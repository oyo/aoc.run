import { puzzle } from '@/puzzle'
import { run, submitAnswer, type PartTestRun } from './util'
import type { PuzzleOutput } from '@/puzzle/types'

const printUsageAndExit = () => {
  console.log(`format: node src/aoc/solve <year> [0|<day>] [0|1|2]`)
  process.exit(1)
}

const readArgs = (a: string[]) => {
  let year = 0,
    day = 0,
    submit
  if (a.length > 3) printUsageAndExit()

  if (a[0]) {
    try {
      year = parseInt(a[0])
    } catch {
      printUsageAndExit()
    }
    if (!puzzle[year]) printUsageAndExit()
  }

  if (a[1]) {
    try {
      day = parseInt(a[1])
    } catch {
      day = -1
    }
    if (day < 0 || !puzzle[year][day]) printUsageAndExit()
  }

  try {
    submit = parseInt(a[2])
  } catch {
    submit = -1
  }
  if (submit < 0 || submit > 2) printUsageAndExit()

  return {
    year,
    day,
    submit,
  }
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const R = '\x1b[0m'
const color = (code: number) => `\x1b[38;5;${code}m`
const timeCode = (ms: number) => [32, 10, 118, 11, 208, 124, 9][String(ms).length]
const tc = (t: number) => `${color(timeCode(t))}${String(t).padStart(5)} ms${R}`
const test = (v: boolean) => `${color(v ? 10 : 9)} ${String(v).padStart(5)} ${R}`
const val = (v: PuzzleOutput) => `${color(v === -1 ? 9 : 15)} ${String(v).padStart(16)} ${R}`
const print = (part: PartTestRun) =>
  `${test(part.test.ok)} ${tc(part.run!.time * 10)} ${val(part.run!.result)}`
const answer = (m: PuzzleOutput) => `${color(11)}${m}${R}`

const solve = async (year: number, day: number, submit: number) => {
  if (!year) {
    for (let y of Object.keys(puzzle)
      .map(Number)
      .sort((a, b) => a - b)) {
      await solve(y, 0, 0)
      await delay(10)
    }
    return
  }
  if (!day) {
    for (let day = 1; day < puzzle[year].length; day++) {
      if (puzzle[year][day]) {
        await solve(year, day, 0)
        await delay(10)
      }
    }
    return
  }

  const r = await run(year, day)
  if (!r) {
    console.log(`${year}-${String(day).padStart(2, '0')}   -`)
    return
  }
  console.log(`${year}-${String(day).padStart(2, '0')} ${print(r.part1)} ${print(r.part2)}`)
  if (submit > 0) {
    const value = submit === 2 ? r.part2.run!.result : r.part1.run!.result
    console.log(`submit part ${submit}: ${val(value)}`)
    const output = await submitAnswer(year, day, submit, value)
    console.log(answer(output))
  }
}

const { year, day, submit } = readArgs(process.argv.slice(2))
void solve(year, day, submit)
