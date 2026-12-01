import { dropIn } from 'drop.that'
import { exec } from './util.js'
import config from './config.js'

export const puzzle = async (year, day) => {
  const dayp = String(day).padStart(2, 0)
  const { part1, part2 } = await import(`../${year}/${dayp}/puzzle`)
  const input = await dropIn({
    url: `${config.BASE_API}/${year}/day/${day}/input`,
    autoStart: true,
  })
  return {
    year,
    day,
    ...(await exec(input, part1, part2)),
  }
}
