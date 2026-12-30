import { OperationNode } from './operation-node.ts'
import { ColumnNode } from './column-node.ts'
import { TableNode } from './table-node.ts'
import { SelectAllNode } from './select-all-node.ts'
import { freeze } from '../util/object-utils.ts'

export interface ReferenceNode extends OperationNode {
  readonly kind: 'ReferenceNode'
  readonly column: ColumnNode | SelectAllNode
  readonly table?: TableNode
}

/**
 * @internal
 */
export const ReferenceNode = freeze({
  is(node: OperationNode): node is ReferenceNode {
    return node.kind === 'ReferenceNode'
  },

  create(column: ColumnNode, table?: TableNode): ReferenceNode {
    return freeze({
      kind: 'ReferenceNode',
      table,
      column,
    })
  },

  createSelectAll(table: TableNode): ReferenceNode {
    return freeze({
      kind: 'ReferenceNode',
      table,
      column: SelectAllNode.create(),
    })
  },
})
