import { freeze } from '../util/object-utils.ts'
import { ColumnUpdateNode } from './column-update-node.ts'
import { JoinNode } from './join-node.ts'
import { OperationNode } from './operation-node.ts'
import { PrimitiveValueListNode } from './primitive-value-list-node.ts'
import { ReturningNode } from './returning-node.ts'
import { ValueListNode } from './value-list-node.ts'
import { WhereNode } from './where-node.ts'
import { WithNode } from './with-node.ts'
import { FromNode } from './from-node.ts'
import { ExplainNode } from './explain-node.ts'
import { LimitNode } from './limit-node.ts'
import { TopNode } from './top-node.ts'
import { OutputNode } from './output-node.ts'
import { ListNode } from './list-node.ts'
import { OrderByNode } from './order-by-node.ts'

export interface UpdateQueryNode extends OperationNode {
  readonly kind: 'UpdateQueryNode'
  readonly table?: OperationNode
  readonly from?: FromNode
  readonly joins?: ReadonlyArray<JoinNode>
  readonly where?: WhereNode
  readonly updates?: ReadonlyArray<ColumnUpdateNode>
  readonly returning?: ReturningNode
  readonly with?: WithNode
  readonly explain?: ExplainNode
  readonly endModifiers?: ReadonlyArray<OperationNode>
  readonly limit?: LimitNode
  readonly top?: TopNode
  readonly output?: OutputNode
  readonly orderBy?: OrderByNode
}

/**
 * @internal
 */
export const UpdateQueryNode = freeze({
  is(node: OperationNode): node is UpdateQueryNode {
    return node.kind === 'UpdateQueryNode'
  },

  create(
    tables: ReadonlyArray<OperationNode>,
    withNode?: WithNode,
  ): UpdateQueryNode {
    return freeze({
      kind: 'UpdateQueryNode',
      // For backwards compatibility, use the raw table node when there's only one table
      // and don't rename the property to something like `tables`.
      table: tables.length === 1 ? tables[0] : ListNode.create(tables),
      ...(withNode && { with: withNode }),
    })
  },

  createWithoutTable(): UpdateQueryNode {
    return freeze({
      kind: 'UpdateQueryNode',
    })
  },

  cloneWithFromItems(
    updateQuery: UpdateQueryNode,
    fromItems: ReadonlyArray<OperationNode>,
  ): UpdateQueryNode {
    return freeze({
      ...updateQuery,
      from: updateQuery.from
        ? FromNode.cloneWithFroms(updateQuery.from, fromItems)
        : FromNode.create(fromItems),
    })
  },

  cloneWithUpdates(
    updateQuery: UpdateQueryNode,
    updates: ReadonlyArray<ColumnUpdateNode>,
  ): UpdateQueryNode {
    return freeze({
      ...updateQuery,
      updates: updateQuery.updates
        ? freeze([...updateQuery.updates, ...updates])
        : updates,
    })
  },

  cloneWithLimit(
    updateQuery: UpdateQueryNode,
    limit: LimitNode,
  ): UpdateQueryNode {
    return freeze({
      ...updateQuery,
      limit,
    })
  },
})
