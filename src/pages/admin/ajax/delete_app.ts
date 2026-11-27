import type { APIRoute } from 'astro';
import { checkAdminAuth } from '../../../lib/auth';
import { deleteJobApplication } from '../../../lib/db';

export const POST: APIRoute = async ({ request, cookies, locals }) => {
  if (!checkAdminAuth(cookies)) {
    return new Response(JSON.stringify({ status: 'error', message: 'Unauthorized' }), { status: 401 });
  }

  try {
    let id: any;
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const data = await request.json();
      id = data.id;
    } else {
      const form = await request.formData();
      id = form.get('id');
    }

    if (!id) {
      return new Response(JSON.stringify({ status: 'error', message: 'Application ID is required' }), { status: 400 });
    }

    await deleteJobApplication(id);

    return new Response(JSON.stringify({ status: 'success', message: 'Application deleted successfully' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ status: 'error', message: err?.message || 'Server error' }), { status: 500 });
  }
};
