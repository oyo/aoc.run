import { part1 as p011, part2 as p012, prep as p01 } from './01/puzzle'
import { part1 as p021, part2 as p022, prep as p02 } from './02/puzzle'
import { part1 as p031, part2 as p032, prep as p03 } from './03/puzzle'
import { part1 as p041, part2 as p042, prep as p04 } from './04/puzzle'
import { part1 as p051, part2 as p052, prep as p05 } from './05/puzzle'
import { part1 as p061, part2 as p062, prep as p06 } from './06/puzzle'
import t01 from './01/testdata'
import t02 from './02/testdata'
import t03 from './03/testdata'
import t04 from './04/testdata'
import t05 from './05/testdata'
import t06 from './06/testdata'
import type { PuzzleYear } from '../types'

export const y2026: PuzzleYear = [
  undefined,
  { part1: p011, part2: p012, test: t01, prep: p01 },
  { part1: p021, part2: p022, test: t02, prep: p02 },
  { part1: p031, part2: p032, test: t03, prep: p03 },
  { part1: p041, part2: p042, test: t04, prep: p04 },
  { part1: p051, part2: p052, test: t05, prep: p05 },
  { part1: p061, part2: p062, test: t06, prep: p06 },
]
