function renderDashboard() {
    const { metrics, needs, notifications = [], analytics = {} } = window.appData;
    const urgentNeeds = [...needs].sort((a, b) => b.score - a.score).slice(0, 3);
    const highRiskLocations = analytics.highRiskLocations || [];
    const skillDemand = analytics.skillDemand || [];

    return `
        <div class="view dashboard-view">
            <h1 class="page-title">Resource Dashboard</h1>
            <p class="page-subtitle">Real-time overview of community needs, deployment pressure, and impact.</p>

            <div class="grid-4" style="margin-bottom: 32px;">
                <div class="card metric-card">
                    <div class="metric-icon" style="background: var(--status-info-bg); color: var(--status-info)">
                        <i class="ri-radar-fill"></i>
                    </div>
                    <div class="metric-info">
                        <h3>Active Needs</h3>
                        <p class="value">${metrics.activeNeeds}</p>
                    </div>
                </div>
                <div class="card metric-card">
                    <div class="metric-icon" style="background: var(--status-urgent-bg); color: var(--status-urgent)">
                        <i class="ri-alert-fill"></i>
                    </div>
                    <div class="metric-info">
                        <h3>Unmet Urgent</h3>
                        <p class="value">${metrics.unmetUrgent}</p>
                    </div>
                </div>
                <div class="card metric-card">
                    <div class="metric-icon" style="background: var(--accent-secondary-glow); color: var(--accent-secondary)">
                        <i class="ri-team-fill"></i>
                    </div>
                    <div class="metric-info">
                        <h3>Active Volunteers</h3>
                        <p class="value">${metrics.activeVolunteers}</p>
                    </div>
                </div>
                <div class="card metric-card">
                    <div class="metric-icon" style="background: var(--accent-primary-glow); color: var(--accent-primary)">
                        <i class="ri-heart-pulse-fill"></i>
                    </div>
                    <div class="metric-info">
                        <h3>People Reached</h3>
                        <p class="value">${metrics.peopleReachedEstimate}</p>
                    </div>
                </div>
            </div>

            <div class="grid-2" style="margin-bottom: 32px;">
                <div class="card list-card">
                    <div class="card-header">
                        <h2><i class="ri-fire-line" style="color: var(--status-urgent)"></i> Priority Needs Engine</h2>
                        <button class="btn btn-secondary" onclick="app.navigateTo('tasks')">See All</button>
                    </div>
                    <div class="priority-list">
                        ${urgentNeeds.map((need, index) => `
                            <div class="list-item">
                                <div class="rank">#${index + 1}</div>
                                <div class="item-details">
                                    <h4>${window.app.escapeHtml(need.category)}</h4>
                                    <p>${window.app.escapeHtml(need.location)} &bull; ${window.app.escapeHtml(need.date)}</p>
                                </div>
                                <div class="item-status">${window.app.getStatusBadge(need.severity)}</div>
                                <div class="score-badge">Score: ${need.score}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="card alerts-card">
                    <div class="card-header">
                        <h2><i class="ri-notification-3-line" style="color: var(--accent-primary)"></i> Operations Alerts</h2>
                        <span class="score-badge">${metrics.unreadNotifications || 0} unread</span>
                    </div>
                    <div class="alert-list">
                        ${notifications.length ? notifications.slice(0, 4).map(item => `
                            <button class="alert-item ${item.isRead ? '' : 'unread'}" type="button" data-notification-id="${window.app.escapeHtml(item.id)}">
                                <span class="alert-dot ${window.app.escapeHtml(item.severity)}"></span>
                                <span>
                                    <strong>${window.app.escapeHtml(item.title)}</strong>
                                    <small>${window.app.escapeHtml(item.message)}</small>
                                </span>
                            </button>
                        `).join('') : `<div class="empty-state">No alerts yet.</div>`}
                    </div>
                </div>
            </div>

            <div class="grid-2">
                <div class="card insight-card">
                    <div class="card-header">
                        <h2><i class="ri-bar-chart-box-line" style="color: var(--accent-secondary)"></i> Impact Intelligence</h2>
                    </div>
                    <div class="insight-grid">
                        <div>
                            <span>Completion Rate</span>
                            <strong>${metrics.completionRate || 0}%</strong>
                        </div>
                        <div>
                            <span>Avg Match Score</span>
                            <strong>${analytics.averageMatchScore || 0}%</strong>
                        </div>
                        <div>
                            <span>Active Assignments</span>
                            <strong>${metrics.activeAssignments || 0}</strong>
                        </div>
                    </div>
                    <div class="skill-demand">
                        ${(skillDemand.length ? skillDemand : [{ skill: 'No open skill gaps', openNeeds: 0 }]).slice(0, 4).map(item => `
                            <div class="bar-row">
                                <span>${window.app.escapeHtml(item.skill)}</span>
                                <div><i style="width:${Math.min(100, item.openNeeds * 34)}%"></i></div>
                                <b>${item.openNeeds}</b>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="card map-card">
                    <div class="card-header">
                        <h2><i class="ri-map-pin-line" style="color: var(--accent-secondary)"></i> High-Risk Locations</h2>
                    </div>
                    <div class="location-list">
                        ${(highRiskLocations.length ? highRiskLocations : [{ location: 'No active risk zones', open: 0, assigned: 0, completed: 0 }]).slice(0, 5).map(item => `
                            <div class="location-row">
                                <span>${window.app.escapeHtml(item.location)}</span>
                                <small>${item.open} open &bull; ${item.assigned} assigned &bull; ${item.completed} completed</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>

        <style>
            .metric-card { display: flex; align-items: center; gap: 16px; padding: 20px; }
            .metric-icon { width: 48px; height: 48px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 24px; }
            .metric-info h3 { font-size: 13px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }
            .metric-info .value { font-size: 28px; font-weight: 700; font-family: var(--font-heading); color: var(--text-primary); line-height: 1.2; }
            .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 12px; gap: 12px; }
            .card-header h2 { font-size: 18px; font-weight: 600; display: flex; align-items: center; gap: 8px; }
            .list-item { display: flex; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--border); }
            .list-item:last-child { border-bottom: none; }
            .rank { font-size: 20px; font-weight: 700; color: rgba(255,255,255,0.2); margin-right: 16px; width: 30px; }
            .item-details { flex: 1; }
            .item-details h4 { font-size: 15px; margin-bottom: 4px; }
            .item-details p { font-size: 13px; color: var(--text-muted); }
            .score-badge { margin-left: 16px; background: rgba(99, 102, 241, 0.1); color: var(--accent-primary); padding: 4px 8px; border-radius: var(--radius-sm); font-size: 12px; font-weight: 600; white-space: nowrap; }
            .alert-list { display: flex; flex-direction: column; gap: 10px; }
            .alert-item { width: 100%; display: flex; gap: 12px; align-items: flex-start; border: 1px solid var(--border); background: rgba(255,255,255,0.02); color: inherit; border-radius: var(--radius-md); padding: 12px; text-align: left; cursor: pointer; }
            .alert-item.unread { border-color: var(--border-highlight); background: rgba(99, 102, 241, 0.08); }
            .alert-item strong { display: block; font-size: 13px; margin-bottom: 4px; }
            .alert-item small { color: var(--text-muted); line-height: 1.35; }
            .alert-dot { width: 9px; height: 9px; border-radius: 50%; margin-top: 5px; background: var(--accent-primary); flex: 0 0 auto; }
            .alert-dot.urgent { background: var(--status-urgent); }
            .alert-dot.success { background: var(--status-success); }
            .alert-dot.warning { background: #f59e0b; }
            .insight-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 20px; }
            .insight-grid div { border: 1px solid var(--border); border-radius: var(--radius-md); padding: 14px; background: rgba(255,255,255,0.02); }
            .insight-grid span { color: var(--text-muted); font-size: 12px; display: block; margin-bottom: 8px; }
            .insight-grid strong { font-size: 24px; font-family: var(--font-heading); }
            .skill-demand, .location-list { display: flex; flex-direction: column; gap: 12px; }
            .bar-row { display: grid; grid-template-columns: 130px 1fr 26px; gap: 10px; align-items: center; font-size: 13px; }
            .bar-row div { height: 8px; background: rgba(255,255,255,0.06); border-radius: var(--radius-full); overflow: hidden; }
            .bar-row i { display: block; height: 100%; background: var(--accent-secondary); border-radius: var(--radius-full); }
            .location-row { display: flex; justify-content: space-between; gap: 12px; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-md); background: rgba(255,255,255,0.02); }
            .location-row small { color: var(--text-muted); }
            .empty-state { color: var(--text-muted); font-size: 13px; }
        </style>
    `;
}

window.bindDashboardView = function bindDashboardView() {
    document.querySelectorAll('.alert-item').forEach(item => {
        item.addEventListener('click', async () => {
            if (!item.classList.contains('unread')) return;
            await window.api.markNotificationRead(item.dataset.notificationId);
            await window.api.loadData();
            window.app.navigateTo('dashboard');
        });
    });
};
