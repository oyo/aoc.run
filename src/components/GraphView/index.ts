import * as d3 from 'd3'
import { Viewable } from '../../aoc/ui.js'
import { N } from '../../aoc/ui.js'

type NodeID = string

export interface NodeType extends d3.SimulationNodeDatum {
  id: NodeID
  group: number
  x: number
  y: number
}

export interface LinkType extends d3.SimulationLinkDatum<NodeType> {
  value: number
}

export type GraphType = {
  nodes: Array<NodeType>
  links: Array<LinkType>
}

export class GraphView extends Viewable {
  data: GraphType = { nodes: [], links: [] }

  constructor() {
    super()
    this.view = N('div', undefined, { class: 'graph-view' })
  }

  render(data: GraphType) {
    this.data = data
    const width = 1800
    const height = 1200

    //const color = d3.scaleOrdinal(d3.schemeCategory10)
    const color = ['lightblue', 'orange', 'yellow']

    const nodes = data.nodes.map((d) => ({ ...d }))
    const links = data.links.map((d) => ({ ...d }))

    const simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3.forceLink(links).id((d) => (d as NodeType).id),
      )
      .force('charge', d3.forceManyBody().strength(-0.01))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .alphaDecay(0.001)
      .velocityDecay(0.01)
      .on('tick', ticked)

    const svg = d3
      .create('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height])
      .attr('style', 'max-width: 100%; height: auto;')

    const link = svg
      .append('g')
      .attr('stroke', '#999')
      .attr('stroke-opacity', 0.6)
      .selectAll()
      .data(links)
      .join('line')
      .attr('stroke-width', (d) => Math.sqrt(d.value))

    const node = svg
      .append('g')
      .attr('stroke', '#fff')
      .attr('stroke-width', 1.5)
      .selectAll()
      .data(nodes)
      //.join('circle')
      //.attr('r', 3)
      //.attr('fill', (d) => color(d.group))
      .join('text')
      .attr('font-size', (d) => `${5 + 10 * Math.sign(d.group)}`)
      .attr('stroke-width', '1')
      .attr('text-anchor', 'middle')
      .attr('stroke', (d) => color[d.group])
      .text((d) => d.id)

    node.append('title').text((d) => d.id)

    // @ts-expect-error ported from javascript
    node.call(d3.drag().on('start', dragstarted).on('drag', dragged).on('end', dragended))

    function ticked() {
      link
        .attr('x1', (d) => (d.source as NodeType).x)
        .attr('y1', (d) => (d.source as NodeType).y)
        .attr('x2', (d) => (d.source as NodeType).x)
        .attr('y2', (d) => (d.source as NodeType).y)

      node
        .attr('cx', (d) => d.x)
        .attr('cy', (d) => d.y)
        .attr('x', (d) => d.x)
        .attr('y', (d) => d.y)
    }

    // @ts-expect-error ported from javascript
    function dragstarted(event) {
      if (!event.active) simulation.alphaTarget(0.3).restart()
      event.subject.fx = event.subject.x
      event.subject.fy = event.subject.y
    }

    // @ts-expect-error ported from javascript
    function dragged(event) {
      event.subject.fx = event.x
      event.subject.fy = event.y
    }

    // @ts-expect-error ported from javascript
    function dragended(event) {
      if (!event.active) simulation.alphaTarget(0)
      event.subject.fx = null
      event.subject.fy = null
    }

    //invalidation.then(() => simulation.stop())

    return this.clear().append(svg.node())
  }
}
