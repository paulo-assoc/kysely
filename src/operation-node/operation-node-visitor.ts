import { AliasNode } from '../operation-node/alias-node.ts'
import { ColumnNode } from '../operation-node/column-node.ts'
import { IdentifierNode } from '../operation-node/identifier-node.ts'
import {
  OperationNode,
  OperationNodeKind,
} from '../operation-node/operation-node.ts'
import { ReferenceNode } from '../operation-node/reference-node.ts'
import { SelectAllNode } from '../operation-node/select-all-node.ts'
import {
  SelectionNode,
  ValueSelectionNode,
} from '../operation-node/selection-node.ts'
import { TableNode } from '../operation-node/table-node.ts'
import { AndNode } from './and-node.ts'
import { JoinNode } from './join-node.ts'
import { OrNode } from './or-node.ts'
import { ParensNode } from './parens-node.ts'
import { PrimitiveValueListNode } from './primitive-value-list-node.ts'
import { RawNode } from './raw-node.ts'
import { SelectQueryNode } from './select-query-node.ts'
import { ValueListNode } from './value-list-node.ts'
import { ValueNode } from './value-node.ts'
import { OperatorNode } from './operator-node.ts'
import { FromNode } from './from-node.ts'
import { WhereNode } from './where-node.ts'
import { InsertQueryNode } from './insert-query-node.ts'
import { DeleteQueryNode } from './delete-query-node.ts'
import { ReturningNode } from './returning-node.ts'
import { CreateTableNode } from './create-table-node.ts'
import { AddColumnNode } from './add-column-node.ts'
import { DropTableNode } from './drop-table-node.ts'
import { DataTypeNode } from './data-type-node.ts'
import { OrderByNode, OrderByRankNode } from './order-by-node.ts'
import { OrderByItemNode } from './order-by-item-node.ts'
import { GroupByNode } from './group-by-node.ts'
import { GroupByItemNode } from './group-by-item-node.ts'
import { UpdateQueryNode } from './update-query-node.ts'
import { ColumnUpdateNode } from './column-update-node.ts'
import { LimitNode } from './limit-node.ts'
import { OffsetNode } from './offset-node.ts'
import { OnConflictNode } from './on-conflict-node.ts'
import { CreateIndexNode } from './create-index-node.ts'
import { ListNode } from './list-node.ts'
import { DropIndexNode } from './drop-index-node.ts'
import { PrimaryKeyConstraintNode } from './primary-key-constraint-node.ts'
import { UniqueConstraintNode } from './unique-constraint-node.ts'
import { ReferencesNode } from './references-node.ts'
import { CheckConstraintNode } from './check-constraint-node.ts'
import { WithNode } from './with-node.ts'
import { CommonTableExpressionNode } from './common-table-expression-node.ts'
import { CommonTableExpressionNameNode } from './common-table-expression-name-node.ts'
import { HavingNode } from './having-node.ts'
import { CreateSchemaNode } from './create-schema-node.ts'
import { DropSchemaNode } from './drop-schema-node.ts'
import { AlterTableNode } from './alter-table-node.ts'
import { DropColumnNode } from './drop-column-node.ts'
import { RenameColumnNode } from './rename-column-node.ts'
import { AlterColumnNode } from './alter-column-node.ts'
import { AddConstraintNode } from './add-constraint-node.ts'
import { DropConstraintNode } from './drop-constraint-node.ts'
import { ForeignKeyConstraintNode } from './foreign-key-constraint-node.ts'
import { ColumnDefinitionNode } from './column-definition-node.ts'
import { ModifyColumnNode } from './modify-column-node.ts'
import { OnDuplicateKeyNode } from './on-duplicate-key-node.ts'
import { CreateViewNode } from './create-view-node.ts'
import { DropViewNode } from './drop-view-node.ts'
import { GeneratedNode } from './generated-node.ts'
import { DefaultValueNode } from './default-value-node.ts'
import { freeze } from '../util/object-utils.ts'
import { OnNode } from './on-node.ts'
import { ValuesNode } from './values-node.ts'
import { SelectModifierNode } from './select-modifier-node.ts'
import { CreateTypeNode } from './create-type-node.ts'
import { DropTypeNode } from './drop-type-node.ts'
import { ExplainNode } from './explain-node.ts'
import { SchemableIdentifierNode } from './schemable-identifier-node.ts'
import { DefaultInsertValueNode } from './default-insert-value-node.ts'
import { AggregateFunctionNode } from './aggregate-function-node.ts'
import { OverNode } from './over-node.ts'
import { PartitionByNode } from './partition-by-node.ts'
import { PartitionByItemNode } from './partition-by-item-node.ts'
import { SetOperationNode } from './set-operation-node.ts'
import { BinaryOperationNode } from './binary-operation-node.ts'
import { UnaryOperationNode } from './unary-operation-node.ts'
import { UsingNode } from './using-node.ts'
import { FunctionNode } from './function-node.ts'
import { WhenNode } from './when-node.ts'
import { CaseNode } from './case-node.ts'
import { JSONReferenceNode } from './json-reference-node.ts'
import { JSONPathNode } from './json-path-node.ts'
import { JSONPathLegNode } from './json-path-leg-node.ts'
import { JSONOperatorChainNode } from './json-operator-chain-node.ts'
import { TupleNode } from './tuple-node.ts'
import { MergeQueryNode } from './merge-query-node.ts'
import { MatchedNode } from './matched-node.ts'
import { AddIndexNode } from './add-index-node.ts'
import { CastNode } from './cast-node.ts'
import { FetchNode } from './fetch-node.ts'
import { TopNode } from './top-node.ts'
import { OutputNode } from './output-node.ts'
import { RefreshMaterializedViewNode } from './refresh-materialized-view-node.ts'
import { OrActionNode } from './or-action-node.ts'
import { CollateNode } from './collate-node.ts'
import { RenameConstraintNode } from './rename-constraint-node.ts'
import { SelectValueNode } from './select-value-node.ts'

export abstract class OperationNodeVisitor {
  protected readonly nodeStack: OperationNode[] = []

  protected get parentNode(): OperationNode | undefined {
    return this.nodeStack[this.nodeStack.length - 2]
  }

  readonly #visitors: Record<OperationNodeKind, Function> = freeze({
    AliasNode: this.visitAlias.bind(this),
    ColumnNode: this.visitColumn.bind(this),
    IdentifierNode: this.visitIdentifier.bind(this),
    SchemableIdentifierNode: this.visitSchemableIdentifier.bind(this),
    RawNode: this.visitRaw.bind(this),
    ReferenceNode: this.visitReference.bind(this),
    SelectQueryNode: this.visitSelectQuery.bind(this),
    SelectionNode: this.visitSelection.bind(this),
    TableNode: this.visitTable.bind(this),
    FromNode: this.visitFrom.bind(this),
    SelectAllNode: this.visitSelectAll.bind(this),
    SelectValueNode: this.visitSelectValue.bind(this),
    ValueSelectionNode: this.visitValueSelection.bind(this),
    AndNode: this.visitAnd.bind(this),
    OrNode: this.visitOr.bind(this),
    ValueNode: this.visitValue.bind(this),
    ValueListNode: this.visitValueList.bind(this),
    PrimitiveValueListNode: this.visitPrimitiveValueList.bind(this),
    ParensNode: this.visitParens.bind(this),
    JoinNode: this.visitJoin.bind(this),
    OperatorNode: this.visitOperator.bind(this),
    WhereNode: this.visitWhere.bind(this),
    InsertQueryNode: this.visitInsertQuery.bind(this),
    DeleteQueryNode: this.visitDeleteQuery.bind(this),
    ReturningNode: this.visitReturning.bind(this),
    CreateTableNode: this.visitCreateTable.bind(this),
    AddColumnNode: this.visitAddColumn.bind(this),
    ColumnDefinitionNode: this.visitColumnDefinition.bind(this),
    DropTableNode: this.visitDropTable.bind(this),
    DataTypeNode: this.visitDataType.bind(this),
    OrderByNode: this.visitOrderBy.bind(this),
    OrderByRankNode: this.visitOrderByRank.bind(this),
    OrderByItemNode: this.visitOrderByItem.bind(this),
    GroupByNode: this.visitGroupBy.bind(this),
    GroupByItemNode: this.visitGroupByItem.bind(this),
    UpdateQueryNode: this.visitUpdateQuery.bind(this),
    ColumnUpdateNode: this.visitColumnUpdate.bind(this),
    OffsetNode: this.visitOffset.bind(this),
    LimitNode: this.visitLimit.bind(this),
    OnConflictNode: this.visitOnConflict.bind(this),
    OnDuplicateKeyNode: this.visitOnDuplicateKey.bind(this),
    CreateIndexNode: this.visitCreateIndex.bind(this),
    DropIndexNode: this.visitDropIndex.bind(this),
    ListNode: this.visitList.bind(this),
    PrimaryKeyConstraintNode: this.visitPrimaryKeyConstraint.bind(this),
    UniqueConstraintNode: this.visitUniqueConstraint.bind(this),
    ReferencesNode: this.visitReferences.bind(this),
    CheckConstraintNode: this.visitCheckConstraint.bind(this),
    WithNode: this.visitWith.bind(this),
    CommonTableExpressionNode: this.visitCommonTableExpression.bind(this),
    CommonTableExpressionNameNode:
      this.visitCommonTableExpressionName.bind(this),
    HavingNode: this.visitHaving.bind(this),
    CreateSchemaNode: this.visitCreateSchema.bind(this),
    DropSchemaNode: this.visitDropSchema.bind(this),
    AlterTableNode: this.visitAlterTable.bind(this),
    DropColumnNode: this.visitDropColumn.bind(this),
    RenameColumnNode: this.visitRenameColumn.bind(this),
    AlterColumnNode: this.visitAlterColumn.bind(this),
    ModifyColumnNode: this.visitModifyColumn.bind(this),
    AddConstraintNode: this.visitAddConstraint.bind(this),
    DropConstraintNode: this.visitDropConstraint.bind(this),
    RenameConstraintNode: this.visitRenameConstraint.bind(this),
    ForeignKeyConstraintNode: this.visitForeignKeyConstraint.bind(this),
    CreateViewNode: this.visitCreateView.bind(this),
    RefreshMaterializedViewNode: this.visitRefreshMaterializedView.bind(this),
    DropViewNode: this.visitDropView.bind(this),
    GeneratedNode: this.visitGenerated.bind(this),
    DefaultValueNode: this.visitDefaultValue.bind(this),
    OnNode: this.visitOn.bind(this),
    ValuesNode: this.visitValues.bind(this),
    SelectModifierNode: this.visitSelectModifier.bind(this),
    CreateTypeNode: this.visitCreateType.bind(this),
    DropTypeNode: this.visitDropType.bind(this),
    ExplainNode: this.visitExplain.bind(this),
    DefaultInsertValueNode: this.visitDefaultInsertValue.bind(this),
    AggregateFunctionNode: this.visitAggregateFunction.bind(this),
    OverNode: this.visitOver.bind(this),
    PartitionByNode: this.visitPartitionBy.bind(this),
    PartitionByItemNode: this.visitPartitionByItem.bind(this),
    SetOperationNode: this.visitSetOperation.bind(this),
    BinaryOperationNode: this.visitBinaryOperation.bind(this),
    UnaryOperationNode: this.visitUnaryOperation.bind(this),
    UsingNode: this.visitUsing.bind(this),
    FunctionNode: this.visitFunction.bind(this),
    CaseNode: this.visitCase.bind(this),
    WhenNode: this.visitWhen.bind(this),
    JSONReferenceNode: this.visitJSONReference.bind(this),
    JSONPathNode: this.visitJSONPath.bind(this),
    JSONPathLegNode: this.visitJSONPathLeg.bind(this),
    JSONOperatorChainNode: this.visitJSONOperatorChain.bind(this),
    TupleNode: this.visitTuple.bind(this),
    MergeQueryNode: this.visitMergeQuery.bind(this),
    MatchedNode: this.visitMatched.bind(this),
    AddIndexNode: this.visitAddIndex.bind(this),
    CastNode: this.visitCast.bind(this),
    FetchNode: this.visitFetch.bind(this),
    TopNode: this.visitTop.bind(this),
    OutputNode: this.visitOutput.bind(this),
    OrActionNode: this.visitOrAction.bind(this),
    CollateNode: this.visitCollate.bind(this),
  })

  protected readonly visitNode = (node: OperationNode): void => {
    this.nodeStack.push(node)
    this.#visitors[node.kind](node)
    this.nodeStack.pop()
  }

  protected abstract visitSelectQuery(node: SelectQueryNode): void
  protected abstract visitSelection(node: SelectionNode): void
  protected abstract visitValueSelection(node: ValueSelectionNode): void
  protected abstract visitColumn(node: ColumnNode): void
  protected abstract visitAlias(node: AliasNode): void
  protected abstract visitTable(node: TableNode): void
  protected abstract visitFrom(node: FromNode): void
  protected abstract visitReference(node: ReferenceNode): void
  protected abstract visitAnd(node: AndNode): void
  protected abstract visitOr(node: OrNode): void
  protected abstract visitValueList(node: ValueListNode): void
  protected abstract visitParens(node: ParensNode): void
  protected abstract visitJoin(node: JoinNode): void
  protected abstract visitRaw(node: RawNode): void
  protected abstract visitWhere(node: WhereNode): void
  protected abstract visitInsertQuery(node: InsertQueryNode): void
  protected abstract visitDeleteQuery(node: DeleteQueryNode): void
  protected abstract visitReturning(node: ReturningNode): void
  protected abstract visitCreateTable(node: CreateTableNode): void
  protected abstract visitAddColumn(node: AddColumnNode): void
  protected abstract visitColumnDefinition(node: ColumnDefinitionNode): void
  protected abstract visitDropTable(node: DropTableNode): void
  protected abstract visitOrderBy(node: OrderByNode): void
  protected abstract visitOrderByRank(node: OrderByRankNode): void
  protected abstract visitOrderByItem(node: OrderByItemNode): void
  protected abstract visitGroupBy(node: GroupByNode): void
  protected abstract visitGroupByItem(node: GroupByItemNode): void
  protected abstract visitUpdateQuery(node: UpdateQueryNode): void
  protected abstract visitColumnUpdate(node: ColumnUpdateNode): void
  protected abstract visitLimit(node: LimitNode): void
  protected abstract visitOffset(node: OffsetNode): void
  protected abstract visitOnConflict(node: OnConflictNode): void
  protected abstract visitOnDuplicateKey(node: OnDuplicateKeyNode): void
  protected abstract visitCreateIndex(node: CreateIndexNode): void
  protected abstract visitDropIndex(node: DropIndexNode): void
  protected abstract visitList(node: ListNode): void
  protected abstract visitPrimaryKeyConstraint(
    node: PrimaryKeyConstraintNode,
  ): void
  protected abstract visitUniqueConstraint(node: UniqueConstraintNode): void
  protected abstract visitReferences(node: ReferencesNode): void
  protected abstract visitCheckConstraint(node: CheckConstraintNode): void
  protected abstract visitWith(node: WithNode): void
  protected abstract visitCommonTableExpression(
    node: CommonTableExpressionNode,
  ): void
  protected abstract visitCommonTableExpressionName(
    node: CommonTableExpressionNameNode,
  ): void
  protected abstract visitHaving(node: HavingNode): void
  protected abstract visitCreateSchema(node: CreateSchemaNode): void
  protected abstract visitDropSchema(node: DropSchemaNode): void
  protected abstract visitAlterTable(node: AlterTableNode): void
  protected abstract visitDropColumn(node: DropColumnNode): void
  protected abstract visitRenameColumn(node: RenameColumnNode): void
  protected abstract visitAlterColumn(node: AlterColumnNode): void
  protected abstract visitModifyColumn(node: ModifyColumnNode): void
  protected abstract visitAddConstraint(node: AddConstraintNode): void
  protected abstract visitDropConstraint(node: DropConstraintNode): void
  protected abstract visitRenameConstraint(node: RenameConstraintNode): void
  protected abstract visitForeignKeyConstraint(
    node: ForeignKeyConstraintNode,
  ): void
  protected abstract visitDataType(node: DataTypeNode): void
  protected abstract visitSelectAll(node: SelectAllNode): void
  protected abstract visitSelectValue(node: SelectValueNode): void
  protected abstract visitIdentifier(node: IdentifierNode): void
  protected abstract visitSchemableIdentifier(
    node: SchemableIdentifierNode,
  ): void
  protected abstract visitValue(node: ValueNode): void
  protected abstract visitPrimitiveValueList(node: PrimitiveValueListNode): void
  protected abstract visitOperator(node: OperatorNode): void
  protected abstract visitCreateView(node: CreateViewNode): void
  protected abstract visitRefreshMaterializedView(
    node: RefreshMaterializedViewNode,
  ): void
  protected abstract visitDropView(node: DropViewNode): void
  protected abstract visitGenerated(node: GeneratedNode): void
  protected abstract visitDefaultValue(node: DefaultValueNode): void
  protected abstract visitOn(node: OnNode): void
  protected abstract visitValues(node: ValuesNode): void
  protected abstract visitSelectModifier(node: SelectModifierNode): void
  protected abstract visitCreateType(node: CreateTypeNode): void
  protected abstract visitDropType(node: DropTypeNode): void
  protected abstract visitExplain(node: ExplainNode): void
  protected abstract visitDefaultInsertValue(node: DefaultInsertValueNode): void
  protected abstract visitAggregateFunction(node: AggregateFunctionNode): void
  protected abstract visitOver(node: OverNode): void
  protected abstract visitPartitionBy(node: PartitionByNode): void
  protected abstract visitPartitionByItem(node: PartitionByItemNode): void
  protected abstract visitSetOperation(node: SetOperationNode): void
  protected abstract visitBinaryOperation(node: BinaryOperationNode): void
  protected abstract visitUnaryOperation(node: UnaryOperationNode): void
  protected abstract visitUsing(node: UsingNode): void
  protected abstract visitFunction(node: FunctionNode): void
  protected abstract visitCase(node: CaseNode): void
  protected abstract visitWhen(node: WhenNode): void
  protected abstract visitJSONReference(node: JSONReferenceNode): void
  protected abstract visitJSONPath(node: JSONPathNode): void
  protected abstract visitJSONPathLeg(node: JSONPathLegNode): void
  protected abstract visitJSONOperatorChain(node: JSONOperatorChainNode): void
  protected abstract visitTuple(node: TupleNode): void
  protected abstract visitMergeQuery(node: MergeQueryNode): void
  protected abstract visitMatched(node: MatchedNode): void
  protected abstract visitAddIndex(node: AddIndexNode): void
  protected abstract visitCast(node: CastNode): void
  protected abstract visitFetch(node: FetchNode): void
  protected abstract visitTop(node: TopNode): void
  protected abstract visitOutput(node: OutputNode): void
  protected abstract visitOrAction(node: OrActionNode): void
  protected abstract visitCollate(node: CollateNode): void
}
