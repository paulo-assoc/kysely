import { Expression } from '../expression/expression.ts'
import {
  ColumnDataType,
  DataTypeNode,
  isColumnDataType,
} from '../operation-node/data-type-node.ts'
import { isOperationNodeSource } from '../operation-node/operation-node-source.ts'
import { OperationNode } from '../operation-node/operation-node.ts'

export type DataTypeExpression = ColumnDataType | Expression<any>

export function parseDataTypeExpression(
  dataType: DataTypeExpression,
): OperationNode {
  if (isOperationNodeSource(dataType)) {
    return dataType.toOperationNode()
  }

  if (isColumnDataType(dataType)) {
    return DataTypeNode.create(dataType)
  }

  throw new Error(`invalid column data type ${JSON.stringify(dataType)}`)
}
