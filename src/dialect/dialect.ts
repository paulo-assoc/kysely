import { Driver } from '../driver/driver.js'
import { QueryCompiler } from '../query-compiler/query-compiler.js'

/**
 * A Dialect is the glue between Kysely and the underlying database engine.
 *
 * Use the Cosmos DB for NoSQL dialect implementation with the
 * {@link KyselyConfig.dialect} property.
 */
export interface Dialect {
  /**
   * Creates a driver for the dialect.
   */
  createDriver(): Driver

  /**
   * Creates a query compiler for the dialect.
   */
  createQueryCompiler(): QueryCompiler

}
