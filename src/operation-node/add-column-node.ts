import { freeze } from '../util/object-utils.ts'
import { ColumnDefinitionNode } from './column-definition-node.ts'
import { OperationNode } from './operation-node.ts'

export interface AddColumnNode extends OperationNode {
  readonly kind: 'AddColumnNode'
  readonly column: ColumnDefinitionNode
}

/**
 * @internal
 */
export const AddColumnNode = freeze({
  is(node: OperationNode): node is AddColumnNode {
    return node.kind === 'AddColumnNode'
  },

  create(column: ColumnDefinitionNode): AddColumnNode {
    return freeze({
      kind: 'AddColumnNode',
      column,
    })
  },
})
