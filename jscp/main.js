// Logic for personal birthday gift project

// Simple initialization for the gift website
document.addEventListener('DOMContentLoaded', function () {
    const settingsHint = document.getElementById('settingsHint');
    if (settingsHint) {
        setTimeout(() => {
            settingsHint.style.display = 'none';
        }, 3000);
    }

    // Load initial settings
    if (window.settings) {
        console.log('Project initialized with settings:', window.settings);
    }
});

