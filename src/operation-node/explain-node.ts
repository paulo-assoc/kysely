import { freeze } from '../util/object-utils.ts'
import { OperationNode } from './operation-node.ts'

export interface ExplainNode extends OperationNode {
  readonly kind: 'ExplainNode'
  readonly format?: ExplainFormat
  readonly options?: OperationNode
}

type ExplainFormat = 'json' | 'tree' | 'yaml'

/**
 * @internal
 */
export const ExplainNode = freeze({
  is(node: OperationNode): node is ExplainNode {
    return node.kind === 'ExplainNode'
  },

  create(format?: ExplainFormat, options?: OperationNode): ExplainNode {
    return freeze({
      kind: 'ExplainNode',
      format,
      options,
    })
  },
})
