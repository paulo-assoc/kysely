import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface MatchedNode extends OperationNode {
  readonly kind: 'MatchedNode'
  readonly not: boolean
  readonly bySource: boolean
}

/**
 * @internal
 */
export const MatchedNode = freeze({
  is(node: OperationNode): node is MatchedNode {
    return node.kind === 'MatchedNode'
  },

  create(not: boolean, bySource: boolean = false): MatchedNode {
    return freeze({
      kind: 'MatchedNode',
      not,
      bySource,
    })
  },
})
