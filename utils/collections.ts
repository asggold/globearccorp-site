import { getCollection, type CollectionEntry } from 'astro:content';

export const getPosts = async () => (await getCollection('journal')).sort((a, b) => a.data.order - b.data.order);

export type Post = CollectionEntry<'journal'>;
