import { RawNode } from '../operation-node/raw-node.ts'
import { SelectQueryNode } from '../operation-node/select-query-node.ts'
import { QueryId } from '../util/query-id.ts'
import { CompiledQuery } from './compiled-query.ts'

export type RootOperationNode = SelectQueryNode | RawNode

/**
 * Compiles a Cosmos DB for NoSQL SELECT operation into a query string.
 */
export interface QueryCompiler {
  compileQuery(node: RootOperationNode, queryId: QueryId): CompiledQuery
}
