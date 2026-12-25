# CourseHub

A responsive, eight-page educational course registration portal. The catalogue contains **40 unique courses** in 12 categories. All course data is maintained in `courses-data.js`; the catalogue, category links and registration dropdown use the same data.

## Run locally
1. Extract the ZIP. Open the `CourseHub` folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension by Ritwick Dey from Extensions.
3. Right-click `index.html` → **Open with Live Server**. Use the browser URL shown, usually `http://127.0.0.1:5500`.
4. Internet access is needed for the Supabase JavaScript CDN and database. The site can be browsed before configuration; registrations require a configured database.

## Connect Supabase
1. Create a project at https://supabase.com/dashboard .
2. Open SQL Editor, paste the complete `database_setup.sql`, and run it once on a new project.
3. In Project Settings → API (or Connect), copy the project URL and public **publishable/anon** key. Edit `config.js` and replace both placeholders. Use the base project URL, not `/rest/v1/`. Never put a service-role or secret key in frontend code.
4. Reload Live Server. Choose a course, click Register Now, fill the form and submit. A reference UUID appears on success. One email can register once (case-insensitive). Check the table in the Supabase dashboard using fictional test data.
5. To enable the Students page, create an administrator user in Authentication → Users in the Supabase dashboard. Set that user's **app_metadata** to include `{"role":"admin"}` using a trusted admin operation (dashboard if supported, otherwise the Supabase Admin API from a trusted server). Do not use user-editable user_metadata for authorization. Sign in with that user's email and password on Students. After changing app_metadata, sign out and sign in again to refresh the token. No public student read policy is enabled. Normal authenticated users cannot read records. Never share administrator credentials.

## Contact form
The contact form is a local demonstration: it saves the latest enquiry in browser localStorage on that device, not to a server or email inbox. The success message explicitly states this. Replace the sample contact details and implement a secure backend before accepting real enquiries. Do not enter sensitive information in the demo.

## Features
- Separate pages: Home, About, Courses, Departments, Facilities, Registration, Students, Contact.
- Search and category filters, horizontal course scrolling and arrows, details, and preselected registration links.
- Responsive navigation, scroll reveal, animated counters, motion-aware effects and back-to-top.
- Form validation, duplicate email constraint, private administrator-only records with RLS.
- Sample testimonials, facility descriptions and contact details are illustrative.

## Security and deployment
The public insert policy permits submissions without login. This is suitable for a classroom demonstration, not a production intake system: add server-side validation, abuse prevention (CAPTCHA and rate limiting), consent, retention and privacy controls before collecting real data. No service-role key belongs in the browser. Never disable RLS or enable public reads of student records. Static hosting such as GitHub Pages can host the frontend; configure Supabase separately and use HTTPS. Do not commit private credentials. The SQL is intended for a fresh database, not an existing schema migration.

## Testing checklist
- Open all eight navigation links, including on a narrow screen.
- Search for Python, choose a category, clear filters, and use both carousel arrows.
- Open View Details and Register Now; verify the selected course in the form.
- Try an invalid email and a mobile number with fewer than ten digits.
- With Supabase configured, submit a fictional registration, then try the same email again.
- Sign in as an administrator to search, filter and refresh records; verify a non-admin cannot read them.
- Test reduced-motion settings and keyboard navigation.

## Files
`style.css`: shared theme and responsive styles; `main.js`: navigation, catalogue and effects; `register.js`: form submission; `students.js`: authenticated record viewer; `config.js`: public connection settings; `courses-data.js`: catalogue; `database_setup.sql`: schema and policies.
