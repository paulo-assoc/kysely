import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'
import { SchemableIdentifierNode } from './schemable-identifier-node.ts'
import { ValueListNode } from './value-list-node.ts'
import { ValueNode } from './value-node.ts'

export type CreateTypeNodeParams = Omit<Partial<CreateTypeNode>, 'kind'>

export interface CreateTypeNode extends OperationNode {
  readonly kind: 'CreateTypeNode'
  readonly name: SchemableIdentifierNode
  readonly enum?: ValueListNode
}

/**
 * @internal
 */
export const CreateTypeNode = freeze({
  is(node: OperationNode): node is CreateTypeNode {
    return node.kind === 'CreateTypeNode'
  },

  create(name: SchemableIdentifierNode): CreateTypeNode {
    return freeze({
      kind: 'CreateTypeNode',
      name,
    })
  },

  cloneWithEnum(
    createType: CreateTypeNode,
    values: readonly string[],
  ): CreateTypeNode {
    return freeze({
      ...createType,
      enum: ValueListNode.create(values.map(ValueNode.createImmediate)),
    })
  },
})
