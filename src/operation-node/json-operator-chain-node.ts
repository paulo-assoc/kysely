import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'
import { OperatorNode } from './operator-node.ts'
import { ValueNode } from './value-node.ts'

export interface JSONOperatorChainNode extends OperationNode {
  readonly kind: 'JSONOperatorChainNode'
  readonly operator: OperatorNode
  readonly values: readonly ValueNode[]
}

/**
 * @internal
 */
export const JSONOperatorChainNode = freeze({
  is(node: OperationNode): node is JSONOperatorChainNode {
    return node.kind === 'JSONOperatorChainNode'
  },

  create(operator: OperatorNode): JSONOperatorChainNode {
    return freeze({
      kind: 'JSONOperatorChainNode',
      operator,
      values: freeze([]),
    })
  },

  cloneWithValue(
    node: JSONOperatorChainNode,
    value: ValueNode,
  ): JSONOperatorChainNode {
    return freeze({
      ...node,
      values: freeze([...node.values, value]),
    })
  },
})
