import { freeze } from '../util/object-utils.ts'
import { JSONOperatorChainNode } from './json-operator-chain-node.ts'
import { JSONPathNode } from './json-path-node.ts'
import { OperationNode } from './operation-node.ts'
import { ReferenceNode } from './reference-node.ts'

export interface JSONReferenceNode extends OperationNode {
  readonly kind: 'JSONReferenceNode'
  readonly reference: ReferenceNode
  readonly traversal: JSONPathNode | JSONOperatorChainNode
}

/**
 * @internal
 */
export const JSONReferenceNode = freeze({
  is(node: OperationNode): node is JSONReferenceNode {
    return node.kind === 'JSONReferenceNode'
  },

  create(
    reference: ReferenceNode,
    traversal: JSONPathNode | JSONOperatorChainNode,
  ): JSONReferenceNode {
    return freeze({
      kind: 'JSONReferenceNode',
      reference,
      traversal,
    })
  },

  cloneWithTraversal(
    node: JSONReferenceNode,
    traversal: JSONPathNode | JSONOperatorChainNode,
  ): JSONReferenceNode {
    return freeze({
      ...node,
      traversal,
    })
  },
})
