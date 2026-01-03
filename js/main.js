// Dynamic course data and UI logic
const courses = [
  {id: 'ai101', title: 'Intro to AI & ML', level: 'Beginner', duration: '6 weeks', price: 'Free', desc: 'Foundations of machine learning, Python, and hands-on projects.', tag: 'Popular'},
  {id: 'dl201', title: 'Deep Learning with TensorFlow', level: 'Advanced', duration: '8 weeks', price: '$349', desc: 'CNNs, RNNs, Transformers, and production considerations.' , tag: 'New'},
  {id: 'ds150', title: 'Data Science & Visualization', level: 'Intermediate', duration: '6 weeks', price: '$199', desc: 'Data pipelines, EDA, and storytelling with visualizations.'},
  {id: 'fe110', title: 'Full-stack Web & Cloud', level: 'Intermediate', duration: '10 weeks', price: '$299', desc: 'Modern JS, REST APIs, deployment and cloud workflows.'}
];

function renderCourses() {
  const container = document.getElementById('courses-list');
  container.innerHTML = '';
  courses.forEach(c => {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';
    col.innerHTML = `
      <div class="card course-card position-relative h-100">
        ${c.tag ? `<div class="card-badge">${c.tag}</div>` : ''}
        <img src="image/course-placeholder.svg" class="card-img-top" alt="${c.title}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${c.title}</h5>
          <p class="text-muted small mb-2">${c.level} • ${c.duration}</p>
          <p class="card-text">${c.desc}</p>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <strong class="text-primary">${c.price}</strong>
            <button class="btn btn-sm btn-outline-primary" data-id="${c.id}">Details</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

function setupCourseDetails() {
  document.getElementById('courses-list').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-id]');
    if(!btn) return;
    const id = btn.getAttribute('data-id');
    const course = courses.find(c => c.id === id);
    if(!course) return;
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    modalTitle.textContent = course.title;
    modalBody.innerHTML = `
      <p><strong>Level:</strong> ${course.level}</p>
      <p><strong>Duration:</strong> ${course.duration}</p>
      <p>${course.desc}</p>
      <p><strong>Price:</strong> ${course.price}</p>
      `;
    const courseModal = new bootstrap.Modal(document.getElementById('courseModal'));
    courseModal.show();
  });
}


function setupContactForm() {
  const form = document.getElementById('contact-form');
  const result = document.getElementById('form-result');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    result.textContent = '';

    const name = form.name;
    const email = form.email;
    const message = form.message;

    // Reset previous validation state
    [name, email, message].forEach(field => field.classList.remove('is-invalid'));

    let valid = true;
    if(!name.value.trim()) { name.classList.add('is-invalid'); valid = false; }
    if(!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) { email.classList.add('is-invalid'); valid = false; }
    if(!message.value.trim() || message.value.trim().length < 10) { message.classList.add('is-invalid'); valid = false; }

    if(!valid) {
      result.innerHTML = '<div class="text-danger">Please fix the errors above.</div>';
      const firstInvalid = form.querySelector('.is-invalid');
      if(firstInvalid) firstInvalid.focus();
      return;
    }

    // Disable submit and show sending state
    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      // Simulate remote submit delay
      await new Promise(r => setTimeout(r, 900));
      result.innerHTML = '<div class="text-success">Thanks! Your message was sent — we will reply within 2 business days.</div>';
      form.reset();
    } catch (err) {
      console.error(err);
      result.innerHTML = '<div class="text-danger">An error occurred. Please try again later.</div>';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
      setTimeout(() => { result.textContent = ''; }, 6000);
    }
  });
}

function init() {
  renderCourses();
  setupCourseDetails();
  setupContactForm();
  document.getElementById('year').textContent = new Date().getFullYear();
}

// init when DOM ready
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();