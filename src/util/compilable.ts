import { CompiledQuery } from '../query-compiler/compiled-query.ts'
import { isFunction, isObject } from './object-utils.ts'

export interface Compilable<O = unknown> {
  compile(): CompiledQuery<O>
}

export function isCompilable(value: unknown): value is Compilable {
  return isObject(value) && isFunction(value.compile)
}
