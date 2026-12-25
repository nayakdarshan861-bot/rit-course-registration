-- Run in Supabase SQL Editor on a new project.
-- Admin authorization uses server-controlled app_metadata.role = 'admin'.
create table public.course_registrations (
 id uuid primary key,
 full_name text not null, email text not null, mobile text not null,
 date_of_birth date not null, gender text not null, address text not null,
 state text not null, district text not null, qualification text not null,
 college text not null, department text not null, semester text not null,
 course text not null, mode text not null, knowledge text not null, reason text not null,
 created_at timestamptz not null default now(),
 constraint mobile_10_digits check (mobile ~ '^[0-9]{10}$'),
 constraint email_format check (email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 constraint name_length check (char_length(full_name) between 1 and 120)
);
create unique index course_registrations_email_unique on public.course_registrations (lower(trim(email)));
alter table public.course_registrations enable row level security;
revoke all on public.course_registrations from anon, authenticated;
grant insert (id,full_name,email,mobile,date_of_birth,gender,address,state,district,qualification,college,department,semester,course,mode,knowledge,reason) on public.course_registrations to anon, authenticated;
grant select on public.course_registrations to authenticated;
create policy registration_insert on public.course_registrations for insert to anon, authenticated with check (true);
create policy admin_read on public.course_registrations for select to authenticated using ((select auth.jwt()->'app_metadata'->>'role') = 'admin');
-- No public SELECT, UPDATE or DELETE policies. Do not enable public read.
-- For production add CAPTCHA/rate limiting through a server-side endpoint before insertion.
