import { freeze } from '../util/object-utils.ts'
import { ColumnNode } from './column-node.ts'
import { ExplainNode } from './explain-node.ts'
import { OnConflictNode } from './on-conflict-node.ts'
import { OnDuplicateKeyNode } from './on-duplicate-key-node.ts'
import { OperationNode } from './operation-node.ts'
import { OrActionNode } from './or-action-node.ts'
import { OutputNode } from './output-node.ts'
import { ReturningNode } from './returning-node.ts'
import { TableNode } from './table-node.ts'
import { TopNode } from './top-node.ts'
import { WithNode } from './with-node.ts'

export type InsertQueryNodeProps = Omit<InsertQueryNode, 'kind' | 'into'>

export interface InsertQueryNode extends OperationNode {
  readonly kind: 'InsertQueryNode'
  readonly into?: TableNode
  readonly columns?: ReadonlyArray<ColumnNode>
  readonly values?: OperationNode
  readonly returning?: ReturningNode
  readonly onConflict?: OnConflictNode
  readonly onDuplicateKey?: OnDuplicateKeyNode
  readonly with?: WithNode
  // TODO: remove in 0.29
  /** @deprecated use {@link orAction} instead. */
  readonly ignore?: boolean
  readonly orAction?: OrActionNode
  readonly replace?: boolean
  readonly explain?: ExplainNode
  readonly defaultValues?: boolean
  readonly endModifiers?: ReadonlyArray<OperationNode>
  readonly top?: TopNode
  readonly output?: OutputNode
}

/**
 * @internal
 */
export const InsertQueryNode = freeze({
  is(node: OperationNode): node is InsertQueryNode {
    return node.kind === 'InsertQueryNode'
  },

  create(
    into: TableNode,
    withNode?: WithNode,
    replace?: boolean,
  ): InsertQueryNode {
    return freeze({
      kind: 'InsertQueryNode',
      into,
      ...(withNode && { with: withNode }),
      replace,
    })
  },

  createWithoutInto(): InsertQueryNode {
    return freeze({
      kind: 'InsertQueryNode',
    })
  },

  cloneWith(
    insertQuery: InsertQueryNode,
    props: InsertQueryNodeProps,
  ): InsertQueryNode {
    return freeze({
      ...insertQuery,
      ...props,
    })
  },
})
