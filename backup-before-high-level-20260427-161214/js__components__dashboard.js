function renderDashboard() {
    const { metrics, needs } = window.appData;
    
    // Sort and get top urgent needs
    const urgentNeeds = [...needs]
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

    return `
        <div class="view dashboard-view">
            <h1 class="page-title">Resource Dashboard</h1>
            <p class="page-subtitle">Real-time overview of community needs and active deployments.</p>

            <!-- Metrics Level -->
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
                        <i class="ri-timer-flash-fill"></i>
                    </div>
                    <div class="metric-info">
                        <h3>Avg. Deployment</h3>
                        <p class="value">${metrics.avgDeploymentTime}</p>
                    </div>
                </div>
            </div>

            <div class="grid-2">
                <!-- Priority List -->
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
                                    <h4>${need.category}</h4>
                                    <p>${need.location} &bull; ${need.date}</p>
                                </div>
                                <div class="item-status">
                                    ${window.app.getStatusBadge(need.severity)}
                                </div>
                                <div class="score-badge">
                                    Score: ${need.score}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Recent Activity / Map Placeholder -->
                <div class="card map-card">
                    <div class="card-header">
                        <h2><i class="ri-map-pin-line" style="color: var(--accent-secondary)"></i> Geographic Deployment</h2>
                    </div>
                    <div class="map-placeholder">
                        <div class="radar-pulse"></div>
                        <div class="map-overlay">
                            <span>Live Map Feed Active</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <style>
            .metric-card {
                display: flex;
                align-items: center;
                gap: 16px;
                padding: 20px;
            }
            .metric-icon {
                width: 48px;
                height: 48px;
                border-radius: var(--radius-md);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 24px;
            }
            .metric-info h3 {
                font-size: 13px;
                color: var(--text-secondary);
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .metric-info .value {
                font-size: 28px;
                font-weight: 700;
                font-family: var(--font-heading);
                color: var(--text-primary);
                line-height: 1.2;
            }

            .card-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                border-bottom: 1px solid var(--border);
                padding-bottom: 12px;
            }
            .card-header h2 {
                font-size: 18px;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .list-item {
                display: flex;
                align-items: center;
                padding: 16px 0;
                border-bottom: 1px solid var(--border);
            }
            .list-item:last-child {
                border-bottom: none;
            }
            .rank {
                font-size: 20px;
                font-weight: 700;
                color: rgba(255,255,255,0.2);
                margin-right: 16px;
                width: 30px;
            }
            .item-details {
                flex: 1;
            }
            .item-details h4 {
                font-size: 15px;
                margin-bottom: 4px;
            }
            .item-details p {
                font-size: 13px;
                color: var(--text-muted);
            }
            .score-badge {
                margin-left: 16px;
                background: rgba(99, 102, 241, 0.1);
                color: var(--accent-primary);
                padding: 4px 8px;
                border-radius: var(--radius-sm);
                font-size: 12px;
                font-weight: 600;
            }

            .map-placeholder {
                background: linear-gradient(135deg, #1e293b, #0f172a);
                border-radius: var(--radius-md);
                height: 300px;
                position: relative;
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .radar-pulse {
                width: 100px;
                height: 100px;
                border-radius: 50%;
                background: var(--accent-secondary-glow);
                animation: pulse 2s infinite;
            }
            @keyframes pulse {
                0% { transform: scale(0.5); opacity: 1; }
                100% { transform: scale(2.5); opacity: 0; }
            }
            .map-overlay {
                position: absolute;
                bottom: 16px;
                left: 16px;
                background: rgba(0,0,0,0.5);
                backdrop-filter: blur(4px);
                padding: 8px 12px;
                border-radius: var(--radius-sm);
                font-size: 12px;
                color: var(--accent-secondary);
                border: 1px solid var(--accent-secondary-glow);
            }
        </style>
    `;
}
