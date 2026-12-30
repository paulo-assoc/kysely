import { CheckConstraintNode } from './check-constraint-node.ts'
import { ForeignKeyConstraintNode } from './foreign-key-constraint-node.ts'
import { PrimaryKeyConstraintNode } from './primary-key-constraint-node.ts'
import { UniqueConstraintNode } from './unique-constraint-node.ts'

export type ConstraintNode =
  | PrimaryKeyConstraintNode
  | UniqueConstraintNode
  | CheckConstraintNode
  | ForeignKeyConstraintNode
