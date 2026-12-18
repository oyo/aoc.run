import { addEvents, N, Viewable } from '@/aoc/ui'
import './style.css'
import { puzzle } from '@/puzzle'
import { visual } from '@/puzzle/visual'
import { dropIn, valid as dropValid, fromBuffer, toText } from 'drop.that'
import { Config } from '@/aoc/config'

export class VisualView extends Viewable {
  closeButton: HTMLButtonElement
  stop?: () => void

  constructor() {
    super()
    this.closeButton = addEvents(N('button', '✕'), {
      click: (() => {
        this.remove()
        if (this.stop) this.stop()
      }).bind(this),
    }) as HTMLButtonElement
    this.view = N('div', this.closeButton, { class: 'visual' })
  }

  async show(year: number, day: number) {
    const puzDay = puzzle[year][day]
    const vizDay = visual[year][day]
    console.log(vizDay)
    if (!(puzDay && vizDay)) return
    const valid = puzDay.test.valid
    const render = async (input: string) => {
      this.clear()
        .appendTo(document.body)
        .append(await vizDay.viz(input))
        .append(this.closeButton)
    }
    this.stop = stop
    await dropIn({
      placeholderText: `paste input from\n\nhttps://adventofcode.com/${year}/day/${day}/input`,
      url: `${Config.BASE_API}/${year}/day/${day}/input`,
      valid: async (v) => (await dropValid.isText(v)) && valid(await toText(await fromBuffer(v))),
      autoStart: true,
    })
      .then(toText)
      .then(render.bind(this))
    return this
  }
}
