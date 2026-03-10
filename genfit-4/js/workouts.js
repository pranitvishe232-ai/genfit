// GenFit — Workouts JS

function filterWorkouts(category, btn) {
  // Update active button
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  const cards = document.querySelectorAll('.workout-card');
  cards.forEach(card => {
    const cat = card.getAttribute('data-category');
    if (category === 'all' || cat === category) {
      card.style.display = 'block';
      card.style.animation = 'fadeUp 0.4s ease both';
    } else {
      card.style.display = 'none';
    }
  });
}

function showWorkoutDetail(name, category, exercises) {
  const modal = document.getElementById('workoutModal');
  const content = document.getElementById('modalContent');

  const exerciseList = exercises.map(e => `<li>${e}</li>`).join('');
  content.innerHTML = `
    <div class="modal-tag">${category}</div>
    <h2>${name}</h2>
    <ul class="modal-exercises">${exerciseList}</ul>
    <button class="modal-start" onclick="alert('Starting ${name}! Track your workout in the app.')">
      Start This Program →
    </button>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('workoutModal').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
