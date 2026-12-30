import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'
import { GroupByItemNode } from './group-by-item-node.ts'

export interface GroupByNode extends OperationNode {
  readonly kind: 'GroupByNode'
  readonly items: ReadonlyArray<GroupByItemNode>
}

/**
 * @internal
 */
export const GroupByNode = freeze({
  is(node: OperationNode): node is GroupByNode {
    return node.kind === 'GroupByNode'
  },

  create(items: ReadonlyArray<GroupByItemNode>): GroupByNode {
    return freeze({
      kind: 'GroupByNode',
      items: freeze(items),
    })
  },

  cloneWithItems(
    groupBy: GroupByNode,
    items: ReadonlyArray<GroupByItemNode>,
  ): GroupByNode {
    return freeze({
      ...groupBy,
      items: freeze([...groupBy.items, ...items]),
    })
  },
})
