import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface LimitNode extends OperationNode {
  readonly kind: 'LimitNode'
  readonly limit: OperationNode
}

/**
 * @internal
 */
export const LimitNode = freeze({
  is(node: OperationNode): node is LimitNode {
    return node.kind === 'LimitNode'
  },

  create(limit: OperationNode): LimitNode {
    return freeze({
      kind: 'LimitNode',
      limit,
    })
  },
})
