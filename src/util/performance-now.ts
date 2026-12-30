import { isFunction } from './object-utils.ts'

export function performanceNow() {
  if (typeof performance !== 'undefined' && isFunction(performance.now)) {
    return performance.now()
  } else {
    return Date.now()
  }
}
