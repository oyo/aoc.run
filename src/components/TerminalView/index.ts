import './style.css'
import { run, test } from '../../aoc/utilBrowser.js'
import { WaitCommand } from './WaitCommand.js'
import { VisualView } from '../VisualView/index.js'
import { Config } from '@/aoc/config.js'
import { puzzle } from '@/puzzle/index.js'
import { visual } from '@/puzzle/visual.js'
import type { PuzzleOutput } from '@/puzzle/types.js'
import { addEvents, clear, N, Viewable } from '@/aoc/ui.js'
import { submitAnswer, type PartTestRun } from '@/aoc/util.js'

const USAGE = `available:

  help
  clear
  check
  input
  test
  solve
  viz

`

export class TerminalView extends Viewable {
  visual = new VisualView()
  history: string[] = []
  histPtr: number = 0
  output: HTMLDivElement
  command: HTMLInputElement

  constructor() {
    super()
    this.view = N(
      'div',
      [
        (this.output = N('div', null, { class: 'output' }) as HTMLDivElement),
        N(
          'span',
          [
            '$',
            (this.command = addEvents(N('input', null, { class: 'command' }), {
              keyup: this.keyHandler.bind(this),
            }) as HTMLInputElement),
          ],
          { class: 'commandline' },
        ),
      ],
      { class: 'terminal' },
    )
    setTimeout(this.command.focus.bind(this.command), 100)
  }

  async execute(cmd: string) {
    this.command.value = cmd
    await this.keyHandler({
      keyCode: 13,
      target: this.command,
    })
    return this
  }

  print(output: string | Element | Array<string | Element>) {
    this.output.appendChild(N('pre', output))
    window.scrollTo(0, document.body.scrollHeight)
  }

  async check() {
    const inp = await (await fetch(`${Config.BASE_API}/${2015}/day/${1}/input`)).text()
    this.print(inp)
    this.print(
      /^[()]+$/.test(inp)
        ? N('span', '✅ input looks fine', { class: 'test ok' })
        : N('span', '❌ unable to read input through proxy server', {
            class: 'test nok',
          }),
    )
  }

  available(year: number, day: number, cmd: string) {
    if (!puzzle[year] || (day && !puzzle[year][day])) {
      this.print(
        `${cmd} <year> [<day>]\n\navailable:\n${Object.keys(puzzle)
          .sort((a, b) => Number(a) - Number(b))
          .map((y) => `  ${y}`)
          .join('\n')}`,
      )
      return false
    }
    return true
  }

  async input(year: number, day: number) {
    if (!this.available(year, day, 'input')) return
    const inp = await (await fetch(`${Config.BASE_API}/${year}/day/${day}/input`)).text()
    this.print(inp)
  }

  async viz(year: number, day: number) {
    if (!(year && day && visual[year][day]?.viz)) {
      const available = Object.keys(visual)
        .map(Number)
        .sort((a, b) => a - b)
        .map((y) => visual[y].map((d, i) => (d ? `  ${y} ${i}` : undefined)))
        .flat()
        .filter((d) => d)
        .join('\n')
      this.print(`viz <year> <day>\n\navailable:\n${available}`)
      return
    }
    try {
      await this.visual.show(year, day)
    } catch (e) {
      this.print(String(e))
    }
  }

  async test(year?: number, day?: number) {
    if (year) {
      if (day) {
        const r = await test(year, day)
        const tst = (v: boolean) =>
          N('span', (v ? '✅' : '❌').padStart(2), { class: `test ${v ? 'ok' : 'nok'}` })
        const prnt = (part: PartTestRun) => [tst(part.test.ok)]
        this.print([`${year}-${String(day).padStart(2, '0')}`, ...prnt(r.part1), ...prnt(r.part2)])
        return
      }
      for (let d = 1; d < puzzle[year].length; d++) await this.test(year, d)
      return
    }
    for (let y of Object.keys(puzzle)
      .map(Number)
      .sort((a, b) => a - b))
      await this.test(y)
  }

  async solve(year: number, day?: number, submit?: number) {
    if (year) {
      if (day) {
        const r = await run(year, day)
        const tc = (t: number) =>
          N('span', `${String(Number(t / 10).toFixed(1)).padStart(7)} ms`, {
            class: `c${String(t * 10).length - 1}`,
          })
        const test = (v: boolean) =>
          N('span', (v ? '✅' : '❌').padStart(10), { class: `test ${v ? 'ok' : 'nok'}` })
        const val = (v: PuzzleOutput) =>
          N('span', String(v).padStart(17), { class: `run ${v !== -1 ? 'ok' : 'nok'}` })
        const prnt = (part: PartTestRun) => [
          test(part.test.ok),
          tc(part.run!.time * 10),
          val(part.run!.result),
        ]
        this.print([`${year}-${String(day).padStart(2, '0')}`, ...prnt(r.part1), ...prnt(r.part2)])
        if (submit) {
          const value = submit === 2 ? r.part2.run!.result : r.part1.run!.result
          this.print(`submit part ${submit}: ${value}`)
          const output = await submitAnswer(year, day, submit, value)
          this.print(N('span', output, { class: 'answer' }))
        }
        return
      }
      for (let d = 1; d < puzzle[year].length; d++) await this.solve(year, d)
      return
    }

    for (let y of Object.keys(puzzle)
      .map(Number)
      .sort((a, b) => a - b))
      await this.solve(y)
  }

  async parseCommand(cmd: string) {
    const tok = cmd.trim().split(/\s+/)
    this.history.push(cmd)
    this.histPtr = this.history.length
    const command = new WaitCommand(cmd)
    this.output.appendChild(command.getView())
    const args = tok.slice(1).map(Number) as number[]
    try {
      switch (tok[0]) {
        case '':
          this.print('')
          break
        case 'check':
          void this.check()
          break
        case 'clear':
          clear(this.output)
          break
        case 'input':
          // @ts-expect-error spreading number args
          await this.input(...args)
          break
        case 'test':
          await this.test(...args)
          break
        case 'run':
        case 'solve':
          // @ts-expect-error spreading number args
          await this.solve(...args)
          break
        case 'viz':
          // @ts-expect-error spreading number args
          await this.viz(...args)
          break
        default:
          this.print(USAGE)
      }
    } catch (e) {
      this.print(String(e))
    } finally {
      command.stop()
    }
  }

  // TODO: use KeyboardEvent
  async keyHandler(e: any) {
    //console.log(e.keyCode)
    if (e.keyCode === 13) {
      void this.parseCommand(e.target.value.trim())
      e.target.value = ''
    } else if (e.keyCode === 40) {
      this.histPtr = (this.histPtr + 1) % this.history.length
      e.target.value = this.history[this.histPtr]
      e.target.focus()
    } else if (e.keyCode === 38) {
      this.histPtr = (this.histPtr + this.history.length - 1) % this.history.length
      e.target.value = this.history[this.histPtr]
      e.target.focus()
    }
  }
}
