import { isFunction, isObject } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface OperationNodeSource {
  toOperationNode(): OperationNode
}

export function isOperationNodeSource(
  obj: unknown,
): obj is OperationNodeSource {
  return isObject(obj) && isFunction(obj.toOperationNode)
}
