import { freeze } from '../util/object-utils.ts'
import { ColumnUpdateNode } from './column-update-node.ts'
import { OperationNode } from './operation-node.ts'

export type OnDuplicateKeyNodeProps = Omit<OnDuplicateKeyNode, 'kind'>

export interface OnDuplicateKeyNode extends OperationNode {
  readonly kind: 'OnDuplicateKeyNode'
  readonly updates: ReadonlyArray<ColumnUpdateNode>
}

/**
 * @internal
 */
export const OnDuplicateKeyNode = freeze({
  is(node: OperationNode): node is OnDuplicateKeyNode {
    return node.kind === 'OnDuplicateKeyNode'
  },

  create(updates: ReadonlyArray<ColumnUpdateNode>): OnDuplicateKeyNode {
    return freeze({
      kind: 'OnDuplicateKeyNode',
      updates,
    })
  },
})
