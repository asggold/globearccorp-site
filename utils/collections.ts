import { getCollection, type CollectionEntry } from 'astro:content';

export const getPosts = async () =>
  (await getCollection('journal', ({ data }) => !data.publishAt || data.publishAt.getTime() <= Date.now())).sort(
    (a, b) => a.data.order - b.data.order,
  );

export type Post = CollectionEntry<'journal'>;
