import { CompiledQuery } from '../query-compiler/compiled-query.js'
import { Log } from '../util/log.js'
import { performanceNow } from '../util/performance-now.js'
import {
  DatabaseConnection,
  FeedResult,
} from './database-connection.js'
import { Driver } from './driver.js'
import { FeedOptions } from '@azure/cosmos'

/**
 * A small wrapper around {@link Driver} that makes sure the driver is
 * initialized before it is used, only initialized and destroyed
 * once etc.
 */
export class RuntimeDriver implements Driver {
  readonly #driver: Driver
  readonly #log: Log

  #initPromise?: Promise<void>
  #initDone: boolean
  #destroyPromise?: Promise<void>
  #connections = new WeakSet<DatabaseConnection>()

  constructor(driver: Driver, log: Log) {
    this.#initDone = false
    this.#driver = driver
    this.#log = log
  }

  async init(): Promise<void> {
    if (this.#destroyPromise) {
      throw new Error('driver has already been destroyed')
    }

    if (!this.#initPromise) {
      this.#initPromise = this.#driver
        .init()
        .then(() => {
          this.#initDone = true
        })
        .catch((err) => {
          this.#initPromise = undefined
          return Promise.reject(err)
        })
    }

    await this.#initPromise
  }

  async acquireConnection(): Promise<DatabaseConnection> {
    if (this.#destroyPromise) {
      throw new Error('driver has already been destroyed')
    }

    if (!this.#initDone) {
      await this.init()
    }

    const connection = await this.#driver.acquireConnection()

    if (!this.#connections.has(connection)) {
      if (this.#needsLogging()) {
        this.#addLogging(connection)
      }

      this.#connections.add(connection)
    }

    return connection
  }

  async releaseConnection(connection: DatabaseConnection): Promise<void> {
    await this.#driver.releaseConnection(connection)
  }

  async destroy(): Promise<void> {
    if (!this.#initPromise) {
      return
    }

    await this.#initPromise

    if (!this.#destroyPromise) {
      this.#destroyPromise = this.#driver.destroy().catch((err) => {
        this.#destroyPromise = undefined
        return Promise.reject(err)
      })
    }

    await this.#destroyPromise
  }

  #needsLogging(): boolean {
    return (
      this.#log.isLevelEnabled('query') || this.#log.isLevelEnabled('error')
    )
  }

  // This method monkey patches the database connection's executeQuery method
  // by adding logging code around it. Monkey patching is not pretty, but it's
  // the best option in this case.
  #addLogging(connection: DatabaseConnection): void {
    const executeQuery = connection.executeQuery
    const executeQueryFeed = connection.executeQueryFeed
    const dis = this

    connection.executeQuery = async <R>(
      compiledQuery: CompiledQuery,
      options?: FeedOptions,
    ): Promise<FeedResult<R>> => {
      let caughtError: unknown
      const startTime = performanceNow()

      try {
        return await executeQuery.call(
          connection,
          compiledQuery,
          options,
        ) as FeedResult<R>
      } catch (error) {
        caughtError = error
        await dis.#logError(error, compiledQuery, startTime)
        throw error
      } finally {
        if (!caughtError) {
          await dis.#logQuery(compiledQuery, startTime)
        }
      }
    }

    connection.executeQueryFeed = async <R>(
      compiledQuery: CompiledQuery,
      options?: FeedOptions,
    ): Promise<FeedResult<R>> => {
      let caughtError: unknown
      const startTime = performanceNow()

      try {
        return await executeQueryFeed.call(
          connection,
          compiledQuery,
          options,
        ) as FeedResult<R>
      } catch (error) {
        caughtError = error
        await dis.#logError(error, compiledQuery, startTime)
        throw error
      } finally {
        if (!caughtError) {
          await dis.#logQuery(compiledQuery, startTime)
        }
      }
    }
  }

  async #logError(
    error: unknown,
    compiledQuery: CompiledQuery,
    startTime: number,
  ): Promise<void> {
    await this.#log.error(() => ({
      level: 'error',
      error,
      query: compiledQuery,
      queryDurationMillis: this.#calculateDurationMillis(startTime),
    }))
  }

  async #logQuery(
    compiledQuery: CompiledQuery,
    startTime: number,
  ): Promise<void> {
    await this.#log.query(() => ({
      level: 'query',
      query: compiledQuery,
      queryDurationMillis: this.#calculateDurationMillis(startTime),
    }))
  }

  #calculateDurationMillis(startTime: number): number {
    return performanceNow() - startTime
  }
}
