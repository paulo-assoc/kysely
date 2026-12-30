import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface OffsetNode extends OperationNode {
  readonly kind: 'OffsetNode'
  readonly offset: OperationNode
}

/**
 * @internal
 */
export const OffsetNode = freeze({
  is(node: OperationNode): node is OffsetNode {
    return node.kind === 'OffsetNode'
  },

  create(offset: OperationNode): OffsetNode {
    return freeze({
      kind: 'OffsetNode',
      offset,
    })
  },
})
