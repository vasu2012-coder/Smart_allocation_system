// Global App Controller
class App {
    constructor() {
        this.currentView = 'dashboard';
        this.views = {
            'dashboard': () => renderDashboard(),
            'data-entry': () => renderDataEntry(),
            'volunteers': () => renderVolunteers(),
            'tasks': () => renderTasks()
        };
        
        this.init();
    }

    init() {
        // Setup navigation listeners
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const view = item.getAttribute('data-view');
                if (view) this.navigateTo(view);
            });
        });

        // Handle initial route
        const hash = window.location.hash.replace('#', '');
        if (hash && this.views[hash]) {
            this.navigateTo(hash);
        } else {
            this.navigateTo('dashboard');
        }
    }

    navigateTo(viewName) {
        if (!this.views[viewName]) return;

        // Update nav UI
        document.querySelectorAll('.nav-item').forEach(item => {
            if (item.getAttribute('data-view') === viewName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        const container = document.getElementById('view-container');
        
        // Hide current with a slight fade out, then render new
        container.style.opacity = 0;
        
        setTimeout(() => {
            container.innerHTML = this.views[viewName]();
            this.currentView = viewName;
            
            // Trigger entry animations if any
            const viewElement = container.querySelector('.view');
            if (viewElement) {
                viewElement.classList.add('active');
            }

            container.style.opacity = 1;
        }, 150); // wait for fade out
    }

    // Utility to get status badge HTML
    getStatusBadge(severity) {
        const lower = severity.toLowerCase();
        let cls = 'normal';
        let icon = 'ri-information-line';
        if (lower === 'urgent') { cls = 'urgent'; icon = 'ri-error-warning-line'; }
        if (lower === 'high') { cls = 'high'; icon = 'ri-alert-line'; }
        if (lower === 'completed') { cls = 'success'; icon = 'ri-check-line'; }
        
        return `<span class="status ${cls}"><i class="${icon}"></i>${severity}</span>`;
    }
}

// Ensure views are ready when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
