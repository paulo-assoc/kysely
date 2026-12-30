import { CollateNode } from '../operation-node/collate-node.ts'
import { OperationNodeSource } from '../operation-node/operation-node-source.ts'
import { OrderByItemNode } from '../operation-node/order-by-item-node.ts'
import { RawNode } from '../operation-node/raw-node.ts'
import { Collation } from '../parser/collate-parser.ts'
import { freeze } from '../util/object-utils.ts'

export class OrderByItemBuilder implements OperationNodeSource {
  readonly #props: OrderByItemBuilderProps

  constructor(props: OrderByItemBuilderProps) {
    this.#props = freeze(props)
  }

  /**
   * Adds `desc` to the `order by` item.
   *
   * See {@link asc} for the opposite.
   */
  desc(): OrderByItemBuilder {
    return new OrderByItemBuilder({
      node: OrderByItemNode.cloneWith(this.#props.node, {
        direction: RawNode.createWithSql('desc'),
      }),
    })
  }

  /**
   * Adds `asc` to the `order by` item.
   *
   * See {@link desc} for the opposite.
   */
  asc(): OrderByItemBuilder {
    return new OrderByItemBuilder({
      node: OrderByItemNode.cloneWith(this.#props.node, {
        direction: RawNode.createWithSql('asc'),
      }),
    })
  }

  /**
   * Adds `nulls last` to the `order by` item.
   *
   * This is only supported by some dialects like PostgreSQL and SQLite.
   *
   * See {@link nullsFirst} for the opposite.
   */
  nullsLast(): OrderByItemBuilder {
    return new OrderByItemBuilder({
      node: OrderByItemNode.cloneWith(this.#props.node, { nulls: 'last' }),
    })
  }

  /**
   * Adds `nulls first` to the `order by` item.
   *
   * This is only supported by some dialects like PostgreSQL and SQLite.
   *
   * See {@link nullsLast} for the opposite.
   */
  nullsFirst(): OrderByItemBuilder {
    return new OrderByItemBuilder({
      node: OrderByItemNode.cloneWith(this.#props.node, { nulls: 'first' }),
    })
  }

  /**
   * Adds `collate <collationName>` to the `order by` item.
   */
  collate(collation: Collation): OrderByItemBuilder {
    return new OrderByItemBuilder({
      node: OrderByItemNode.cloneWith(this.#props.node, {
        collation: CollateNode.create(collation),
      }),
    })
  }

  toOperationNode(): OrderByItemNode {
    return this.#props.node
  }
}

export interface OrderByItemBuilderProps {
  readonly node: OrderByItemNode
}
