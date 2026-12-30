import { freeze } from '../util/object-utils.ts'
import { ColumnNode } from './column-node.ts'
import { IdentifierNode } from './identifier-node.ts'
import { OperationNode } from './operation-node.ts'

export interface UniqueConstraintNode extends OperationNode {
  readonly kind: 'UniqueConstraintNode'
  readonly columns: ReadonlyArray<ColumnNode>
  readonly name?: IdentifierNode
  readonly nullsNotDistinct?: boolean
  readonly deferrable?: boolean
  readonly initiallyDeferred?: boolean
}

export type UniqueConstraintNodeProps = Omit<
  Partial<UniqueConstraintNode>,
  'kind'
>

/**
 * @internal
 */
export const UniqueConstraintNode = freeze({
  is(node: OperationNode): node is UniqueConstraintNode {
    return node.kind === 'UniqueConstraintNode'
  },

  create(
    columns: string[],
    constraintName?: string,
    nullsNotDistinct?: boolean,
  ): UniqueConstraintNode {
    return freeze({
      kind: 'UniqueConstraintNode',
      columns: freeze(columns.map(ColumnNode.create)),
      name: constraintName ? IdentifierNode.create(constraintName) : undefined,
      nullsNotDistinct,
    })
  },

  cloneWith(
    node: UniqueConstraintNode,
    props: UniqueConstraintNodeProps,
  ): UniqueConstraintNode {
    return freeze({
      ...node,
      ...props,
    })
  },
})
