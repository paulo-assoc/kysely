import { DatabaseConnection } from './database-connection.ts'
import { ConnectionProvider } from './connection-provider.ts'
import { Driver } from './driver.ts'

export class DefaultConnectionProvider implements ConnectionProvider {
  readonly #driver: Driver

  constructor(driver: Driver) {
    this.#driver = driver
  }

  async provideConnection<T>(
    consumer: (connection: DatabaseConnection) => Promise<T>,
  ): Promise<T> {
    const connection = await this.#driver.acquireConnection()

    try {
      return await consumer(connection)
    } finally {
      await this.#driver.releaseConnection(connection)
    }
  }
}
