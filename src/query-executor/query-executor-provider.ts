import { QueryExecutor } from './query-executor.ts'

/**
 * @internal
 * @private
 */
export interface QueryExecutorProvider {
  getExecutor(): QueryExecutor
}
