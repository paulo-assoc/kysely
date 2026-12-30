import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface DefaultInsertValueNode extends OperationNode {
  readonly kind: 'DefaultInsertValueNode'
}

/**
 * @internal
 */
export const DefaultInsertValueNode = freeze({
  is(node: OperationNode): node is DefaultInsertValueNode {
    return node.kind === 'DefaultInsertValueNode'
  },

  create(): DefaultInsertValueNode {
    return freeze({
      kind: 'DefaultInsertValueNode',
    })
  },
})
