type Identifiable = {
  id: string;
};

export function resolveSelectedId<T extends Identifiable>(
  items: readonly T[],
  selectedId: string | null,
  isSelectable: (item: T) => boolean = () => true,
) {
  const selected = items.find((item) => item.id === selectedId && isSelectable(item));
  return (selected ?? items.find(isSelectable))?.id ?? null;
}

export function resolveSelectedValue(values: readonly string[], selectedValue: string | null) {
  if (selectedValue !== null && values.includes(selectedValue)) {
    return selectedValue;
  }
  return values[0] ?? null;
}
