import { ExpressionWrapper } from '../expression/expression-wrapper.ts'
import { Expression } from '../expression/expression.ts'
import { AliasNode } from '../operation-node/alias-node.ts'
import { ColumnNode } from '../operation-node/column-node.ts'
import { IdentifierNode } from '../operation-node/identifier-node.ts'
import { ReferenceNode } from '../operation-node/reference-node.ts'
import { SelectQueryNode } from '../operation-node/select-query-node.ts'
import { TableNode } from '../operation-node/table-node.ts'
import { ValueNode } from '../operation-node/value-node.ts'

export function getJsonObjectArgs(
  node: SelectQueryNode,
  table: string,
): Expression<unknown>[] {
  const args: Expression<unknown>[] = []

  for (const { selection: s } of node.selections ?? []) {
    if (ReferenceNode.is(s) && ColumnNode.is(s.column)) {
      args.push(
        colName(s.column.column.name),
        colRef(table, s.column.column.name),
      )
    } else if (ColumnNode.is(s)) {
      args.push(colName(s.column.name), colRef(table, s.column.name))
    } else if (AliasNode.is(s) && IdentifierNode.is(s.alias)) {
      args.push(colName(s.alias.name), colRef(table, s.alias.name))
    } else {
      throw new Error(`can't extract column names from the select query node`)
    }
  }

  return args
}

function colName(col: string): Expression<unknown> {
  return new ExpressionWrapper(ValueNode.createImmediate(col))
}

function colRef(table: string, col: string): Expression<unknown> {
  return new ExpressionWrapper(
    ReferenceNode.create(ColumnNode.create(col), TableNode.create(table)),
  )
}
