import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface ColumnUpdateNode extends OperationNode {
  readonly kind: 'ColumnUpdateNode'
  readonly column: OperationNode
  readonly value: OperationNode
}

/**
 * @internal
 */
export const ColumnUpdateNode = freeze({
  is(node: OperationNode): node is ColumnUpdateNode {
    return node.kind === 'ColumnUpdateNode'
  },

  create(column: OperationNode, value: OperationNode): ColumnUpdateNode {
    return freeze({
      kind: 'ColumnUpdateNode',
      column,
      value,
    })
  },
})
