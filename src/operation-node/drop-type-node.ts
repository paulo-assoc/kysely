import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'
import { SchemableIdentifierNode } from './schemable-identifier-node.ts'

export type DropTypeNodeParams = Omit<Partial<DropTypeNode>, 'kind' | 'name'>

export interface DropTypeNode extends OperationNode {
  readonly kind: 'DropTypeNode'
  readonly name: SchemableIdentifierNode
  readonly ifExists?: boolean
}

/**
 * @internal
 */
export const DropTypeNode = freeze({
  is(node: OperationNode): node is DropTypeNode {
    return node.kind === 'DropTypeNode'
  },

  create(name: SchemableIdentifierNode): DropTypeNode {
    return freeze({
      kind: 'DropTypeNode',
      name,
    })
  },

  cloneWith(dropType: DropTypeNode, params: DropTypeNodeParams): DropTypeNode {
    return freeze({
      ...dropType,
      ...params,
    })
  },
})
