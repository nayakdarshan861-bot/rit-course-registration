'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const status = $('#studentStatus');
  let records = [];

  fillSelect(
    $('#studentFilter'),
    courses.map(c => c.title)
  );

  function message(s, error = false) {
    status.textContent = s;
    status.className = error ? 'status-error' : 'status-ok';
  }

  function render() {

    const q = $('#studentSearch').value
      .toLowerCase().trim();

    const cat = $('#studentFilter').value;

    const list = records.filter(r =>
      (!cat || r.course === cat) &&
      (`${r.full_name} ${r.email}`)
        .toLowerCase().includes(q)
    );

    $('#total').textContent =
      `Total Registered Students: ${list.length}`;

    const tbody = $('#studentRows');

    tbody.replaceChildren();

    list.forEach(r => {

      const tr = el('tr');

      [
        r.id,
        r.full_name,
        r.email,
        r.course
      ].forEach(v => {
        tr.append(el('td', '', v ?? ''));
      });

      const td = el('td');
      const d = el('details');

      d.append(el('summary', '', 'View Details'));

      const info = el('p', '',
        Object.entries(r)
          .filter(([k]) =>
            !['id', 'full_name', 'email', 'course']
              .includes(k)
          )
          .map(([k, v]) =>
            `${k.replaceAll('_', ' ')}: ${v ?? ''}`
          )
          .join(' · ')
      );

      d.append(info);
      td.append(d);
      tr.append(td);
      tbody.append(tr);

    });

    if (list.length === 0) {
      message('No registered students found.');
    }
  }

  async function load() {

    try {

      message('Loading registered students...');

      const db = getDB();

      let all = [];

      for (let offset = 0; ; offset += 1000) {

        const { data, error } = await db
          .from('course_registrations')
          .select('*')
          .order('created_at', {
            ascending: false
          })
          .order('id')
          .range(offset, offset + 999);

        if (error) throw error;

        all.push(...data);

        if (data.length < 1000) break;

      }

      records = all;

      message('Registered students loaded successfully.');

      render();

    } catch (e) {

      records = [];

      message(
        'Unable to load students: ' + e.message,
        true
      );

    }

  }

  $('#refresh').onclick = load;

  $('#studentSearch').oninput = render;

  $('#studentFilter').onchange = render;

  load();

});