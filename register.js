
'use strict';

document.addEventListener('DOMContentLoaded', () => {

    const form = document.querySelector('#registration');
    const select = document.querySelector('#courseSelect');
    const status = document.querySelector('#regStatus');

    // Load all available courses
    fillSelect(select, courses.map(c => c.title));

    // Automatically select course from URL
    const chosen = new URLSearchParams(location.search).get('course');

    if (courses.some(c => c.title === chosen)) {
        select.value = chosen;
    }

    // Prevent future dates of birth
    const dob = form.elements.date_of_birth;
    const now = new Date();

    dob.max = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('-');

    // Handle student registration
    form.addEventListener('submit', async (e) => {

        e.preventDefault();

        if (!form.reportValidity()) return;

        const button = form.querySelector('[type="submit"]');

        button.disabled = true;
        status.className = '';
        status.textContent = 'Checking registration...';

        try {

            // Collect registration details
            const data = Object.fromEntries(new FormData(form));

            data.full_name = data.full_name.trim();
            data.email = data.email.trim().toLowerCase();
            data.course = data.course.trim();

            // Validate selected course
            if (!courses.some(c => c.title === data.course)) {
                throw new Error('Please select a valid course.');
            }

            // Check duplicate registration
            const { data: existing, error: checkError } = await getDB()
                .from('course_registrations')
                .select('registration_id')
                .eq('email', data.email)
                .eq('course', data.course)
                .limit(1);

            if (checkError) throw checkError;

            if (existing && existing.length > 0) {
                throw new Error(
                    'Already Registered! You have already registered for this course using this email address.'
                );
            }

            // Generate registration UUID internally
            const reference = crypto.randomUUID();

            // Save student details to Supabase
            const { error } = await getDB()
                .from('course_registrations')
                .insert({
                    ...data,
                    registration_id: reference
                });

            if (error) {

                if (error.code === '23505') {
                    throw new Error(
                        'Already Registered! You have already registered for this course.'
                    );
                }

                throw error;
            }

            // Reset form
            form.reset();

            // Show success message
            status.className = 'status-ok';
            status.textContent = 'Registration submitted successfully!';

        } catch (err) {

            status.className = 'status-error';

            status.textContent =
                err.message || 'Registration failed. Please try again.';

        } finally {

            button.disabled = false;

        }
    });

    // Clear message when form is manually reset
    form.addEventListener('reset', () => {
        status.textContent = '';
        status.className = '';
    });

});
