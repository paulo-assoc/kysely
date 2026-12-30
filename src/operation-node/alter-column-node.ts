import { OperationNode } from './operation-node.ts'
import { freeze } from '../util/object-utils.ts'
import { ColumnNode } from './column-node.ts'
import { RawNode } from './raw-node.ts'

export type AlterColumnNodeProps = Omit<AlterColumnNode, 'kind' | 'column'>

export interface AlterColumnNode extends OperationNode {
  readonly kind: 'AlterColumnNode'
  readonly column: ColumnNode
  readonly dataType?: OperationNode
  readonly dataTypeExpression?: RawNode
  readonly setDefault?: OperationNode
  readonly dropDefault?: true
  readonly setNotNull?: true
  readonly dropNotNull?: true
}

/**
 * @internal
 */
export const AlterColumnNode = freeze({
  is(node: OperationNode): node is AlterColumnNode {
    return node.kind === 'AlterColumnNode'
  },

  create<T extends keyof AlterColumnNodeProps>(
    column: string,
    prop: T,
    value: Required<AlterColumnNodeProps>[T],
  ): AlterColumnNode {
    return freeze({
      kind: 'AlterColumnNode',
      column: ColumnNode.create(column),
      [prop]: value,
    })
  },
})
