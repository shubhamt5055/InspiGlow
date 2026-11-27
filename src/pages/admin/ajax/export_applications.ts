import type { APIRoute } from 'astro';
import { checkAdminAuth } from '../../../lib/auth';
import { getAllJobApplications } from '../../../lib/db';

export const GET: APIRoute = async ({ cookies, locals }) => {
  if (!checkAdminAuth(cookies)) {
    return new Response('Unauthorized', { status: 401 });
  }

  const applications = await getAllJobApplications();

  const headers = [
    'ID',
    'Applicant Name',
    'Position Applied',
    'Email',
    'Phone',
    'Experience',
    'Current Salary',
    'Expected Salary',
    'Resume Path',
    'Status',
    'Applied Date'
  ];

  const escapeCSV = (val: any) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = applications.map(app => [
    app.id,
    escapeCSV(app.full_name),
    escapeCSV(app.job_title || 'General Application'),
    escapeCSV(app.email),
    escapeCSV(app.phone),
    escapeCSV(app.experience_years),
    escapeCSV(app.current_salary),
    escapeCSV(app.expected_salary),
    escapeCSV(app.resume_path),
    escapeCSV(app.status),
    escapeCSV(app.applied_at)
  ].join(','));

  const csvContent = [headers.join(','), ...rows].join('\r\n');

  return new Response(csvContent, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="inspiglow_job_applications_' + new Date().toISOString().substring(0, 10) + '.csv"'
    }
  });
};
