import { freeze } from '../util/object-utils.ts'
import { ColumnNode } from './column-node.ts'
import { OperationNode } from './operation-node.ts'
import { RawNode } from './raw-node.ts'
import { SchemableIdentifierNode } from './schemable-identifier-node.ts'
import { SelectQueryNode } from './select-query-node.ts'

export type CreateViewNodeParams = Omit<
  Partial<CreateViewNode>,
  'kind' | 'name'
>

export interface CreateViewNode extends OperationNode {
  readonly kind: 'CreateViewNode'
  readonly name: SchemableIdentifierNode
  readonly temporary?: boolean
  readonly materialized?: boolean
  readonly orReplace?: boolean
  readonly ifNotExists?: boolean
  readonly columns?: ReadonlyArray<ColumnNode>
  readonly as?: SelectQueryNode | RawNode
}

/**
 * @internal
 */
export const CreateViewNode = freeze({
  is(node: OperationNode): node is CreateViewNode {
    return node.kind === 'CreateViewNode'
  },

  create(name: string): CreateViewNode {
    return freeze({
      kind: 'CreateViewNode',
      name: SchemableIdentifierNode.create(name),
    })
  },

  cloneWith(
    createView: CreateViewNode,
    params: CreateViewNodeParams,
  ): CreateViewNode {
    return freeze({
      ...createView,
      ...params,
    })
  },
})
