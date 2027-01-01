/* ==========================================================================
   SaaS UI Utilities: Theme Toggle, Sidebar Collapse, Toast Notifications
   ========================================================================== */
(function () {
    const THEME_KEY = 'fda_saas_theme';

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_KEY, theme);
        const btn = document.getElementById('themeToggleBtn');
        if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    window.toggleSaasTheme = function () {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    };

    window.showSaasToast = function (message, type = 'info', duration = 3500) {
        let container = document.querySelector('.saas-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'saas-toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = `saas-toast ${type}`;
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(24px)';
            toast.style.transition = 'all 0.25s ease';
            setTimeout(() => toast.remove(), 260);
        }, duration);
    };

    document.addEventListener('DOMContentLoaded', () => {
        const saved = localStorage.getItem(THEME_KEY) || 'light';
        applyTheme(saved);
    });
})();
