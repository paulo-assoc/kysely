import { AliasableExpression } from '../expression/expression.ts'
import { SelectQueryNode } from '../operation-node/select-query-node.ts'

export interface SelectQueryBuilderExpression<O>
  extends AliasableExpression<O> {
  get isSelectQueryBuilder(): true
  toOperationNode(): SelectQueryNode
}
