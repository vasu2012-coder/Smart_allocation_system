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
        this.managerProfile = this.loadManagerProfile();
        this.init();
    }

    async init() {
        this.injectChromeStyles();
        this.setupNavigation();
        this.setupChromeActions();
        this.applyManagerProfile();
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

    setupChromeActions() {
        const notificationButton = document.querySelector('.notification-btn');
        const settingsButton = document.querySelector('.user-profile .icon-btn');

        notificationButton?.setAttribute('title', 'Notifications');
        settingsButton?.setAttribute('title', 'Settings');

        notificationButton?.addEventListener('click', (event) => {
            event.stopPropagation();
            this.toggleNotificationPanel();
        });

        settingsButton?.addEventListener('click', (event) => {
            event.stopPropagation();
            this.openSettingsModal();
        });

        document.addEventListener('click', (event) => {
            const panel = document.getElementById('notification-panel');
            if (!panel) return;
            if (!panel.contains(event.target) && !notificationButton?.contains(event.target)) {
                panel.remove();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                document.getElementById('notification-panel')?.remove();
                document.getElementById('settings-modal')?.remove();
            }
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

    loadManagerProfile() {
        const fallback = {
            name: 'Rohit',
            role: 'Program Manager',
            region: 'Mumbai',
            notifications: true,
            themeDensity: 'Comfortable'
        };

        try {
            return {
                ...fallback,
                ...(JSON.parse(localStorage.getItem('managerProfile') || '{}'))
            };
        } catch (error) {
            return fallback;
        }
    }

    saveManagerProfile(profile) {
        this.managerProfile = { ...this.managerProfile, ...profile };
        localStorage.setItem('managerProfile', JSON.stringify(this.managerProfile));
        this.applyManagerProfile();
    }

    applyManagerProfile() {
        const name = document.querySelector('.user-name');
        const role = document.querySelector('.user-role');
        const brandRegion = document.querySelector('.brand-region');

        if (name) name.textContent = this.managerProfile.name;
        if (role) role.textContent = this.managerProfile.role;
        if (brandRegion) brandRegion.textContent = this.managerProfile.region;
    }

    updateNotificationBadge() {
        const badge = document.querySelector('.notification-btn .badge');
        if (!badge) return;
        const unread = window.appData?.metrics?.unreadNotifications || 0;
        badge.textContent = unread;
        badge.style.display = unread > 0 && this.managerProfile.notifications ? '' : 'none';
    }

    async toggleNotificationPanel() {
        const existing = document.getElementById('notification-panel');
        if (existing) {
            existing.remove();
            return;
        }

        if (window.api) {
            try {
                await window.api.loadData();
            } catch (error) {
                this.showApiMessage(`Notifications unavailable: ${error.message}`);
            }
        }

        this.renderNotificationPanel();
    }

    renderNotificationPanel() {
        document.getElementById('notification-panel')?.remove();
        const notifications = window.appData?.notifications || [];
        const panel = document.createElement('div');
        panel.id = 'notification-panel';
        panel.className = 'notification-panel';
        panel.innerHTML = `
            <div class="panel-header">
                <div>
                    <h3>Notifications</h3>
                    <p>${notifications.filter(item => !item.isRead).length} unread alerts</p>
                </div>
                <button class="icon-btn" id="close-notifications" title="Close"><i class="ri-close-line"></i></button>
            </div>
            <div class="panel-list">
                ${notifications.length ? notifications.map(item => `
                    <button class="panel-alert ${item.isRead ? '' : 'unread'}" type="button" data-id="${this.escapeHtml(item.id)}" data-view="${this.escapeHtml(item.payload?.view || '')}">
                        <span class="panel-dot ${this.escapeHtml(item.severity)}"></span>
                        <span>
                            <strong>${this.escapeHtml(item.title)}</strong>
                            <small>${this.escapeHtml(item.message)}</small>
                        </span>
                    </button>
                `).join('') : `<div class="panel-empty">No notifications yet.</div>`}
            </div>
            <div class="panel-footer">
                <button class="btn btn-secondary" id="mark-all-read">Mark All Read</button>
                <button class="btn btn-primary" id="open-dashboard-alerts">Dashboard</button>
            </div>
        `;

        document.body.appendChild(panel);
        document.getElementById('close-notifications')?.addEventListener('click', () => panel.remove());
        document.getElementById('open-dashboard-alerts')?.addEventListener('click', () => {
            panel.remove();
            this.navigateTo('dashboard');
        });
        document.getElementById('mark-all-read')?.addEventListener('click', async () => {
            await this.markAllNotificationsRead();
        });

        panel.querySelectorAll('.panel-alert').forEach(button => {
            button.addEventListener('click', async () => {
                await this.markNotificationRead(button.dataset.id);
                const view = button.dataset.view;
                panel.remove();
                if (view && this.views[view]) this.navigateTo(view);
            });
        });
    }

    async markNotificationRead(notificationId) {
        if (!notificationId || !window.api) return;
        await window.api.markNotificationRead(notificationId);
        await window.api.loadData();
        this.updateNotificationBadge();
        if (this.currentView === 'dashboard') this.navigateTo('dashboard');
    }

    async markAllNotificationsRead() {
        const unread = (window.appData?.notifications || []).filter(item => !item.isRead);
        for (const item of unread) {
            await window.api.markNotificationRead(item.id);
        }
        await window.api.loadData();
        this.updateNotificationBadge();
        this.renderNotificationPanel();
        if (this.currentView === 'dashboard') this.navigateTo('dashboard');
    }

    openSettingsModal() {
        document.getElementById('settings-modal')?.remove();
        const modal = document.createElement('div');
        modal.id = 'settings-modal';
        modal.className = 'settings-backdrop';
        modal.innerHTML = `
            <div class="settings-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
                <div class="settings-header">
                    <div>
                        <h3 id="settings-title">Settings</h3>
                        <p>Manager profile and dashboard preferences</p>
                    </div>
                    <button class="icon-btn" id="close-settings" title="Close"><i class="ri-close-line"></i></button>
                </div>
                <form id="settings-form">
                    <div class="grid-2 settings-grid">
                        <div class="form-group">
                            <label class="form-label" for="manager-name">Manager Name</label>
                            <input class="form-control" id="manager-name" name="name" value="${this.escapeHtml(this.managerProfile.name)}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="manager-role">Role</label>
                            <select class="form-control" id="manager-role" name="role">
                                ${['Program Manager', 'Field Coordinator', 'Volunteer Lead', 'Admin'].map(role => `
                                    <option value="${role}" ${role === this.managerProfile.role ? 'selected' : ''}>${role}</option>
                                `).join('')}
                            </select>
                        </div>
                    </div>
                    <div class="grid-2 settings-grid">
                        <div class="form-group">
                            <label class="form-label" for="manager-region">Region</label>
                            <input class="form-control" id="manager-region" name="region" value="${this.escapeHtml(this.managerProfile.region)}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="theme-density">Dashboard Density</label>
                            <select class="form-control" id="theme-density" name="themeDensity">
                                ${['Comfortable', 'Compact'].map(value => `
                                    <option value="${value}" ${value === this.managerProfile.themeDensity ? 'selected' : ''}>${value}</option>
                                `).join('')}
                            </select>
                        </div>
                    </div>
                    <label class="settings-toggle">
                        <input type="checkbox" name="notifications" ${this.managerProfile.notifications ? 'checked' : ''}>
                        <span>Show notification badge and alerts</span>
                    </label>
                    <div class="settings-meta">
                        <span>Backend</span>
                        <code>${this.escapeHtml(window.api?.baseUrl || 'Not connected')}</code>
                    </div>
                    <div class="settings-actions">
                        <button type="button" class="btn btn-secondary" id="reset-manager">Reset</button>
                        <button type="submit" class="btn btn-primary">Save Settings</button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modal);
        document.getElementById('manager-name')?.focus();
        document.getElementById('close-settings')?.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (event) => {
            if (event.target === modal) modal.remove();
        });
        document.getElementById('reset-manager')?.addEventListener('click', () => {
            localStorage.removeItem('managerProfile');
            this.managerProfile = this.loadManagerProfile();
            this.applyManagerProfile();
            this.updateNotificationBadge();
            modal.remove();
        });
        document.getElementById('settings-form')?.addEventListener('submit', (event) => {
            event.preventDefault();
            const form = new FormData(event.target);
            this.saveManagerProfile({
                name: String(form.get('name') || 'Rohit').trim(),
                role: String(form.get('role') || 'Program Manager'),
                region: String(form.get('region') || 'Mumbai').trim(),
                themeDensity: String(form.get('themeDensity') || 'Comfortable'),
                notifications: form.get('notifications') === 'on'
            });
            this.updateNotificationBadge();
            modal.remove();
        });
    }

    injectChromeStyles() {
        if (document.getElementById('chrome-action-styles')) return;
        const style = document.createElement('style');
        style.id = 'chrome-action-styles';
        style.textContent = `
            .notification-panel {
                position: fixed;
                top: 72px;
                right: 40px;
                z-index: 80;
                width: min(390px, calc(100vw - 32px));
                background: var(--bg-surface-solid);
                border: 1px solid var(--border-highlight);
                border-radius: var(--radius-lg);
                box-shadow: var(--shadow-md);
                overflow: hidden;
            }
            .panel-header, .settings-header {
                display: flex;
                align-items: flex-start;
                justify-content: space-between;
                gap: 16px;
                padding: 18px;
                border-bottom: 1px solid var(--border);
            }
            .panel-header h3, .settings-header h3 {
                font-family: var(--font-heading);
                font-size: 20px;
                margin-bottom: 4px;
            }
            .panel-header p, .settings-header p {
                color: var(--text-muted);
                font-size: 12px;
            }
            .panel-list {
                max-height: 360px;
                overflow-y: auto;
                padding: 10px;
            }
            .panel-alert {
                width: 100%;
                display: flex;
                align-items: flex-start;
                gap: 12px;
                color: inherit;
                background: transparent;
                border: 1px solid transparent;
                border-radius: var(--radius-md);
                padding: 12px;
                text-align: left;
                cursor: pointer;
            }
            .panel-alert:hover, .panel-alert.unread {
                background: rgba(99, 102, 241, 0.08);
                border-color: var(--border);
            }
            .panel-alert strong {
                display: block;
                font-size: 13px;
                margin-bottom: 4px;
            }
            .panel-alert small {
                color: var(--text-muted);
                line-height: 1.35;
            }
            .panel-dot {
                width: 9px;
                height: 9px;
                border-radius: 50%;
                margin-top: 5px;
                background: var(--accent-primary);
                flex: 0 0 auto;
            }
            .panel-dot.urgent { background: var(--status-urgent); }
            .panel-dot.success { background: var(--status-success); }
            .panel-dot.warning { background: var(--status-warning); }
            .panel-footer, .settings-actions {
                display: flex;
                justify-content: flex-end;
                gap: 12px;
                padding: 14px 18px;
                border-top: 1px solid var(--border);
            }
            .panel-empty {
                color: var(--text-muted);
                padding: 18px;
                text-align: center;
            }
            .settings-backdrop {
                position: fixed;
                inset: 0;
                z-index: 90;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 24px;
                background: rgba(0, 0, 0, 0.55);
                backdrop-filter: blur(8px);
            }
            .settings-dialog {
                width: min(680px, 100%);
                background: var(--bg-surface-solid);
                border: 1px solid var(--border-highlight);
                border-radius: var(--radius-lg);
                box-shadow: var(--shadow-md);
                overflow: hidden;
            }
            .settings-dialog form {
                padding: 20px;
            }
            .settings-grid {
                gap: 16px;
            }
            .settings-toggle {
                display: flex;
                align-items: center;
                gap: 10px;
                margin: 4px 0 18px;
                color: var(--text-secondary);
            }
            .settings-toggle input {
                width: 18px;
                height: 18px;
                accent-color: var(--accent-primary);
            }
            .settings-meta {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                padding: 12px 14px;
                border: 1px solid var(--border);
                border-radius: var(--radius-md);
                color: var(--text-muted);
                background: rgba(255,255,255,0.03);
            }
            .settings-meta code {
                color: var(--accent-secondary);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            @media (max-width: 760px) {
                .notification-panel { right: 16px; top: 76px; }
                .settings-grid { grid-template-columns: 1fr; }
            }
        `;
        document.head.appendChild(style);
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
