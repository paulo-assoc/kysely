import { DynamicReferenceBuilder } from '../dynamic/dynamic-reference-builder.ts';
import { PartitionByItemNode } from '../operation-node/partition-by-item-node.ts';
import { SimpleReferenceExpressionNode } from '../operation-node/simple-reference-expression-node.ts';
import { parseReferenceExpressionOrList, AnyReference } from './reference-parser.ts';

export type PartitionByExpression<DB, TB extends keyof DB> = AnyReference<DB, TB> | DynamicReferenceBuilder<any>;

export type PartitionByExpressionOrList<DB, TB extends keyof DB> = ReadonlyArray<PartitionByExpression<DB, TB>> | PartitionByExpression<DB, TB>;

export function parsePartitionBy(partitionBy: PartitionByExpressionOrList<any, any>): PartitionByItemNode[] {
  return (parseReferenceExpressionOrList(partitionBy) as SimpleReferenceExpressionNode[]).map(PartitionByItemNode.create);
}
