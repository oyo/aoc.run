import { addEvents, N, Viewable } from '@/aoc/ui'
import { dropIn, valid as DropValid, fromBuffer, toText } from 'drop.that'
import './style.css'
import config from '@/aoc/config'

export class VisualViewSingle extends Viewable {
  constructor() {
    super()
    this.closeButton = addEvents(N('button', '✕'), {
      click: (() => {
        this.stop()
        this.remove()
      }).bind(this),
    })
    this.view = N('div', this.closeButton, { class: 'visual' })
  }

  async show(year, day) {
    const context = location.host === 'localhost:4000' ? '../..' : `${config.BASE_UI}/src`
    const path = `${context}/${year}/${String(day).padStart(2, '0')}`
    const { valid } = await import(/* @vite-ignore */ `${path}/puzzle.js`)
    const { visual, stop } = await import(/* @vite-ignore */ `${path}/visual.js`)
    const render = async (input) => {
      this.clear()
        .appendTo(document.body)
        .append(await visual(input))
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

export const VisualView = new VisualViewSingle()
