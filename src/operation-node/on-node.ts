import { freeze } from '../util/object-utils.ts'
import { AndNode } from './and-node.ts'
import { OperationNode } from './operation-node.ts'
import { OrNode } from './or-node.ts'

export interface OnNode extends OperationNode {
  readonly kind: 'OnNode'
  readonly on: OperationNode
}

/**
 * @internal
 */
export const OnNode = freeze({
  is(node: OperationNode): node is OnNode {
    return node.kind === 'OnNode'
  },

  create(filter: OperationNode): OnNode {
    return freeze({
      kind: 'OnNode',
      on: filter,
    })
  },

  cloneWithOperation(
    onNode: OnNode,
    operator: 'And' | 'Or',
    operation: OperationNode,
  ): OnNode {
    return freeze({
      ...onNode,
      on:
        operator === 'And'
          ? AndNode.create(onNode.on, operation)
          : OrNode.create(onNode.on, operation),
    })
  },
})
