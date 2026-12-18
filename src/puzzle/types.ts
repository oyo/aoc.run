export type PuzzleOutput = string | number

export type TestData = {
  valid: (T: string) => boolean
  input?: string
  input1?: string
  input2?: string
  expect1: PuzzleOutput
  expect2: PuzzleOutput
}

export type PuzzlePart = (input: string) => PuzzleOutput

export type PuzzleDay = {
  prep: (input: string) => any
  part1: PuzzlePart
  part2: PuzzlePart
  test: TestData
}

export type PuzzleYear = Array<PuzzleDay | undefined>

export type Puzzle = Record<number, PuzzleYear>

export type VisualDay = {
  viz: (input: string) => Promise<Element>
  stop?: () => void
}

export type VisualYear = Array<VisualDay | undefined>

export type Visual = Record<number, VisualYear>
