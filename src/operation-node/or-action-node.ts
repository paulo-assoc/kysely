import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface OrActionNode extends OperationNode {
  readonly kind: 'OrActionNode'
  readonly action: string
}

/**
 * @internal
 */
export const OrActionNode = freeze({
  is(node: OperationNode): node is OrActionNode {
    return node.kind === 'OrActionNode'
  },

  create(action: string): OrActionNode {
    return freeze({
      kind: 'OrActionNode',
      action,
    })
  },
})
