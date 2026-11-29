import type { EventType } from '../types';

export function resolveActiveType(types: readonly EventType[], selectedTypeId: string | null) {
  return types.find((type) => type.id === selectedTypeId) ?? types[0];
}
