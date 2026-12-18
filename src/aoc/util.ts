import fs from 'fs'
import { puzzle } from '../puzzle/index.js'
import type { PuzzleOutput, PuzzlePart, TestData } from '@/puzzle/types.js'
import { Config } from './config.js'

export type PartRun = {
  result: PuzzleOutput
  time: number
  ok: boolean
}

export type PartTestRun = {
  test: PartRun
  run: PartRun | undefined
}

export type DayRun = {
  year: number
  day: number
  part1: PartTestRun
  part2: PartTestRun
}

export const time = async (fn: () => PuzzleOutput) => {
  const start = performance.now()
  const result = fn()
  const time = Math.round((performance.now() - start) * 10) / 10
  return { result, time }
}

export const exec1 = async (fn: PuzzlePart, input: string) => await time(() => fn(input))

export const execTestRun = async (
  fn: PuzzlePart,
  testdata: string,
  expect: PuzzleOutput,
  input?: string,
) => ({
  test: await (async (test) => ({
    ok: test.result == expect,
    ...test,
  }))(await exec1(fn, testdata)),
  run: input
    ? await (async (run) => ({
        ok: run.result !== -1,
        ...run,
      }))(await exec1(fn, input))
    : undefined,
})

export const exec = async (input: string, part1: PuzzlePart, part2: PuzzlePart) => ({
  part1: await time(() => part1(input)),
  part2: await time(() => part2(input)),
})

export const execAll = async (
  year: number,
  day: number,
  part1: PuzzlePart,
  part2: PuzzlePart,
  t: TestData,
  input?: string,
) => ({
  year,
  day,
  part1: await execTestRun(part1, t.input ?? t.input1 ?? '', t.expect1, input),
  part2: await execTestRun(part2, t.input ?? t.input2 ?? '', t.expect2, input),
})

const streamToString = (stream: fs.ReadStream): Promise<string> => {
  // TODO: use correct type
  const chunks: any[] = []
  return new Promise((resolve, reject) => {
    stream.on('data', (chunk) => chunks.push(chunk))
    stream.on('error', reject)
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
  })
}

const getString = async (stream: fs.ReadStream) => await streamToString(stream)

export const getURL = ({ year, day }: { year: number; day: number }) =>
  `${Config.BASE_API}/${year}/day/${day}`

export const getPath = ({ year, day }: { year: number; day: number }) =>
  `${year}/${String(day).padStart(2, '0')}`

const downloadInput = async (aocdate: { year: number; day: number }) => {
  try {
    const url = `${getURL(aocdate)}/input`
    const response = await fetch(url)
    const input = await response.text()
    return input
  } catch (e) {
    return `ERROR: ${String(e)}`
  }
}

export const submitAnswer = async (
  year: number,
  day: number,
  level: number,
  output: PuzzleOutput,
) => {
  try {
    const url = `${getURL({ year, day })}/answer`
    const body = `level=${level}&answer=${output}`
    const options = {
      method: 'POST',
      body,
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
      },
    }
    const response = await fetch(url, options)
    const result = await response.text()
    return result
      .split('\n')
      .filter((l) => l.match(/<article>/))
      .join('')
      .replace(/<\/?[^>]+(>|$)/g, '')
  } catch (e) {
    return `ERROR: ${String(e)}`
  }
}

const getInput = async (aocdate: { year: number; day: number }): Promise<string> => {
  const path = `public/data/${getPath(aocdate)}`
  const filename = `${path}/input`
  try {
    return await getString(fs.createReadStream(filename))
  } catch {
    const data = await downloadInput(aocdate)
    if (!data.startsWith('ERROR: ')) {
      await fs.promises.mkdir(path, { recursive: true })
      fs.writeFile(filename, data, 'utf8', (err) => {
        if (err) console.log(err)
      })
    }
    return data
  }
}

export const run = async (year: number, day: number) => {
  const { part1, part2, test } = puzzle[year][day]!
  const input = await getInput({ year, day })
  if (!input) return
  return await execAll(year, day, part1, part2, test, input)
}
