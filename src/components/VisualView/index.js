import { addEvents, N, Viewable } from '@/aoc/ui'
import { dropIn, valid as DropValid, fromBuffer, toText } from 'drop.that'
import './style.css'
import config from '@/aoc/config'
import { puzzle } from '../../puzzle/index.js'
import { visual } from '../../puzzle/visual.js'

export class VisualView extends Viewable {
  constructor() {
    super()
    this.closeButton = addEvents(N('button', '✕'), {
      click: (() => {
        if (this.stop) this.stop()
        this.remove()
      }).bind(this),
    })
    this.view = N('div', this.closeButton, { class: 'visual' })
  }

  async show(year, day) {
    const valid = puzzle[year][day].test.valid
    const { viz, stop } = visual[year][day]
    const render = async (input) => {
      this.clear()
        .appendTo(document.body)
        .append(await viz(input))
        .append(this.closeButton)
    }
    this.stop = stop
    await dropIn({
      placeholderText: `paste input from\n\nhttps://adventofcode.com/${year}/day/${day}/input`,
      url: `${config.BASE_API}/${year}/day/${day}/input`,
      valid: async (v) => (await DropValid.isText(v)) && valid(await toText(await fromBuffer(v))),
      autoStart: true,
    })
      .then(toText)
      .then(render.bind(this))
    return this
  }
}
