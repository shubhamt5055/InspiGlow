-- Cloudflare D1 SQLite Schema for InspiGlow
CREATE TABLE IF NOT EXISTS contact (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  date TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_title TEXT NOT NULL,
  job_slug TEXT NOT NULL UNIQUE,
  department TEXT NOT NULL,
  job_type TEXT NOT NULL DEFAULT 'Full Time',
  experience TEXT NOT NULL,
  salary TEXT DEFAULT NULL,
  location TEXT NOT NULL DEFAULT 'Lucknow',
  openings INTEGER NOT NULL DEFAULT 1,
  deadline TEXT DEFAULT NULL,
  short_description TEXT DEFAULT NULL,
  job_description TEXT NOT NULL,
  requirements TEXT DEFAULT NULL,
  benefits TEXT DEFAULT NULL,
  meta_title TEXT DEFAULT NULL,
  meta_description TEXT DEFAULT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS job_applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_id INTEGER NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  experience_years TEXT DEFAULT NULL,
  current_salary TEXT DEFAULT NULL,
  expected_salary TEXT DEFAULT NULL,
  resume_path TEXT NOT NULL,
  cover_letter TEXT DEFAULT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  admin_notes TEXT DEFAULT NULL,
  applied_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ns_blog (
  blogid TEXT PRIMARY KEY,
  ns_blogmetatitle TEXT DEFAULT NULL,
  ns_blogmetadescription TEXT DEFAULT NULL,
  blog_title TEXT DEFAULT NULL,
  blog_content TEXT DEFAULT NULL,
  blogurl TEXT DEFAULT NULL,
  img TEXT DEFAULT NULL,
  blockquote TEXT DEFAULT NULL,
  end_content TEXT DEFAULT NULL,
  tags TEXT DEFAULT NULL,
  views INTEGER DEFAULT 0,
  status TEXT DEFAULT 'true',
  created_at TEXT DEFAULT NULL,
  updated_at TEXT DEFAULT NULL,
  blogcategory TEXT NOT NULL,
  likes INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  password TEXT NOT NULL,
  profile_image TEXT NOT NULL
);
