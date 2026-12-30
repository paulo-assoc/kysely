import { freeze } from '../util/object-utils.ts'
import { JoinNode } from './join-node.ts'
import { OperationNode } from './operation-node.ts'
import { OrderByItemNode } from './order-by-item-node.ts'
import {
  OrderByNode,
  OrderByRankNode,
} from './order-by-node.ts'
import { SelectQueryNode } from './select-query-node.ts'
import { TopNode } from './top-node.ts'
import { WhereNode } from './where-node.ts'

export type QueryNode = SelectQueryNode

type HasJoins = { joins?: ReadonlyArray<JoinNode> }
type HasWhere = { where?: WhereNode }
type HasTop = { top?: TopNode }
type HasEndModifiers = { endModifiers?: ReadonlyArray<OperationNode> }
type HasOrderBy = { orderBy?: OrderByNode; orderByRank?: OrderByRankNode }

export const QueryNode = freeze({
  is(node: OperationNode): node is QueryNode {
    return SelectQueryNode.is(node)
  },

  cloneWithEndModifier<T extends HasEndModifiers>(
    node: T,
    modifier: OperationNode,
  ): T {
    return freeze({
      ...node,
      endModifiers: node.endModifiers
        ? freeze([...node.endModifiers, modifier])
        : freeze([modifier]),
    })
  },

  cloneWithWhere<T extends HasWhere>(node: T, operation: OperationNode): T {
    return freeze({
      ...node,
      where: node.where
        ? WhereNode.cloneWithOperation(node.where, 'And', operation)
        : WhereNode.create(operation),
    })
  },

  cloneWithJoin<T extends HasJoins>(node: T, join: JoinNode): T {
    return freeze({
      ...node,
      joins: node.joins ? freeze([...node.joins, join]) : freeze([join]),
    })
  },

  cloneWithoutWhere<T extends HasWhere>(node: T): T {
    return freeze({
      ...node,
      where: undefined,
    })
  },

  cloneWithTop<T extends HasTop>(node: T, top: TopNode): T {
    return freeze({
      ...node,
      top,
    })
  },

  cloneWithOrderByItems<T extends HasOrderBy>(
    node: T,
    items: ReadonlyArray<OrderByItemNode>,
  ): T {
    return freeze({
      ...node,
      orderBy: node.orderBy
        ? OrderByNode.cloneWithItems(node.orderBy, items)
        : OrderByNode.create(items),
    })
  },

  cloneWithOrderByRankItems<T extends HasOrderBy>(
    node: T,
    items: ReadonlyArray<OrderByItemNode>,
  ): T {
    return freeze({
      ...node,
      orderByRank: node.orderByRank
        ? OrderByRankNode.cloneWithItems(node.orderByRank, items)
        : OrderByRankNode.create(items),
    })
  },

  cloneWithoutOrderBy<T extends HasOrderBy>(node: T): T {
    return freeze({
      ...node,
      orderBy: undefined,
      orderByRank: undefined,
    })
  },
})
