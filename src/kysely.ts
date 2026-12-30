import { Dialect } from './dialect/dialect.ts'
import { DefaultConnectionProvider } from './driver/default-connection-provider.ts'
import { RuntimeDriver } from './driver/runtime-driver.ts'
import { KyselyPlugin } from './plugin/kysely-plugin.ts'
import { QueryCreator, QueryCreatorProps } from './query-creator.ts'
import {
  createFunctionModule,
  FunctionModule,
} from './query-builder/function-module.ts'
import { DynamicModule } from './dynamic/dynamic.ts'
import { DefaultQueryExecutor } from './query-executor/default-query-executor.ts'
import { QueryExecutor } from './query-executor/query-executor.ts'
import { QueryExecutorProvider } from './query-executor/query-executor-provider.ts'
import { Log, LogConfig } from './util/log.ts'

/**
 * Type-safe query builder for Azure Cosmos DB for NoSQL.
 */
export class Kysely<DB>
  extends QueryCreator<DB>
  implements QueryExecutorProvider, AsyncDisposable
{
  readonly #driver: RuntimeDriver
  readonly #executor: QueryExecutor

  constructor(config: KyselyConfig) {
    const driver = config.dialect.createDriver()
    const runtimeDriver = new RuntimeDriver(driver, new Log(config.log ?? []))
    const executor = new DefaultQueryExecutor(
      config.dialect.createQueryCompiler(),
      new DefaultConnectionProvider(runtimeDriver),
      config.plugins ?? [],
    )

    super({ executor } satisfies QueryCreatorProps)
    this.#driver = runtimeDriver
    this.#executor = executor
  }

  get dynamic(): DynamicModule {
    return new DynamicModule()
  }

  get fn(): FunctionModule<DB, keyof DB> {
    return createFunctionModule()
  }

  getExecutor(): QueryExecutor {
    return this.#executor
  }

  async destroy(): Promise<void> {
    await this.#driver.destroy()
  }

  async [Symbol.asyncDispose](): Promise<void> {
    await this.destroy()
  }
}

export interface KyselyConfig {
  readonly dialect: Dialect
  readonly plugins?: KyselyPlugin[]
  readonly log?: LogConfig
}
