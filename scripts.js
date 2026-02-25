// =========================
// Dark Mode Toggle Script
// =========================

document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('dark-mode-toggle');
    if (!toggleBtn) return;

    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    const isDarkMode = savedTheme === 'dark';

    // Apply saved theme
    if (isDarkMode) document.body.classList.add('dark-mode');
    toggleBtn.textContent = isDarkMode ? '☀️' : '🌙';
    toggleBtn.setAttribute('aria-label', isDarkMode ? 'Switch to light mode' : 'Switch to dark mode');

    // Toggle theme on button click
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const nowDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', nowDark ? 'dark' : 'light');
        toggleBtn.textContent = nowDark ? '☀️' : '🌙';
        toggleBtn.setAttribute('aria-label', nowDark ? 'Switch to light mode' : 'Switch to dark mode');
    });
});