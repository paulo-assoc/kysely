import { freeze } from '../util/object-utils.ts'
import { CommonTableExpressionNameNode } from './common-table-expression-name-node.ts'
import { OperationNode } from './operation-node.ts'

type CommonTableExpressionNodeProps = Pick<
  CommonTableExpressionNode,
  'materialized'
>

export interface CommonTableExpressionNode extends OperationNode {
  readonly kind: 'CommonTableExpressionNode'
  readonly name: CommonTableExpressionNameNode
  readonly materialized?: boolean
  readonly expression: OperationNode
}

/**
 * @internal
 */
export const CommonTableExpressionNode = freeze({
  is(node: OperationNode): node is CommonTableExpressionNode {
    return node.kind === 'CommonTableExpressionNode'
  },

  create(
    name: CommonTableExpressionNameNode,
    expression: OperationNode,
  ): CommonTableExpressionNode {
    return freeze({
      kind: 'CommonTableExpressionNode',
      name,
      expression,
    })
  },

  cloneWith(
    node: CommonTableExpressionNode,
    props: CommonTableExpressionNodeProps,
  ): CommonTableExpressionNode {
    return freeze({
      ...node,
      ...props,
    })
  },
})
