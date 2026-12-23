import type { FeedOptions } from '@azure/cosmos'
import { CompiledQuery } from '../query-compiler/compiled-query.js'

/**
 * A single connection to the database engine.
 *
 * These are created by an instance of {@link Driver}.
 */
export interface DatabaseConnection {
  executeQuery<R>(
    compiledQuery: CompiledQuery,
    options?: FeedOptions,
  ): Promise<FeedResult<R>>

  executeQueryFeed<R>(
    compiledQuery: CompiledQuery,
    options?: FeedOptions,
  ): Promise<FeedResult<R>>

  streamQuery<R>(
    compiledQuery: CompiledQuery,
    chunkSize?: number,
  ): AsyncIterableIterator<QueryResult<R>>
}

export interface QueryResult<O> {
  readonly rows: O[]
}

export interface FeedResult<O> {
  readonly resources: O[]
  readonly hasMoreResults: boolean
  readonly continuation: string
  readonly continuationToken: string
  readonly queryMetrics: string
  readonly requestCharge: number
  readonly activityId: string
  readonly correlatedActivityId: string
  readonly indexMetrics: string
  readonly diagnostics: unknown
}
