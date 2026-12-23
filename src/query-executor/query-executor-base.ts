import { ConnectionProvider } from '../driver/connection-provider.js'
import { DatabaseConnection, FeedResult } from '../driver/database-connection.js'
import { CompiledQuery } from '../query-compiler/compiled-query.js'
import { RootOperationNode } from '../query-compiler/query-compiler.js'
import { KyselyPlugin } from '../plugin/kysely-plugin.js'
import { freeze } from '../util/object-utils.js'
import { QueryId } from '../util/query-id.js'
import { QueryExecutor } from './query-executor.js'
import { FeedOptions } from '@azure/cosmos'
import { UnknownRow } from '../util/type-utils.js'
import { provideControlledConnection } from '../util/provide-controlled-connection.js'
import { QueryResult } from '../driver/database-connection.js'

const NO_PLUGINS: ReadonlyArray<KyselyPlugin> = freeze([])

export abstract class QueryExecutorBase implements QueryExecutor {
  readonly #plugins: ReadonlyArray<KyselyPlugin>

  constructor(plugins: ReadonlyArray<KyselyPlugin> = NO_PLUGINS) {
    this.#plugins = plugins
  }

  get plugins(): ReadonlyArray<KyselyPlugin> {
    return this.#plugins
  }

  transformQuery<T extends RootOperationNode>(node: T, queryId: QueryId): T {
    for (const plugin of this.#plugins) {
      const transformedNode = plugin.transformQuery({ node, queryId })

      // We need to do a runtime check here. There is no good way
      // to write types that enforce this constraint.
      if (transformedNode.kind === node.kind) {
        node = transformedNode as T
      } else {
        throw new Error(
          [
            `KyselyPlugin.transformQuery must return a node`,
            `of the same kind that was given to it.`,
            `The plugin was given a ${node.kind}`,
            `but it returned a ${transformedNode.kind}`,
          ].join(' '),
        )
      }
    }

    return node
  }

  abstract compileQuery(
    node: RootOperationNode,
    queryId: QueryId,
  ): CompiledQuery

  abstract provideConnection<T>(
    consumer: (connection: DatabaseConnection) => Promise<T>,
  ): Promise<T>

  async executeQuery<R>(
    compiledQuery: CompiledQuery,
    queryId: QueryId,
    options?: FeedOptions,
  ): Promise<FeedResult<R>> {
    return await this.provideConnection(async (connection) => {
      const result = await connection.executeQuery<R>(compiledQuery, options)

      return this.#transformResult(result, queryId)
    })
  }

  async executeQueryFeed<R>(
    compiledQuery: CompiledQuery,
    queryId: QueryId,
    options?: FeedOptions,
  ): Promise<FeedResult<R>> {
    return await this.provideConnection(async (connection) => {
      const result = await connection.executeQueryFeed<R>(
        compiledQuery,
        options,
      )

      return this.#transformResult(result, queryId)
    })
  }

  async *stream<R>(
    compiledQuery: CompiledQuery<R>,
    chunkSize: number,
    _queryId: QueryId,
  ): AsyncIterableIterator<QueryResult<R>> {
    const { connection, release } = await provideControlledConnection(this)

    try {
      for await (const result of connection.streamQuery<R>(
        compiledQuery,
        chunkSize,
      )) {
        yield result
      }
    } finally {
      release()
    }
  }

  abstract withConnectionProvider(
    connectionProvider: ConnectionProvider,
  ): QueryExecutorBase

  abstract withPlugin(plugin: KyselyPlugin): QueryExecutorBase
  abstract withPlugins(plugin: ReadonlyArray<KyselyPlugin>): QueryExecutorBase
  abstract withPluginAtFront(plugin: KyselyPlugin): QueryExecutorBase
  abstract withoutPlugins(): QueryExecutorBase

  async #transformResult<R>(
    result: FeedResult<R>,
    queryId: QueryId,
  ): Promise<FeedResult<R>> {
    for (const plugin of this.#plugins) {
      result = (await plugin.transformResult({
        result: result as FeedResult<UnknownRow>,
        queryId,
      })) as FeedResult<R>
    }

    return result
  }
}
