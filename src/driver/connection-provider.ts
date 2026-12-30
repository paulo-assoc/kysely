import { DatabaseConnection } from './database-connection.ts'

export interface ConnectionProvider {
  /**
   * Provides a connection for the callback and takes care of disposing
   * the connection after the callback has been run.
   */
  provideConnection<T>(
    consumer: (connection: DatabaseConnection) => Promise<T>,
  ): Promise<T>
}
