// DOM elements
const btnAlert = document.getElementById('js-alert');
const openModalLink = document.getElementById('open-modal');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('close-modal');

// Simple browser alert
btnAlert.addEventListener('click', function() {
  // Example: quick notification (browser built-in)
alert("Hello! You are exploring Deep's Photography — where every moment meets the perfect light.");

});

// Open modal (styled popup)
openModalLink.addEventListener('click', function(e) {
e.preventDefault();
showModal();
});

closeModalBtn.addEventListener('click', hideModal);

// Close when clicking outside the modal content
modal.addEventListener('click', function(e) {
    if (e.target === modal) hideModal();
});

// Close on Escape key
window.addEventListener('keydown', function(e) {
if (e.key === 'Escape' && modal.classList.contains('open')) hideModal();
});

function showModal() {
modal.classList.add('open');
  // put focus on modal for accessibility
modal.querySelector('.modal').focus();
  // mark aria-hidden on main if needed (skipped for brevity)
}

function hideModal() {
modal.classList.remove('open');
}