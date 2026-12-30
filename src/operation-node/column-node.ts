import { freeze } from '../util/object-utils.ts'
import { IdentifierNode } from './identifier-node.ts'
import { OperationNode } from './operation-node.ts'

export interface ColumnNode extends OperationNode {
  readonly kind: 'ColumnNode'
  readonly column: IdentifierNode
}

/**
 * @internal
 */
export const ColumnNode = freeze({
  is(node: OperationNode): node is ColumnNode {
    return node.kind === 'ColumnNode'
  },

  create(column: string): ColumnNode {
    return freeze({
      kind: 'ColumnNode',
      column: IdentifierNode.create(column),
    })
  },
})
