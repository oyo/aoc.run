import { GraphView } from '../../components/GraphView/index.js'
import { prep } from './puzzle.js'

const toGraph = (data) => ({
  nodes: Object.keys(data).map((n) => ({
    id: String(n),
    group: n === '2026' ? 2 : Number(n) < 4 ? 1 : 0,
  })),
  links: Object.entries(data)
    .map(([k, v]) =>
      [...v].map((t) => ({
        source: String(k),
        target: String(t),
        value: 1,
      })),
    )
    .flat(),
})

export const visual = (input) => new GraphView().render(toGraph(prep(input))).getView()
export const valid = (input) => /^(\d+-\d+(,\d+)*\n?)+$/.test(input)
export const stop = () => {}
