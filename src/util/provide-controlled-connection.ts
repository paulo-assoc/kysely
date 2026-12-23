import { ConnectionProvider } from '../driver/connection-provider.js'
import { DatabaseConnection } from '../driver/database-connection.js'
import { Deferred } from './deferred.js'
import { freeze } from './object-utils.js'

export interface ControlledConnection {
  readonly connection: DatabaseConnection
  readonly release: () => void
}

export async function provideControlledConnection(
  connectionProvider: ConnectionProvider,
): Promise<ControlledConnection> {
  const connectionDefer = new Deferred<DatabaseConnection>()
  const connectionReleaseDefer = new Deferred<void>()

  connectionProvider
    .provideConnection(async (connection) => {
      connectionDefer.resolve(connection)
      return await connectionReleaseDefer.promise
    })
    .catch((error) => connectionDefer.reject(error))

  return freeze({
    connection: await connectionDefer.promise,
    release: connectionReleaseDefer.resolve,
  })
}
