import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'
import { OrderByItemNode } from './order-by-item-node.ts'
import { OrderByNode } from './order-by-node.ts'
import { PartitionByItemNode } from './partition-by-item-node.ts'
import { PartitionByNode } from './partition-by-node.ts'

export interface OverNode extends OperationNode {
  readonly kind: 'OverNode'
  readonly orderBy?: OrderByNode
  readonly partitionBy?: PartitionByNode
}

/**
 * @internal
 */
export const OverNode = freeze({
  is(node: OperationNode): node is OverNode {
    return node.kind === 'OverNode'
  },

  create(): OverNode {
    return freeze({
      kind: 'OverNode',
    })
  },

  cloneWithOrderByItems(
    overNode: OverNode,
    items: ReadonlyArray<OrderByItemNode>,
  ): OverNode {
    return freeze({
      ...overNode,
      orderBy: overNode.orderBy
        ? OrderByNode.cloneWithItems(overNode.orderBy, items)
        : OrderByNode.create(items),
    })
  },

  cloneWithPartitionByItems(
    overNode: OverNode,
    items: ReadonlyArray<PartitionByItemNode>,
  ): OverNode {
    return freeze({
      ...overNode,
      partitionBy: overNode.partitionBy
        ? PartitionByNode.cloneWithItems(overNode.partitionBy, items)
        : PartitionByNode.create(items),
    })
  },
})
