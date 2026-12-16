const params = new URLSearchParams(location.search);

// Job filter (Jobs page)
const filter = document.getElementById('filter');
if (filter) {
  const apply = () => {
    const q = filter.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('.job').forEach(job => {
      job.hidden = !job.textContent.toLowerCase().includes(q);
      if (!job.hidden) shown++;
    });
    document.getElementById('none').hidden = shown > 0;
  };
  filter.value = params.get('q') || '';
  filter.addEventListener('input', apply);
  apply();
}

// Contact form (Contact page)
const form = document.getElementById('contact');
if (form) {
  if (params.get('job')) form.subject.value = 'Application: ' + params.get('job');
  // show each error message right after its field
  form.querySelectorAll('.invalid-feedback').forEach(msg => {
    const field = msg.previousElementSibling;
    field.classList.remove('mb-3');
    msg.classList.add('mb-3');
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = form.checkValidity();
    form.classList.add('was-validated');
    document.getElementById('done').hidden = !ok;
    if (ok) { form.reset(); form.classList.remove('was-validated'); }
  });
}
