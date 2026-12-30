import { OperationNode } from './operation-node.ts'
import { freeze } from '../util/object-utils.ts'
import { AddColumnNode } from './add-column-node.ts'
import { DropColumnNode } from './drop-column-node.ts'
import { TableNode } from './table-node.ts'
import { IdentifierNode } from './identifier-node.ts'
import { RenameColumnNode } from './rename-column-node.ts'
import { AlterColumnNode } from './alter-column-node.ts'
import { AddConstraintNode } from './add-constraint-node.ts'
import { DropConstraintNode } from './drop-constraint-node.ts'
import { ModifyColumnNode } from './modify-column-node.ts'
import { DropIndexNode } from './drop-index-node.ts'
import { AddIndexNode } from './add-index-node.ts'
import { RenameConstraintNode } from './rename-constraint-node.ts'

export type AlterTableNodeTableProps = Pick<
  AlterTableNode,
  | 'renameTo'
  | 'setSchema'
  | 'addConstraint'
  | 'dropConstraint'
  | 'addIndex'
  | 'dropIndex'
  | 'renameConstraint'
>

export type AlterTableColumnAlterationNode =
  | RenameColumnNode
  | AddColumnNode
  | DropColumnNode
  | AlterColumnNode
  | ModifyColumnNode

export interface AlterTableNode extends OperationNode {
  readonly kind: 'AlterTableNode'
  readonly table: TableNode
  readonly renameTo?: TableNode
  readonly setSchema?: IdentifierNode
  readonly columnAlterations?: ReadonlyArray<AlterTableColumnAlterationNode>
  readonly addConstraint?: AddConstraintNode
  readonly dropConstraint?: DropConstraintNode
  readonly renameConstraint?: RenameConstraintNode
  readonly addIndex?: AddIndexNode
  readonly dropIndex?: DropIndexNode
}

/**
 * @internal
 */
export const AlterTableNode = freeze({
  is(node: OperationNode): node is AlterTableNode {
    return node.kind === 'AlterTableNode'
  },

  create(table: TableNode): AlterTableNode {
    return freeze({
      kind: 'AlterTableNode',
      table,
    })
  },

  cloneWithTableProps(
    node: AlterTableNode,
    props: AlterTableNodeTableProps,
  ): AlterTableNode {
    return freeze({
      ...node,
      ...props,
    })
  },

  cloneWithColumnAlteration(
    node: AlterTableNode,
    columnAlteration: AlterTableColumnAlterationNode,
  ): AlterTableNode {
    return freeze({
      ...node,
      columnAlterations: node.columnAlterations
        ? [...node.columnAlterations, columnAlteration]
        : [columnAlteration],
    })
  },
})
