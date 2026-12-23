import { CosmosDiagnostics } from '@azure/cosmos'
import {
  DatabaseConnection,
  FeedResult,
  QueryResult,
} from './database-connection.js'
import { Driver } from './driver.js'

/**
 * A driver that does absolutely nothing.
 *
 * You can use this to create Kysely instances solely for building queries
 *
 * You can use it with a Cosmos DB for NoSQL dialect's adapter, introspector,
 * and query compiler to build and compile queries without executing them.
 * Trying to execute a query with this driver throws an error.
 *
 * ```ts
 * const { sql } = db.selectFrom('person').selectAll().compile()
 * console.log(sql)
 * ```
 */
export class DummyDriver implements Driver {
  async init(): Promise<void> {
    // Nothing to do here.
  }

  async acquireConnection(): Promise<DatabaseConnection> {
    return new DummyConnection()
  }

  async beginTransaction(): Promise<void> {
    // Nothing to do here.
  }

  async commitTransaction(): Promise<void> {
    // Nothing to do here.
  }

  async rollbackTransaction(): Promise<void> {
    // Nothing to do here.
  }

  async releaseConnection(): Promise<void> {
    // Nothing to do here.
  }

  async destroy(): Promise<void> {
    // Nothing to do here.
  }

  async releaseSavepoint(): Promise<void> {
    // Nothing to do here.
  }

  async rollbackToSavepoint(): Promise<void> {
    // Nothing to do here.
  }

  async savepoint(): Promise<void> {
    // Nothing to do here.
  }
}

class DummyConnection implements DatabaseConnection {
  // async executeQuery<R>(): Promise<QueryResult<R>> {
  //   return {
  //     rows: [],
  //   }
  // }

  async executeQuery<R>(): Promise<FeedResult<R>> {
    return new FeedResult<R>([], {}, false, {} as any)
  }

  async executeQueryFeed<R>(): Promise<FeedResult<R>> {
    return new FeedResult<R>([], {}, false, new CosmosDiagnostics())
  }

  async *streamQuery<R>(): AsyncIterableIterator<QueryResult<R>> {
    // Nothing to do here.
  }
}
