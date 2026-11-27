import type { APIRoute } from 'astro';
import { checkAdminAuth } from '../../../lib/auth';
import { updateApplicationStatus } from '../../../lib/db';

export const POST: APIRoute = async ({ request, cookies, locals }) => {
  if (!checkAdminAuth(cookies)) {
    return new Response(JSON.stringify({ status: 'error', message: 'Unauthorized' }), { status: 401 });
  }

  try {
    let id: any;
    let status: any;
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const data = await request.json();
      id = data.id;
      status = data.status;
    } else {
      const form = await request.formData();
      id = form.get('id');
      status = form.get('status');
    }

    if (!id || !status) {
      return new Response(JSON.stringify({ status: 'error', message: 'Application ID and status are required' }), { status: 400 });
    }

    await updateApplicationStatus(id, status);

    return new Response(JSON.stringify({ status: 'success', message: 'Application status updated successfully' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ status: 'error', message: err?.message || 'Server error' }), { status: 500 });
  }
};
