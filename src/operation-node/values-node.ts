import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'
import { PrimitiveValueListNode } from './primitive-value-list-node.ts'
import { ValueListNode } from './value-list-node.ts'

export type ValuesItemNode = ValueListNode | PrimitiveValueListNode

export interface ValuesNode extends OperationNode {
  readonly kind: 'ValuesNode'
  readonly values: ReadonlyArray<ValuesItemNode>
}

/**
 * @internal
 */
export const ValuesNode = freeze({
  is(node: OperationNode): node is ValuesNode {
    return node.kind === 'ValuesNode'
  },

  create(values: ReadonlyArray<ValuesItemNode>): ValuesNode {
    return freeze({
      kind: 'ValuesNode',
      values: freeze(values),
    })
  },
})
