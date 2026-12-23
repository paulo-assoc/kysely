import { RawNode } from '../operation-node/raw-node.js'
import { SelectQueryNode } from '../operation-node/select-query-node.js'
import { QueryId } from '../util/query-id.js'
import { CompiledQuery } from './compiled-query.js'

export type RootOperationNode = SelectQueryNode | RawNode

/**
 * Compiles a Cosmos DB for NoSQL SELECT operation into a query string.
 */
export interface QueryCompiler {
  compileQuery(node: RootOperationNode, queryId: QueryId): CompiledQuery
}
