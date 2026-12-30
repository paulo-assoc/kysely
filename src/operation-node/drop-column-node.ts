import { OperationNode } from './operation-node.ts'
import { freeze } from '../util/object-utils.ts'
import { ColumnNode } from './column-node.ts'

export interface DropColumnNode extends OperationNode {
  readonly kind: 'DropColumnNode'
  readonly column: ColumnNode
}

/**
 * @internal
 */
export const DropColumnNode = freeze({
  is(node: OperationNode): node is DropColumnNode {
    return node.kind === 'DropColumnNode'
  },

  create(column: string): DropColumnNode {
    return freeze({
      kind: 'DropColumnNode',
      column: ColumnNode.create(column),
    })
  },
})
