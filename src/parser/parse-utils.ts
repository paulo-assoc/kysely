import { JoinNode, JoinType } from '../operation-node/join-node.ts';
import { OverNode } from '../operation-node/over-node.ts';
import { SelectQueryNode } from '../operation-node/select-query-node.ts';
import { JoinBuilder } from '../query-builder/join-builder.ts';
import { OverBuilder } from '../query-builder/over-builder.ts';
import { SelectQueryBuilder, createSelectQueryBuilder as newSelectQueryBuilder } from '../query-builder/select-query-builder.ts';
import { createFunctionModule } from '../query-builder/function-module.ts';
import { QueryCreator } from '../query-creator.ts';
import { NOOP_QUERY_EXECUTOR } from '../query-executor/noop-query-executor.ts';
import { createQueryId } from '../util/query-id.ts';
import { parseJoinExpression, parseTableExpression, parseTableExpressionOrList, TableExpression } from './table-parser.ts';

export function createSelectQueryBuilder(): SelectQueryBuilder<any, any, any> {
  return newSelectQueryBuilder({
    queryId: createQueryId(),
    executor: NOOP_QUERY_EXECUTOR,
    queryNode: SelectQueryNode.createFrom(parseTableExpressionOrList([])),
  });
}

export function createQueryCreator(): QueryCreator<any> {
  return new QueryCreator({
    executor: NOOP_QUERY_EXECUTOR,
  });
}

export function createJoinBuilder(joinType: JoinType, table: TableExpression<any, any>): JoinBuilder<any, any> {
  return new JoinBuilder({
    joinNode: JoinNode.create(joinType, parseTableExpression(table)),
  });
}

export function createOverBuilder(): OverBuilder<any, any> {
  return new OverBuilder({
    overNode: OverNode.create(),
  });
}

/**
 * Creates a SelectQueryBuilder pre-populated with the join expression as FROM,
 * plus a `fn` property for aggregate functions, for use in subquery join callbacks.
 */
export function createSubqueryJoinBuilder(from: string): any {
  const fromNode = parseJoinExpression(from);
  const qb = newSelectQueryBuilder({
    queryId: createQueryId(),
    executor: NOOP_QUERY_EXECUTOR,
    queryNode: SelectQueryNode.createFrom([fromNode]),
  });

  // Add `fn` property to the builder instance
  (qb as any).fn = createFunctionModule();

  return qb;
}
