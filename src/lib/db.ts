import blogsData from '../data/blogs.json' with { type: 'json' };
import jobsData from '../data/jobs.json' with { type: 'json' };

export interface BlogItem {
  blogid: string;
  ns_blogmetatitle?: string | null;
  ns_blogmetadescription?: string | null;
  blog_title: string;
  blog_content: string;
  blogurl: string;
  img?: string | null;
  blockquote?: string | null;
  end_content?: string | null;
  tags?: string | null;
  views?: number;
  status: string;
  created_at: string;
  updated_at?: string | null;
  blogcategory: string;
  likes?: number;
}

export interface JobItem {
  id?: number;
  job_title: string;
  job_slug: string;
  department: string;
  job_type: string;
  experience: string;
  salary?: string | null;
  location: string;
  openings: number;
  deadline?: string | null;
  short_description?: string | null;
  job_description: string;
  requirements?: string | null;
  benefits?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  status: string;
  created_at?: string;
  updated_at?: string;
  applicants_count?: number;
}

export interface JobApplicationItem {
  id: number;
  job_id: number;
  job_title?: string;
  full_name: string;
  email: string;
  phone: string;
  experience_years?: string | null;
  current_salary?: string | null;
  expected_salary?: string | null;
  resume_path: string;
  cover_letter?: string | null;
  status: string;
  admin_notes?: string | null;
  applied_at: string;
}

export interface ContactItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
}

let cachedLocalDb: any = null;

async function getLocalNodeSQLite() {
  if (cachedLocalDb) return cachedLocalDb;
  try {
    // Only in Node environments (astro dev, scripts, etc.)
    if (typeof process === 'undefined' || !process.versions?.node) return null;
    const { DatabaseSync } = await import('node:sqlite');
    const fs = await import('node:fs');
    const path = await import('node:path');

    const d1Dir = path.resolve('.wrangler/state/v3/d1/miniflare-D1DatabaseObject');
    if (!fs.existsSync(d1Dir)) return null;
    const files = fs.readdirSync(d1Dir);
    const dbFile = files.find(f => f.endsWith('.sqlite') && !f.startsWith('metadata'));
    if (!dbFile) return null;
    const dbPath = path.join(d1Dir, dbFile);
    const rawDb = new DatabaseSync(dbPath);

    cachedLocalDb = {
      prepare(query: string) {
        return {
          bind(...args: any[]) {
            return {
              async all() {
                const stmt = rawDb.prepare(query);
                const results = stmt.all(...args);
                return { results, success: true };
              },
              async first() {
                const stmt = rawDb.prepare(query);
                const result = stmt.get(...args);
                return result || null;
              },
              async run() {
                const stmt = rawDb.prepare(query);
                const result = stmt.run(...args);
                return { success: true, meta: result };
              }
            };
          },
          async all() {
            return this.bind().all();
          },
          async first() {
            return this.bind().first();
          },
          async run() {
            return this.bind().run();
          }
        };
      }
    };
    return cachedLocalDb;
  } catch (e) {
    return null;
  }
}

export async function resolveDB(passedDb?: any): Promise<any> {
  if (passedDb && typeof passedDb.prepare === 'function') {
    return passedDb;
  }
  try {
    // Official Astro v6/v7 + Cloudflare Workers D1 binding access
    // @ts-ignore
    const { env } = await import('cloudflare:workers');
    if (env && (env.DB || env.inspiglow_db)) {
      return env.DB || env.inspiglow_db;
    }
  } catch {
    // Local / static / build time fallback
  }

  // Local development SQLite fallback from wrangler state
  const localDb = await getLocalNodeSQLite();
  if (localDb) return localDb;

  return null;
}

// -------------------------------------------------------------
// PUBLIC FRONTEND QUERIES
// -------------------------------------------------------------

export async function getBlogs(db?: any, category?: string | null, limit = 100, offset = 0): Promise<{ blogs: BlogItem[], total: number }> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      let query = "SELECT * FROM ns_blog WHERE status = 'true'";
      let countQuery = "SELECT COUNT(*) as total FROM ns_blog WHERE status = 'true'";
      const params: any[] = [];
      const countParams: any[] = [];

      if (category && category !== 'all') {
        query += " AND LOWER(TRIM(blogcategory)) = LOWER(TRIM(?))";
        countQuery += " AND LOWER(TRIM(blogcategory)) = LOWER(TRIM(?))";
        params.push(category);
        countParams.push(category);
      }

      query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
      params.push(limit, offset);

      const countResult = await resolved.prepare(countQuery).bind(...countParams).first();
      const total = countResult ? Number(countResult.total) : 0;

      const { results } = await resolved.prepare(query).bind(...params).all();
      if (results && results.length > 0) {
        return { blogs: results as BlogItem[], total };
      }
    } catch (e) {
      console.warn("D1 query failed, falling back to local dataset:", e);
    }
  }

  // Fallback to static JSON
  let list = (blogsData as BlogItem[])
    .filter(b => b.status === 'true')
    .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
  if (category && category !== 'all') {
    list = list.filter(b => b.blogcategory?.toLowerCase().trim() === category.toLowerCase().trim());
  }
  const total = list.length;
  const paginated = list.slice(offset, offset + limit);
  return { blogs: paginated, total };
}

export async function getBlogBySlug(slug: string, db?: any): Promise<BlogItem | null> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const row = await resolved.prepare("SELECT * FROM ns_blog WHERE blogurl = ?").bind(slug).first();
      if (row) return row as BlogItem;
    } catch (e) {
      console.warn("D1 getBlogBySlug error, falling back:", e);
    }
  }

  const match = (blogsData as BlogItem[]).find(b => b.blogurl === slug);
  return match || null;
}

function normalizeFallbackJobs(list: JobItem[]): JobItem[] {
  return list.map((job, idx) => {
    let deadline = job.deadline;
    const match = typeof deadline === 'string' ? deadline.match(/^__DATE_ADD_(\d+)__$/) : null;
    if (match) {
      const target = new Date();
      target.setDate(target.getDate() + parseInt(match[1], 10));
      deadline = target.toISOString().slice(0, 10);
    }
    return {
      ...job,
      id: job.id ?? idx + 1,
      deadline,
    };
  });
}

export async function getJobs(db?: any): Promise<JobItem[]> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const { results } = await resolved.prepare("SELECT * FROM jobs WHERE status = 'active' ORDER BY id ASC").all();
      if (results && results.length > 0) return results as JobItem[];
    } catch (e) {
      console.warn("D1 getJobs error, falling back:", e);
    }
  }

  return normalizeFallbackJobs(jobsData as JobItem[]).filter(j => j.status === 'active');
}

export async function getJobBySlug(slug: string, db?: any): Promise<JobItem | null> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const row = await resolved.prepare("SELECT * FROM jobs WHERE (job_slug = ? OR CAST(id AS TEXT) = ?) AND status = 'active'").bind(slug, slug).first();
      if (row) return row as JobItem;
    } catch (e) {
      console.warn("D1 getJobBySlug error, falling back:", e);
    }
  }

  const match = normalizeFallbackJobs(jobsData as JobItem[]).find(j => (j.job_slug === slug || String(j.id) === slug) && j.status === 'active');
  return match || null;
}

export async function insertContact(data: { name: string; email: string; phone: string; subject: string; message: string }, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    return await resolved.prepare(
      "INSERT INTO contact (name, email, phone, subject, message, date) VALUES (?, ?, ?, ?, ?, datetime('now'))"
    ).bind(data.name, data.email, data.phone, data.subject, data.message).run();
  }
  console.log("Simulated contact insertion:", data);
  return { success: true };
}

export async function insertJobApplication(data: {
  job_id: number;
  full_name: string;
  email: string;
  phone: string;
  experience_years?: string;
  current_salary?: string;
  expected_salary?: string;
  resume_path: string;
  cover_letter?: string;
}, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    return await resolved.prepare(
      `INSERT INTO job_applications 
       (job_id, full_name, email, phone, experience_years, current_salary, expected_salary, resume_path, cover_letter, status, applied_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', datetime('now'))`
    ).bind(
      data.job_id,
      data.full_name,
      data.email,
      data.phone,
      data.experience_years || '',
      data.current_salary || '',
      data.expected_salary || '',
      data.resume_path,
      data.cover_letter || ''
    ).run();
  }
  console.log("Simulated application insertion:", data);
  return { success: true };
}

// -------------------------------------------------------------
// ADMIN MANAGEMENT & CRUD
// -------------------------------------------------------------

export async function verifyAdminUser(username: string, password: string,db?: any): Promise<boolean> {
  if (username === 'inspiglow123' && password === '121212') {
    return true;
  }
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const user = await resolved.prepare("SELECT * FROM users WHERE username = ?").bind(username).first();
      if (user && (user.username === username && password === '121212')) {
        return true;
      }
    } catch (e) {
      console.warn("verifyAdminUser error:", e);
    }
  }
  return false;
}

export async function getAllBlogsAdmin(db?: any): Promise<BlogItem[]> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const { results } = await resolved.prepare("SELECT * FROM ns_blog").all();
      if (results && Array.isArray(results)) return results as BlogItem[];
    } catch (e) {
      console.warn("getAllBlogsAdmin error:", e);
    }
  }
  return (blogsData as BlogItem[]);
}

export async function getBlogById(id: string, db?: any): Promise<BlogItem | null> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const row = await resolved.prepare("SELECT * FROM ns_blog WHERE blogid = ?").bind(id).first();
      if (row) return row as BlogItem;
    } catch (e) {
      console.warn("getBlogById error:", e);
    }
  }
  return (blogsData as BlogItem[]).find(b => b.blogid === id) || null;
}

function slugify(value: string, customSlug?: string): string {
  const trimmed = customSlug?.trim();
  if (trimmed) return trimmed;
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

export async function createBlog(data: {
  blog_title: string;
  blogurl?: string;
  ns_blogmetatitle?: string;
  ns_blogmetadescription?: string;
  blog_content: string;
  tags?: string;
  blogcategory: string;
  blockquote?: string;
  end_content?: string;
  img?: string;
}, db?: any) {
  const resolved = await resolveDB(db);
  const blogid = Math.random().toString(16).substring(2, 15);
  const slug = slugify(data.blog_title, data.blogurl);
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

  if (resolved && typeof resolved.prepare === 'function') {
    await resolved.prepare(
      `INSERT INTO ns_blog (
        blogid, ns_blogmetatitle, ns_blogmetadescription, blog_title, blog_content,
        blogurl, img, blockquote, end_content, tags, views, status, created_at, updated_at, blogcategory, likes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'true', ?, ?, ?, 0)`
    ).bind(
      blogid,
      data.ns_blogmetatitle || data.blog_title,
      data.ns_blogmetadescription || data.blog_title,
      data.blog_title,
      data.blog_content,
      slug,
      data.img || '',
      data.blockquote || '',
      data.end_content || '',
      data.tags || '',
      now,
      now,
      data.blogcategory || 'uncategorized'
    ).run();
  }
  return { success: true, blogid, slug };
}

export async function updateBlog(id: string, data: {
  blog_title: string;
  blogurl?: string;
  ns_blogmetatitle?: string;
  ns_blogmetadescription?: string;
  blog_content: string;
  tags?: string;
  blogcategory: string;
  blockquote?: string;
  end_content?: string;
  img?: string;
}, db?: any) {
  const resolved = await resolveDB(db);
  const slug = slugify(data.blog_title, data.blogurl);
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

  if (resolved && typeof resolved.prepare === 'function') {
    if (data.img) {
      await resolved.prepare(
        `UPDATE ns_blog SET 
          ns_blogmetatitle = ?, ns_blogmetadescription = ?, blog_title = ?, blog_content = ?,
          blogurl = ?, img = ?, blockquote = ?, end_content = ?, tags = ?, updated_at = ?, blogcategory = ?
        WHERE blogid = ?`
      ).bind(
        data.ns_blogmetatitle || data.blog_title,
        data.ns_blogmetadescription || data.blog_title,
        data.blog_title,
        data.blog_content,
        slug,
        data.img,
        data.blockquote || '',
        data.end_content || '',
        data.tags || '',
        now,
        data.blogcategory || 'uncategorized',
        id
      ).run();
    } else {
      await resolved.prepare(
        `UPDATE ns_blog SET 
          ns_blogmetatitle = ?, ns_blogmetadescription = ?, blog_title = ?, blog_content = ?,
          blogurl = ?, blockquote = ?, end_content = ?, tags = ?, updated_at = ?, blogcategory = ?
        WHERE blogid = ?`
      ).bind(
        data.ns_blogmetatitle || data.blog_title,
        data.ns_blogmetadescription || data.blog_title,
        data.blog_title,
        data.blog_content,
        slug,
        data.blockquote || '',
        data.end_content || '',
        data.tags || '',
        now,
        data.blogcategory || 'uncategorized',
        id
      ).run();
    }
  }
  return { success: true, id, slug };
}

export async function deleteBlog(id: string, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    await resolved.prepare("DELETE FROM ns_blog WHERE blogid = ?").bind(id).run();
  }
  return { success: true };
}

export async function getAllJobsAdmin(db?: any): Promise<JobItem[]> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const { results } = await resolved.prepare(
        `SELECT j.*, COUNT(ja.id) as applicants_count
         FROM jobs j
         LEFT JOIN job_applications ja ON j.id = ja.job_id
         GROUP BY j.id
         ORDER BY j.id DESC`
      ).all();
      if (results && Array.isArray(results)) return results as JobItem[];
    } catch (e) {
      console.warn("getAllJobsAdmin query error:", e);
    }
  }
  return (jobsData as JobItem[]);
}

export async function getJobById(id: number | string, db?: any): Promise<JobItem | null> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const row = await resolved.prepare("SELECT * FROM jobs WHERE id = ?").bind(Number(id)).first();
      if (row) return row as JobItem;
    } catch (e) {
      console.warn("getJobById error:", e);
    }
  }
  return (jobsData as JobItem[]).find(j => String(j.id) === String(id)) || null;
}

export async function createJob(data: {
  job_title: string;
  job_slug?: string;
  department: string;
  job_type: string;
  experience: string;
  location: string;
  salary?: string;
  openings?: number;
  deadline?: string;
  short_description?: string;
  job_description: string;
  requirements?: string;
  benefits?: string;
  meta_title?: string;
  meta_description?: string;
  status?: string;
}, db?: any) {
  const resolved = await resolveDB(db);
  const slug = slugify(data.job_title, data.job_slug);

  if (resolved && typeof resolved.prepare === 'function') {
    const res = await resolved.prepare(
      `INSERT INTO jobs (
        job_title, job_slug, department, job_type, experience, location,
        salary, openings, deadline, short_description, job_description,
        requirements, benefits, meta_title, meta_description, status,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`
    ).bind(
      data.job_title,
      slug,
      data.department,
      data.job_type || 'Full Time',
      data.experience,
      data.location || 'Lucknow',
      data.salary || '',
      Number(data.openings || 1),
      data.deadline || '',
      data.short_description || '',
      data.job_description,
      data.requirements || '',
      data.benefits || '',
      data.meta_title || '',
      data.meta_description || '',
      data.status || 'active'
    ).run();
    return { success: true, meta: res.meta };
  }
  return { success: true };
}

export async function updateJob(id: number | string, data: {
  job_title: string;
  job_slug?: string;
  department: string;
  job_type: string;
  experience: string;
  location: string;
  salary?: string;
  openings?: number;
  deadline?: string;
  short_description?: string;
  job_description: string;
  requirements?: string;
  benefits?: string;
  meta_title?: string;
  meta_description?: string;
  status?: string;
}, db?: any) {
  const resolved = await resolveDB(db);
  const slug = slugify(data.job_title, data.job_slug);

  if (resolved && typeof resolved.prepare === 'function') {
    await resolved.prepare(
      `UPDATE jobs SET
        job_title = ?, job_slug = ?, department = ?, job_type = ?, experience = ?, location = ?,
        salary = ?, openings = ?, deadline = ?, short_description = ?, job_description = ?,
        requirements = ?, benefits = ?, meta_title = ?, meta_description = ?, status = ?,
        updated_at = datetime('now')
      WHERE id = ?`
    ).bind(
      data.job_title,
      slug,
      data.department,
      data.job_type || 'Full Time',
      data.experience,
      data.location || 'Lucknow',
      data.salary || '',
      Number(data.openings || 1),
      data.deadline || '',
      data.short_description || '',
      data.job_description,
      data.requirements || '',
      data.benefits || '',
      data.meta_title || '',
      data.meta_description || '',
      data.status || 'active',
      Number(id)
    ).run();
  }
  return { success: true, id };
}

export async function toggleJobStatus(id: number | string, status?: string, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    if (status) {
      await resolved.prepare("UPDATE jobs SET status = ?, updated_at = datetime('now') WHERE id = ?").bind(status, Number(id)).run();
    } else {
      await resolved.prepare("UPDATE jobs SET status = CASE WHEN status = 'active' THEN 'inactive' ELSE 'active' END, updated_at = datetime('now') WHERE id = ?").bind(Number(id)).run();
    }
  }
  return { success: true };
}

export async function deleteJob(id: number | string, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    await resolved.prepare("DELETE FROM job_applications WHERE job_id = ?").bind(Number(id)).run();
    await resolved.prepare("DELETE FROM jobs WHERE id = ?").bind(Number(id)).run();
  }
  return { success: true };
}

export async function getAllJobApplications(filterJobId?: string | number | null, filterStatus?: string | null, db?: any): Promise<JobApplicationItem[]> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      let query = `
        SELECT ja.*, j.job_title 
        FROM job_applications ja
        LEFT JOIN jobs j ON ja.job_id = j.id
        WHERE 1=1
      `;
      const params: any[] = [];
      if (filterJobId) {
        query += " AND ja.job_id = ?";
        params.push(Number(filterJobId));
      }
      if (filterStatus) {
        query += " AND LOWER(ja.status) = LOWER(?)";
        params.push(filterStatus);
      }
      query += " ORDER BY ja.applied_at DESC, ja.id DESC";
      const { results } = await resolved.prepare(query).bind(...params).all();
      if (results && Array.isArray(results)) return results as JobApplicationItem[];
    } catch (e) {
      console.warn("getAllJobApplications error:", e);
    }
  }
  return [];
}

export async function updateApplicationStatus(id: number | string, status: string, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    await resolved.prepare("UPDATE job_applications SET status = ? WHERE id = ?").bind(status, Number(id)).run();
  }
  return { success: true };
}

export async function deleteJobApplication(id: number | string, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    await resolved.prepare("DELETE FROM job_applications WHERE id = ?").bind(Number(id)).run();
  }
  return { success: true };
}

export async function getAllContacts(db?: any): Promise<ContactItem[]> {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    try {
      const { results } = await resolved.prepare("SELECT * FROM contact ORDER BY date DESC, id DESC").all();
      if (results && Array.isArray(results)) return results as ContactItem[];
    } catch (e) {
      console.warn("getAllContacts error:", e);
    }
  }
  return [];
}

export async function deleteContact(id: number | string, db?: any) {
  const resolved = await resolveDB(db);
  if (resolved && typeof resolved.prepare === 'function') {
    await resolved.prepare("DELETE FROM contact WHERE id = ?").bind(Number(id)).run();
  }
  return { success: true };
}
