import { Expression } from '../expression/expression.ts'
import { isOperationNodeSource } from '../operation-node/operation-node-source.ts'
import { OperationNode } from '../operation-node/operation-node.ts'
import { ValueNode } from '../operation-node/value-node.ts'

export type DefaultValueExpression = unknown | Expression<unknown>

export function parseDefaultValueExpression(
  value: DefaultValueExpression,
): OperationNode {
  return isOperationNodeSource(value)
    ? value.toOperationNode()
    : ValueNode.createImmediate(value)
}
