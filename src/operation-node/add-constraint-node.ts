import { OperationNode } from './operation-node.ts'
import { freeze } from '../util/object-utils.ts'
import { ConstraintNode } from './constraint-node.ts'

export interface AddConstraintNode extends OperationNode {
  readonly kind: 'AddConstraintNode'
  readonly constraint: ConstraintNode
}

/**
 * @internal
 */
export const AddConstraintNode = freeze({
  is(node: OperationNode): node is AddConstraintNode {
    return node.kind === 'AddConstraintNode'
  },

  create(constraint: ConstraintNode): AddConstraintNode {
    return freeze({
      kind: 'AddConstraintNode',
      constraint,
    })
  },
})
