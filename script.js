// script.js
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');

  if (searchInput) {
    searchInput.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') {
        const value = e.target.value.toLowerCase();
        if (value.includes('lawyer')) {
          window.location.href = 'answer.html#lawyer';
        } else if (value.includes('contact')) {
          window.location.href = 'answer.html#contact';
        }
      }
    });
  }
});
