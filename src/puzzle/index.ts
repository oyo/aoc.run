import { y2025 } from './2025/index'
import { y2026 } from './2026/index'
import type { Puzzle, PuzzleYear } from './types'

export const puzzle: Puzzle = {
  2025: y2025 as PuzzleYear,
  2026: y2026 as PuzzleYear,
}
