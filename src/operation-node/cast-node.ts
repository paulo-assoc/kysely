import { OperationNode } from './operation-node.ts'
import { freeze } from '../util/object-utils.ts'

export interface CastNode extends OperationNode {
  readonly kind: 'CastNode'
  readonly expression: OperationNode
  readonly dataType: OperationNode
}

/**
 * @internal
 */
export const CastNode = freeze({
  is(node: OperationNode): node is CastNode {
    return node.kind === 'CastNode'
  },

  create(expression: OperationNode, dataType: OperationNode): CastNode {
    return freeze({
      kind: 'CastNode',
      expression,
      dataType,
    })
  },
})
