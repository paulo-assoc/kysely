import { OperationNode } from './operation-node.ts'
import { ColumnNode } from './column-node.ts'
import { TableNode } from './table-node.ts'
import { freeze } from '../util/object-utils.ts'
import { ArrayItemType } from '../util/type-utils.ts'

export const ON_MODIFY_FOREIGN_ACTIONS = [
  'no action',
  'restrict',
  'cascade',
  'set null',
  'set default',
] as const

export type OnModifyForeignAction = ArrayItemType<
  typeof ON_MODIFY_FOREIGN_ACTIONS
>

export interface ReferencesNode extends OperationNode {
  readonly kind: 'ReferencesNode'
  readonly table: TableNode
  readonly columns: ReadonlyArray<ColumnNode>
  readonly onDelete?: OnModifyForeignAction
  readonly onUpdate?: OnModifyForeignAction
}

/**
 * @internal
 */
export const ReferencesNode = freeze({
  is(node: OperationNode): node is ReferencesNode {
    return node.kind === 'ReferencesNode'
  },

  create(table: TableNode, columns: ReadonlyArray<ColumnNode>): ReferencesNode {
    return freeze({
      kind: 'ReferencesNode',
      table,
      columns: freeze([...columns]),
    })
  },

  cloneWithOnDelete(
    references: ReferencesNode,
    onDelete: OnModifyForeignAction,
  ): ReferencesNode {
    return freeze({
      ...references,
      onDelete,
    })
  },

  cloneWithOnUpdate(
    references: ReferencesNode,
    onUpdate: OnModifyForeignAction,
  ): ReferencesNode {
    return freeze({
      ...references,
      onUpdate,
    })
  },
})
