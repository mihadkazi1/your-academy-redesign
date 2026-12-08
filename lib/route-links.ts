import type { QuestionCollection } from '@/types/academy';

export function collectionHref(collection: QuestionCollection): string | null {
  if (collection.href) return collection.href;
  if (!collection.id) return null;
  return `/${collection.kind === 'preli' ? 'preli-question-bank' : 'written-question-bank'}/${encodeURIComponent(collection.id)}`;
}
