import { dropIn, valid as DropValid, fromBuffer, toText } from 'drop.that'
import { execAll } from './util.js'
import { puzzle } from '../puzzle/index.js'
import { Config } from './config.js'

export const getInput = async ({ year, day }: { year: number; day: number }) => {
  try {
    const response = await fetch(`data/${year}/${String(day).padStart(2, '0')}/input`)
    if (response.ok) throw new Error('not ok')
    const input = await response.text()
    if (input.startsWith('<!doctype html>')) throw new Error('not ok')
    return input
  } catch {
    return await (await fetch(`${Config.BASE_API}/${year}/day/${day}/input`)).text()
  }
}

export const run = async (year: number, day: number) => {
  const { part1, part2, test } = puzzle[year][day]!
  const input = await dropIn({
    placeholderText: `paste input from\n\nhttps://adventofcode.com/${year}/day/${day}/input`,
    url: `${Config.BASE_API}/${year}/day/${day}/input`,
    autoStart: true,
    valid: async (v) =>
      (await DropValid.isText(v)) && test.valid(await toText(await fromBuffer(v))),
  })
  const inputText = await input.text()
  return await execAll(year, day, part1, part2, test, inputText)
}

export const test = async (year: number, day: number) => {
  const { part1, part2, test } = puzzle[year][day]!
  return await execAll(year, day, part1, part2, test)
}
