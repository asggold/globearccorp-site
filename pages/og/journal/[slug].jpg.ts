import type { APIRoute, GetStaticPaths } from 'astro';
import path from 'node:path';
import sharp from 'sharp';
import { getPosts, type Post } from '@/utils/collections';

// Link-preview image for each journal post (LinkedIn, Facebook, Slack, etc.).
// Crops the post's cover photo to 1200x630, the shape those sites show,
// so every new post gets its own preview without any extra steps.
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
};

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Post };
  // Covers are listed as /images/journal/<file> and stored in assets/images/journal.
  const source = path.join(process.cwd(), 'assets', post.data.cover.replace(/^\//, ''));
  const { width = 1200, height = 630 } = await sharp(source).metadata();
  const W = 1200;
  const H = 630;
  let image: Buffer;
  if (width / height >= 1.4) {
    // Wide photos: crop to fit, keeping the most interesting part in frame.
    image = await sharp(source)
      .resize(W, H, { fit: 'cover', position: sharp.strategy.attention })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
  } else {
    // Square or tall covers (often graphics with text): show the whole image
    // centered on a soft, blurred copy of itself so nothing gets cut off.
    const background = await sharp(source).resize(W, H, { fit: 'cover' }).blur(40).modulate({ brightness: 0.9 }).toBuffer();
    const foreground = await sharp(source).resize({ height: H, width: W, fit: 'inside' }).toBuffer();
    image = await sharp(background)
      .composite([{ input: foreground, gravity: 'center' }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
  }
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
};
