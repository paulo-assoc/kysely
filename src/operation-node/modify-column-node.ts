import { freeze } from '../util/object-utils.ts'
import { ColumnDefinitionNode } from './column-definition-node.ts'
import { OperationNode } from './operation-node.ts'

export interface ModifyColumnNode extends OperationNode {
  readonly kind: 'ModifyColumnNode'
  readonly column: ColumnDefinitionNode
}

/**
 * @internal
 */
export const ModifyColumnNode = freeze({
  is(node: OperationNode): node is ModifyColumnNode {
    return node.kind === 'ModifyColumnNode'
  },

  create(column: ColumnDefinitionNode): ModifyColumnNode {
    return freeze({
      kind: 'ModifyColumnNode',
      column,
    })
  },
})
