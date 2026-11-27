import { RenderMode, ServerRoute } from '@angular/ssr';
import { BLOG_POSTS } from './blog/posts';

/** Für jeden Blog-Artikel eine fertige HTML-Seite erzeugen (Slugs aus src/app/blog/posts.ts) */
const blogSlugs = async () => BLOG_POSTS.map(p => ({ slug: p.slug }));

export const serverRoutes: ServerRoute[] = [
  { path: 'blog/:slug',    renderMode: RenderMode.Prerender, getPrerenderParams: blogSlugs },
  { path: 'en/blog/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: blogSlugs },
  { path: 'sr/blog/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: blogSlugs },
  // alle anderen Seiten (ohne Parameter) werden automatisch vorgerendert
  { path: '**', renderMode: RenderMode.Prerender },
];
