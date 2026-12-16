import { Viewable } from '../aoc/ui'
import { N } from '../aoc/ui'
import { TerminalView } from './TerminalView/index.js'

export class App extends Viewable {
  constructor() {
    super()
    this.view = N('div', undefined, { class: 'app' })
    void this.run()
  }

  async run() {
    const cmd = new URLSearchParams(location.search).get('cmd') ?? 'help'
    return this.append(await new TerminalView().execute(cmd))
  }
}
