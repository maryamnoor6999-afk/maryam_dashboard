// Theme Switcher
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (this.themeToggle) {
            this.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
    }
}

// Digital Clock
class TimeManager {
    constructor() {
        this.clockElement = document.getElementById('digitalClock');
        this.init();
    }

    init() {
        if (this.clockElement) {
            this.updateClock();
            setInterval(() => this.updateClock(), 1000);
        }
    }

    updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour12: true,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        if (this.clockElement) {
            this.clockElement.textContent = timeString;
        }
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    new ThemeManager();
    new TimeManager();
});