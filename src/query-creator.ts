import { SelectQueryNode } from './operation-node/select-query-node.js'
import {
  SelectArg,
  SelectCallback,
  SelectExpression,
  Selection,
  parseSelectArg,
} from './parser/select-parser.js'
import { SelectFrom } from './parser/select-from-parser.js'
import {
  TableExpressionOrList,
  parseTableExpressionOrList,
} from './parser/table-parser.js'
import {
  SelectQueryBuilder,
  createSelectQueryBuilder,
} from './query-builder/select-query-builder.js'
import { QueryExecutor } from './query-executor/query-executor.js'
import { freeze } from './util/object-utils.js'
import { createQueryId } from './util/query-id.js'

/**
 * Creates type-safe Cosmos DB for NoSQL SELECT queries.
 */
export class QueryCreator<DB> {
  readonly #props: QueryCreatorProps

  constructor(props: QueryCreatorProps) {
    this.#props = freeze(props)
  }

  selectFrom<TE extends TableExpressionOrList<DB, never>>(
    from: TE,
  ): SelectFrom<DB, never, TE> {
    return createSelectQueryBuilder({
      queryId: createQueryId(),
      executor: this.#props.executor,
      queryNode: SelectQueryNode.createFrom(
        parseTableExpressionOrList(
          from as TableExpressionOrList<any, any>,
        ),
      ),
    }) as SelectFrom<DB, never, TE>
  }

  selectNoFrom<SE extends SelectExpression<DB, never>>(
    selections: ReadonlyArray<SE>,
  ): SelectQueryBuilder<DB, never, Selection<DB, never, SE>>

  selectNoFrom<CB extends SelectCallback<DB, never>>(
    callback: CB,
  ): SelectQueryBuilder<DB, never, CallbackSelection<DB, never, CB>>

  selectNoFrom<SE extends SelectExpression<DB, never>>(
    selection: SE,
  ): SelectQueryBuilder<DB, never, Selection<DB, never, SE>>

  selectNoFrom<SE extends SelectExpression<DB, never>>(
    selection: SelectArg<DB, never, SE>,
  ): SelectQueryBuilder<DB, never, Selection<DB, never, SE>> {
    return createSelectQueryBuilder({
      queryId: createQueryId(),
      executor: this.#props.executor,
      queryNode: SelectQueryNode.cloneWithSelections(
        SelectQueryNode.create(),
        parseSelectArg(selection as any),
      ),
    })
  }
}

import type { CallbackSelection } from './parser/select-parser.js'

export interface QueryCreatorProps {
  readonly executor: QueryExecutor
}
