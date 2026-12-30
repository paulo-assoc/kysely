import { freeze } from '../util/object-utils.ts';
import { AliasNode } from './alias-node.ts';
import { OperationNode } from './operation-node.ts';
import { ReferenceNode } from './reference-node.ts';
import { SelectAllNode } from './select-all-node.ts';
import { SelectValueNode } from './select-value-node.ts';
import { SimpleReferenceExpressionNode } from './simple-reference-expression-node.ts';
import { TableNode } from './table-node.ts';

type SelectionNodeChild = SimpleReferenceExpressionNode | AliasNode | SelectAllNode | ValueSelectionNode; // New node type for 'value' + expression

// New node type to represent 'value' keyword followed by an expression
export interface ValueSelectionNode extends OperationNode {
  readonly kind: 'ValueSelectionNode';
  readonly value: SelectValueNode;
  readonly expression: SimpleReferenceExpressionNode | AliasNode | OperationNode;
}

export interface SelectionNode extends OperationNode {
  readonly kind: 'SelectionNode';
  readonly selection: SelectionNodeChild;
}

/**
 * @internal
 */
export const SelectionNode = freeze({
  is(node: OperationNode): node is SelectionNode {
    return node.kind === 'SelectionNode';
  },

  create(selection: SelectionNodeChild): SelectionNode {
    return freeze({
      kind: 'SelectionNode',
      selection: selection,
    });
  },

  createSelectAll(): SelectionNode {
    return freeze({
      kind: 'SelectionNode',
      selection: SelectAllNode.create(),
    });
  },

  createSelectAllFromTable(table: TableNode): SelectionNode {
    return freeze({
      kind: 'SelectionNode',
      selection: ReferenceNode.createSelectAll(table),
    });
  },

  createValueSelection(expression: SimpleReferenceExpressionNode | AliasNode | OperationNode): SelectionNode {
    return freeze({
      kind: 'SelectionNode',
      selection: {
        kind: 'ValueSelectionNode',
        value: SelectValueNode.create(),
        expression,
      },
    });
  },
});

/**
 * @internal
 */
export const ValueSelectionNode = freeze({
  is(node: OperationNode): node is ValueSelectionNode {
    return node.kind === 'ValueSelectionNode';
  },

  create(expression: SimpleReferenceExpressionNode | AliasNode | OperationNode): ValueSelectionNode {
    return freeze({
      kind: 'ValueSelectionNode',
      value: SelectValueNode.create(),
      expression,
    });
  },
});
