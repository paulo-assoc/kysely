import { FetchModifier, FetchNode } from '../operation-node/fetch-node.ts'
import { isBigInt, isNumber } from '../util/object-utils.ts'

export function parseFetch(
  rowCount: number | bigint,
  modifier: FetchModifier,
): FetchNode {
  if (!isNumber(rowCount) && !isBigInt(rowCount)) {
    throw new Error(`Invalid fetch row count: ${rowCount}`)
  }

  if (!isFetchModifier(modifier)) {
    throw new Error(`Invalid fetch modifier: ${modifier}`)
  }

  return FetchNode.create(rowCount, modifier)
}

function isFetchModifier(value: any): value is FetchModifier {
  return value === 'only' || value === 'with ties'
}
