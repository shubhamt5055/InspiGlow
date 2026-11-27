import type { APIRoute } from 'astro';
import { getBlogs, getBlogBySlug, resolveDB } from '../../lib/db';

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
  try {
    const url = new URL(request.url);
    const slug = url.searchParams.get('slug')?.trim();
    const category = url.searchParams.get('category')?.trim() || null;
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = parseInt(url.searchParams.get('limit') || '10', 10);
    const offsetParam = url.searchParams.get('offset');
    const offset = offsetParam !== null ? parseInt(offsetParam, 10) : (page - 1) * limit;

    // Single blog query
    if (slug) {
      const blog = await getBlogBySlug(slug);
      if (!blog) {
        return new Response(JSON.stringify({ status: 'error', message: 'Blog not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, s-maxage=60' }
        });
      }
      return new Response(JSON.stringify({ status: 'success', blog }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, s-maxage=60' }
      });
    }

    // List blogs query
    const { blogs, total } = await getBlogs(null, category, limit, offset);
    const totalPages = Math.ceil(total / limit);

    return new Response(JSON.stringify({
      status: 'success',
      blogs,
      total,
      page,
      limit,
      totalPages
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=60'
      }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({
      status: 'error',
      message: err?.message || 'Server error fetching blogs'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
