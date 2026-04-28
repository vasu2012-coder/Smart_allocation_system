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

    async init() {
        this.setupNavigation();
        await this.refreshData(false);

        const hash = window.location.hash.replace('#', '');
        if (hash && this.views[hash]) {
            this.navigateTo(hash);
        } else {
            this.navigateTo('dashboard');
        }
    }

    setupNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const view = item.getAttribute('data-view');
                if (view) this.navigateTo(view);
            });
        });
    }

    async refreshData(renderCurrent = true) {
        if (!window.api) return;

        try {
            await window.api.loadData();
            this.updateNotificationBadge();
            this.clearApiMessage();
            if (renderCurrent) this.navigateTo(this.currentView);
        } catch (error) {
            this.showApiMessage(`Backend not connected: ${error.message}`);
        }
    }

    navigateTo(viewName) {
        if (!this.views[viewName]) return;

        document.querySelectorAll('.nav-item').forEach(item => {
            if (item.getAttribute('data-view') === viewName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        this.updateNotificationBadge();
        const container = document.getElementById('view-container');
        container.style.opacity = 0;

        setTimeout(() => {
            container.innerHTML = this.views[viewName]();
            this.currentView = viewName;
            window.location.hash = viewName;

            const viewElement = container.querySelector('.view');
            if (viewElement) {
                viewElement.classList.add('active');
            }

            this.bindViewEvents(viewName);
            container.style.opacity = 1;
        }, 150);
    }

    bindViewEvents(viewName) {
        if (viewName === 'dashboard' && window.bindDashboardView) {
            window.bindDashboardView();
        }
        if (viewName === 'data-entry' && window.bindDataEntryForm) {
            window.bindDataEntryForm();
        }
        if (viewName === 'tasks' && window.bindTasksView) {
            window.bindTasksView();
        }
        if (viewName === 'volunteers' && window.bindVolunteersView) {
            window.bindVolunteersView();
        }
    }

    updateNotificationBadge() {
        const badge = document.querySelector('.notification-btn .badge');
        if (!badge) return;
        const unread = window.appData?.metrics?.unreadNotifications || 0;
        badge.textContent = unread;
        badge.style.display = unread > 0 ? '' : 'none';
    }
    getStatusBadge(severity) {
        const lower = String(severity || '').toLowerCase();
        let cls = 'normal';
        let icon = 'ri-information-line';
        if (lower === 'urgent') { cls = 'urgent'; icon = 'ri-error-warning-line'; }
        if (lower === 'high') { cls = 'high'; icon = 'ri-alert-line'; }
        if (lower === 'completed') { cls = 'success'; icon = 'ri-check-line'; }

        return `<span class="status ${cls}"><i class="${icon}"></i>${this.escapeHtml(severity || 'Normal')}</span>`;
    }

    escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    showApiMessage(message) {
        const topbar = document.querySelector('.topbar');
        if (!topbar) return;
        let banner = document.getElementById('api-status-banner');
        if (!banner) {
            banner = document.createElement('div');
            banner.id = 'api-status-banner';
            banner.style.cssText = 'position:absolute;top:72px;right:24px;z-index:20;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.35);color:#fecaca;padding:10px 14px;border-radius:8px;font-size:13px;max-width:420px;';
            document.body.appendChild(banner);
        }
        banner.textContent = message;
    }

    clearApiMessage() {
        document.getElementById('api-status-banner')?.remove();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});




