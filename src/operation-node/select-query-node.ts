import { freeze } from '../util/object-utils.ts'
import { FromNode } from './from-node.ts'
import { GroupByItemNode } from './group-by-item-node.ts'
import { GroupByNode } from './group-by-node.ts'
import { HavingNode } from './having-node.ts'
import { JoinNode } from './join-node.ts'
import { LimitNode } from './limit-node.ts'
import { OffsetNode } from './offset-node.ts'
import { OperationNode } from './operation-node.ts'
import { OrderByItemNode } from './order-by-item-node.ts'
import { OrderByNode, OrderByRankNode } from './order-by-node.ts'
import { SelectionNode } from './selection-node.ts'
import { WhereNode } from './where-node.ts'
import { WithNode } from './with-node.ts'
import { SelectModifierNode } from './select-modifier-node.ts'
import { ExplainNode } from './explain-node.ts'
import { SetOperationNode } from './set-operation-node.ts'
import { FetchNode } from './fetch-node.ts'
import { TopNode } from './top-node.ts'
import { QueryNode } from './query-node.ts'

export interface SelectQueryNode extends OperationNode {
  readonly kind: 'SelectQueryNode'
  readonly from?: FromNode
  readonly selections?: ReadonlyArray<SelectionNode>
  readonly distinctOn?: ReadonlyArray<OperationNode>
  readonly joins?: ReadonlyArray<JoinNode>
  readonly groupBy?: GroupByNode
  readonly orderBy?: OrderByNode
  readonly orderByRank?: OrderByRankNode
  readonly where?: WhereNode
  readonly frontModifiers?: ReadonlyArray<SelectModifierNode>
  readonly endModifiers?: ReadonlyArray<SelectModifierNode>
  readonly limit?: LimitNode
  readonly offset?: OffsetNode
  readonly with?: WithNode
  readonly having?: HavingNode
  readonly explain?: ExplainNode
  readonly setOperations?: ReadonlyArray<SetOperationNode>
  readonly fetch?: FetchNode
  readonly top?: TopNode
}

/**
 * @internal
 */
export const SelectQueryNode = freeze({
  is(node: OperationNode): node is SelectQueryNode {
    return node.kind === 'SelectQueryNode'
  },

  create(withNode?: WithNode): SelectQueryNode {
    return freeze({
      kind: 'SelectQueryNode',
      ...(withNode && { with: withNode }),
    })
  },

  createFrom(
    fromItems: ReadonlyArray<OperationNode>,
    withNode?: WithNode,
  ): SelectQueryNode {
    return freeze({
      kind: 'SelectQueryNode',
      from: FromNode.create(fromItems),
      ...(withNode && { with: withNode }),
    })
  },

  cloneWithSelections(
    select: SelectQueryNode,
    selections: ReadonlyArray<SelectionNode>,
  ): SelectQueryNode {
    return freeze({
      ...select,
      selections: select.selections
        ? freeze([...select.selections, ...selections])
        : freeze(selections),
    })
  },

  cloneWithDistinctOn(
    select: SelectQueryNode,
    expressions: ReadonlyArray<OperationNode>,
  ): SelectQueryNode {
    return freeze({
      ...select,
      distinctOn: select.distinctOn
        ? freeze([...select.distinctOn, ...expressions])
        : freeze(expressions),
    })
  },

  cloneWithFrontModifier(
    select: SelectQueryNode,
    modifier: SelectModifierNode,
  ): SelectQueryNode {
    return freeze({
      ...select,
      frontModifiers: select.frontModifiers
        ? freeze([...select.frontModifiers, modifier])
        : freeze([modifier]),
    })
  },

  // TODO: remove in v0.29
  /**
   * @deprecated Use `QueryNode.cloneWithoutOrderBy` instead.
   */
  cloneWithOrderByItems: (
    node: SelectQueryNode,
    items: ReadonlyArray<OrderByItemNode>,
  ) => QueryNode.cloneWithOrderByItems(node, items),

  cloneWithGroupByItems(
    selectNode: SelectQueryNode,
    items: ReadonlyArray<GroupByItemNode>,
  ): SelectQueryNode {
    return freeze({
      ...selectNode,
      groupBy: selectNode.groupBy
        ? GroupByNode.cloneWithItems(selectNode.groupBy, items)
        : GroupByNode.create(items),
    })
  },

  cloneWithLimit(
    selectNode: SelectQueryNode,
    limit: LimitNode,
  ): SelectQueryNode {
    return freeze({
      ...selectNode,
      limit,
    })
  },

  cloneWithOffset(
    selectNode: SelectQueryNode,
    offset: OffsetNode,
  ): SelectQueryNode {
    return freeze({
      ...selectNode,
      offset,
    })
  },

  cloneWithFetch(
    selectNode: SelectQueryNode,
    fetch: FetchNode,
  ): SelectQueryNode {
    return freeze({
      ...selectNode,
      fetch,
    })
  },

  cloneWithHaving(
    selectNode: SelectQueryNode,
    operation: OperationNode,
  ): SelectQueryNode {
    return freeze({
      ...selectNode,
      having: selectNode.having
        ? HavingNode.cloneWithOperation(selectNode.having, 'And', operation)
        : HavingNode.create(operation),
    })
  },

  cloneWithSetOperations(
    selectNode: SelectQueryNode,
    setOperations: ReadonlyArray<SetOperationNode>,
  ): SelectQueryNode {
    return freeze({
      ...selectNode,
      setOperations: selectNode.setOperations
        ? freeze([...selectNode.setOperations, ...setOperations])
        : freeze([...setOperations]),
    })
  },

  cloneWithoutSelections(select: SelectQueryNode): SelectQueryNode {
    return freeze({
      ...select,
      selections: [],
    })
  },

  cloneWithoutLimit(select: SelectQueryNode): SelectQueryNode {
    return freeze({
      ...select,
      limit: undefined,
    })
  },

  cloneWithoutOffset(select: SelectQueryNode): SelectQueryNode {
    return freeze({
      ...select,
      offset: undefined,
    })
  },

  // TODO: remove in v0.29
  /**
   * @deprecated Use `QueryNode.cloneWithoutOrderBy` instead.
   */
  cloneWithoutOrderBy: (node: SelectQueryNode) =>
    QueryNode.cloneWithoutOrderBy(node),

  cloneWithoutGroupBy(select: SelectQueryNode): SelectQueryNode {
    return freeze({
      ...select,
      groupBy: undefined,
    })
  },
})
