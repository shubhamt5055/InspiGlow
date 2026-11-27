import type { APIRoute } from 'astro';
import { insertJobApplication } from '../../lib/db';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_ALLOWED_RE = /^[A-Za-z\u00C0-\u024F\u0900-\u097F\s.'-]{2,80}$/;
const HAS_TWO_LETTERS_RE = /[A-Za-z\u00C0-\u024F\u0900-\u097F].*[A-Za-z\u00C0-\u024F\u0900-\u097F]/;

function jsonError(message: string, status = 200) {
  return new Response(JSON.stringify({ status: 'error', message }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const rawJobId = String(formData.get('job_id') || '0').trim();
    const job_id = Number.isFinite(Number(rawJobId)) ? Math.max(0, parseInt(rawJobId, 10)) : 0;
    const job_title = String(formData.get('job_title') || '').trim();
    const full_name = String(formData.get('full_name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const experience_years = String(formData.get('experience_years') || '').trim();
    const current_salary = String(formData.get('current_salary') || '').trim();
    const expected_salary = String(formData.get('expected_salary') || '').trim();
    const preferred_role = String(formData.get('preferred_role') || '').trim();
    let cover_letter = String(formData.get('cover_letter') || '').trim();

    if (!full_name || full_name.length < 2 || !HAS_TWO_LETTERS_RE.test(full_name) || !NAME_ALLOWED_RE.test(full_name)) {
      return jsonError('Please enter a valid full name using letters (2-80 characters).');
    }

    if (!email || !EMAIL_RE.test(email)) {
      return jsonError('Please enter a valid email address.');
    }

    const digits = phone.replace(/\D/g, '');
    if (!phone || digits.length < 10 || digits.length > 15 || /^(\d)\1+$/.test(digits)) {
      return jsonError('Please enter a valid 10 to 15 digit phone number.');
    }

    if (job_id === 0 && preferred_role.length < 2) {
      return jsonError('Please select a job position or specify your preferred role.');
    }

    if (experience_years.length > 40) {
      return jsonError('Experience text must be 40 characters or fewer.');
    }
    if (current_salary.length > 50 || expected_salary.length > 50) {
      return jsonError('Salary details must be 50 characters or fewer.');
    }
    if (cover_letter.length > 2000) {
      return jsonError('Cover letter must be 2000 characters or fewer.');
    }

    const resumeFile = formData.get('resume');
    if (!resumeFile || typeof resumeFile !== 'object' || !('name' in resumeFile) || !resumeFile.name) {
      return jsonError('Please attach your resume (PDF, DOC, or DOCX).');
    }

    const fileSize = 'size' in resumeFile ? Number(resumeFile.size) : 0;
    if (fileSize <= 0) {
      return jsonError('Please attach a non-empty resume file.');
    }
    if (fileSize > 10 * 1024 * 1024) {
      return jsonError('Resume file size must be 10MB or smaller.');
    }

    const extMatch = String(resumeFile.name).toLowerCase().match(/\.(pdf|doc|docx)$/);
    if (!extMatch) {
      return jsonError('Only PDF, DOC, or DOCX resume files are supported.');
    }

    const cleanName = full_name.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    const resume_path = `uploads/resumes/resume_${cleanName}_${Date.now()}.${extMatch[1]}`;

    const notes: string[] = [];
    if (job_title && job_id > 0) {
      notes.push(`Applied Position: ${job_title}`);
    }
    if (preferred_role) {
      notes.push(`Preferred Role: ${preferred_role}`);
    }
    if (cover_letter) {
      notes.push(cover_letter);
    }
    cover_letter = notes.join('\n\n');

    await insertJobApplication({
      job_id,
      full_name,
      email,
      phone,
      experience_years,
      current_salary,
      expected_salary,
      resume_path,
      cover_letter,
    });

    return new Response(
      JSON.stringify({
        status: 'success',
        message: 'Your application has been submitted successfully! Our HR team will review your profile and reach out to you shortly.',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Job application error:', error);
    return jsonError(error?.message || 'Server error processing application.', 500);
  }
};
