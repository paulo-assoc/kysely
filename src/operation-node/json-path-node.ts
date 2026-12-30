import { freeze } from '../util/object-utils.ts'
import { JSONPathLegNode } from './json-path-leg-node.ts'
import { OperationNode } from './operation-node.ts'
import { OperatorNode } from './operator-node.ts'

export interface JSONPathNode extends OperationNode {
  readonly kind: 'JSONPathNode'
  readonly inOperator?: OperatorNode
  readonly pathLegs: ReadonlyArray<JSONPathLegNode>
}

/**
 * @internal
 */
export const JSONPathNode = freeze({
  is(node: OperationNode): node is JSONPathNode {
    return node.kind === 'JSONPathNode'
  },

  create(inOperator?: OperatorNode): JSONPathNode {
    return freeze({
      kind: 'JSONPathNode',
      inOperator,
      pathLegs: freeze([]),
    })
  },

  cloneWithLeg(
    jsonPathNode: JSONPathNode,
    pathLeg: JSONPathLegNode,
  ): JSONPathNode {
    return freeze({
      ...jsonPathNode,
      pathLegs: freeze([...jsonPathNode.pathLegs, pathLeg]),
    })
  },
})
