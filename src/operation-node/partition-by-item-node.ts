import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'
import { SimpleReferenceExpressionNode } from './simple-reference-expression-node.ts'

export interface PartitionByItemNode extends OperationNode {
  readonly kind: 'PartitionByItemNode'
  readonly partitionBy: SimpleReferenceExpressionNode
}

/**
 * @internal
 */
export const PartitionByItemNode = freeze({
  is(node: OperationNode): node is PartitionByItemNode {
    return node.kind === 'PartitionByItemNode'
  },

  create(partitionBy: SimpleReferenceExpressionNode): PartitionByItemNode {
    return freeze({
      kind: 'PartitionByItemNode',
      partitionBy,
    })
  },
})
