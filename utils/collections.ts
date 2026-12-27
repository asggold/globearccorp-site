import { getCollection, type CollectionEntry } from 'astro:content';

export const getPosts = async () =>
  (await getCollection('journal', ({ data }) => !data.publishAt || data.publishAt.getTime() <= Date.now())).sort(
    (a, b) => a.data.order - b.data.order,
  );

export type Post = CollectionEntry<'journal'>;

export const publishedOn = (post: Post) => post.data.publishAt ?? post.data.published;

// Two posts to read next: same topic first, then the newest of the rest.
export const relatedPosts = (post: Post, posts: Post[]) => {
  const others = posts.filter((p) => p.id !== post.id);
  const same = others.filter((p) => p.data.category === post.data.category);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, 2);
};
