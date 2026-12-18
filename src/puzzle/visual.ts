import { y2025 } from './2025/visual'
import { y2026 } from './2026/visual'
import type { Visual, VisualYear } from './types'

export const visual: Visual = {
  2025: y2025 as unknown as VisualYear,
  2026: y2026 as unknown as VisualYear,
}
