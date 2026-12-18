import { part1 as p011, part2 as p012, prep as p01 } from './01/puzzle'
import { part1 as p021, part2 as p022, prep as p02 } from './02/puzzle'
import { part1 as p031, part2 as p032, prep as p03 } from './03/puzzle'
import { part1 as p041, part2 as p042, prep as p04 } from './04/puzzle'
import { part1 as p051, part2 as p052, prep as p05 } from './05/puzzle'
import { part1 as p061, part2 as p062, prep as p06 } from './06/puzzle'
import { part1 as p071, part2 as p072, prep as p07 } from './07/puzzle'
import { part1 as p081, part2 as p082, prep as p08 } from './08/puzzle'
import { part1 as p091, part2 as p092, prep as p09 } from './09/puzzle'
import { part1 as p101, part2 as p102, prep as p10 } from './10/puzzle'
import { part1 as p111, part2 as p112, prep as p11 } from './11/puzzle'
import { part1 as p121, part2 as p122, prep as p12 } from './12/puzzle'
import t01 from './01/testdata'
import t02 from './02/testdata'
import t03 from './03/testdata'
import t04 from './04/testdata'
import t05 from './05/testdata'
import t06 from './06/testdata'
import t07 from './07/testdata'
import t08 from './08/testdata'
import t09 from './09/testdata'
import t10 from './10/testdata'
import t11 from './11/testdata'
import t12 from './12/testdata'
import type { PuzzleYear } from '../types'

export const y2025: PuzzleYear = [
  undefined,
  { part1: p011, part2: p012, test: t01, prep: p01 },
  { part1: p021, part2: p022, test: t02, prep: p02 },
  { part1: p031, part2: p032, test: t03, prep: p03 },
  { part1: p041, part2: p042, test: t04, prep: p04 },
  { part1: p051, part2: p052, test: t05, prep: p05 },
  { part1: p061, part2: p062, test: t06, prep: p06 },
  { part1: p071, part2: p072, test: t07, prep: p07 },
  { part1: p081, part2: p082, test: t08, prep: p08 },
  { part1: p091, part2: p092, test: t09, prep: p09 },
  { part1: p101, part2: p102, test: t10, prep: p10 },
  { part1: p111, part2: p112, test: t11, prep: p11 },
  { part1: p121, part2: p122, test: t12, prep: p12 },
]
