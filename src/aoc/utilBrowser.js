import { dropIn, valid as DropValid, fromBuffer, toText } from 'drop.that'
import { execAll } from './util.js'
import config from './config.js'

export const getInput = async ({ year, day }) => {
  try {
    const response = await fetch(`data/${year}/${String(day).padStart(2, 0)}/input`)
    if (response.ok) throw new Error('not ok')
    const input = await response.text()
    if (input.startsWith('<!doctype html>')) throw new Error('not ok')
    return input
  } catch {
    return await (await fetch(`${Config.BASE_API}/${year}/day/${day}/input`)).text()
  }
}

export const run = async (year, day) => {
  const context = location.host === 'localhost:4000' ? '..' : `${config.BASE_UI}/src`
  const dayp = String(day).padStart(2, 0)
  const { valid, part1, part2 } = await import(
    /* @vite-ignore */ `${context}/${year}/${dayp}/puzzle.js`
  )
  const t = (await import(/* @vite-ignore */ `${context}/${year}/${dayp}/testdata.js`)).default
  const input = await dropIn({
    placeholderText: `paste input from\n\nhttps://adventofcode.com/${year}/day/${day}/input`,
    url: `${config.BASE_API}/${year}/day/${day}/input`,
    autoStart: true,
    valid: async (v) => (await DropValid.isText(v)) && valid(await toText(await fromBuffer(v))),
  })
  const inputText = await input.text()
  return await execAll(year, day, part1, part2, t, inputText)
}

export const test = async (year, day) => {
  const context = location.host === 'localhost:4000' ? '..' : `${Config.BASE_UI}/src`
  const dayp = String(day).padStart(2, 0)
  const { part1, part2 } = await import(/* @vite-ignore */ `${context}/${year}/${dayp}/puzzle.js`)

  const t = (await import(/* @vite-ignore */ `${context}/${year}/${dayp}/testdata.js`)).default
  return await execAll(year, day, part1, part2, t)
}
