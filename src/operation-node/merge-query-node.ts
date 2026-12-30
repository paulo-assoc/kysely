import { freeze } from '../util/object-utils.ts'
import { AliasNode } from './alias-node.ts'
import { JoinNode } from './join-node.ts'
import { OperationNode } from './operation-node.ts'
import { OutputNode } from './output-node.ts'
import { ReturningNode } from './returning-node.ts'
import { TableNode } from './table-node.ts'
import { TopNode } from './top-node.ts'
import { WhenNode } from './when-node.ts'
import { WithNode } from './with-node.ts'

export interface MergeQueryNode extends OperationNode {
  readonly kind: 'MergeQueryNode'
  readonly into: TableNode | AliasNode
  readonly using?: JoinNode
  readonly whens?: ReadonlyArray<WhenNode>
  readonly with?: WithNode
  readonly top?: TopNode
  readonly returning?: ReturningNode
  readonly output?: OutputNode
  readonly endModifiers?: ReadonlyArray<OperationNode>
}

/**
 * @internal
 */
export const MergeQueryNode = freeze({
  is(node: OperationNode): node is MergeQueryNode {
    return node.kind === 'MergeQueryNode'
  },

  create(into: TableNode | AliasNode, withNode?: WithNode): MergeQueryNode {
    return freeze({
      kind: 'MergeQueryNode',
      into,
      ...(withNode && { with: withNode }),
    })
  },

  cloneWithUsing(mergeNode: MergeQueryNode, using: JoinNode): MergeQueryNode {
    return freeze({
      ...mergeNode,
      using,
    })
  },

  cloneWithWhen(mergeNode: MergeQueryNode, when: WhenNode): MergeQueryNode {
    return freeze({
      ...mergeNode,
      whens: mergeNode.whens
        ? freeze([...mergeNode.whens, when])
        : freeze([when]),
    })
  },

  cloneWithThen(
    mergeNode: MergeQueryNode,
    then: OperationNode,
  ): MergeQueryNode {
    return freeze({
      ...mergeNode,
      whens: mergeNode.whens
        ? freeze([
            ...mergeNode.whens.slice(0, -1),
            WhenNode.cloneWithResult(
              mergeNode.whens[mergeNode.whens.length - 1],
              then,
            ),
          ])
        : undefined,
    })
  },
})
