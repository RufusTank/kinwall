// Reorder the already-authorized navigation only. Keep room for More.
export function wallOrder<T extends { key: string }>(items: T[]) {
  const primary = ['home', 'calendar', 'lists', 'chores', 'rewards', 'meals', 'settings']
  const ordered = primary.flatMap(key => items.filter(i => i.key === key))
  return { items: [...ordered, ...items.filter(i => !primary.includes(i.key))], limit: ordered.length + 1 }
}
