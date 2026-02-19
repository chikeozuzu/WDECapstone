document.addEventListener('DOMContentLoaded', () => {
    try {
        const activateNav = () => {
            const path = window.location.pathname.split('/').pop() || 'home.html';
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === path);
            });
        };

        activateNav();
    } catch (err) {
        // Safe failure for pages opened from file://
        // eslint-disable-next-line no-console
        console.error('Initialization error', err);
    }
});

// Exported for potential reuse in other scripts (ES6 style)
export const utils = { activateNav: () => {/* noop for now */ } };
