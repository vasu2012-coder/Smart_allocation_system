function renderTasks() {
    const { needs, volunteers } = window.appData;
    
    // Filter to show only Unassigned needs for matching
    const openNeeds = needs.filter(n => n.status === 'Unassigned');

    return `
        <div class="view tasks-view">
            <h1 class="page-title">Intelligent Matching</h1>
            <p class="page-subtitle">AI-assisted volunteer allocation to high-priority requirements.</p>

            <div class="grid-2">
                <!-- Open Needs List -->
                <div class="card">
                    <div class="card-header">
                        <h2><i class="ri-list-check" style="color: var(--accent-secondary)"></i> Open Requirements</h2>
                    </div>
                    <div class="needs-list">
                        ${openNeeds.map(need => `
                            <div class="need-item" onclick="document.querySelectorAll('.need-item').forEach(el=>el.classList.remove('selected')); this.classList.add('selected'); setTimeout(() => document.getElementById('match-panel').style.opacity = 1, 200);">
                                <div class="need-header">
                                    <h4>${need.category}</h4>
                                    ${window.app.getStatusBadge(need.severity)}
                                </div>
                                <div class="need-meta">
                                    <span><i class="ri-map-pin-line"></i> ${need.location}</span>
                                    <span><i class="ri-time-line"></i> ${need.date}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Match Panel -->
                <div class="card match-panel" id="match-panel" style="opacity: 0.3; transition: all 0.3s ease;">
                    <div class="card-header">
                        <h2><i class="ri-magic-line" style="color: var(--accent-primary)"></i> Suggested Matches</h2>
                        <span class="badge" style="position: static;">3 Found</span>
                    </div>
                    
                    <div class="match-suggestions">
                        <!-- Simulated Top Match -->
                        <div class="match-card top-match">
                            <div class="match-badge">98% Match</div>
                            <div class="vol-header">
                                <img src="${volunteers[0].avatar}" alt="${volunteers[0].name}" class="vol-avatar">
                                <div class="vol-info">
                                    <h3>${volunteers[0].name}</h3>
                                    <p>Distance: 1.2km &bull; Available Now</p>
                                </div>
                            </div>
                            <div class="match-reasons">
                                <span class="reason"><i class="ri-check-line"></i> Required skill: Medical</span>
                                <span class="reason"><i class="ri-check-line"></i> Ideal location proximity</span>
                            </div>
                            <button class="btn btn-primary" style="width: 100%; margin-top: 16px;" onclick="alert('Volunteer deployed successfully!'); app.navigateTo('dashboard');">
                                <i class="ri-rocket-line"></i> Deploy Volunteer
                            </button>
                        </div>
                        
                        <!-- Simulated Secondary Match -->
                        <div class="match-card">
                            <div class="match-badge" style="background: var(--bg-surface); color: var(--text-secondary); border-color: var(--border);">85% Match</div>
                            <div class="vol-header">
                                <img src="${volunteers[4].avatar}" alt="${volunteers[4].name}" class="vol-avatar">
                                <div class="vol-info">
                                    <h3>${volunteers[4].name}</h3>
                                    <p>Distance: 4.5km &bull; Available Now</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <style>
            .needs-list {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }
            .need-item {
                background: rgba(255,255,255,0.02);
                border: 1px solid var(--border);
                border-radius: var(--radius-md);
                padding: 16px;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .need-item:hover {
                background: rgba(255,255,255,0.05);
                border-color: var(--border-highlight);
            }
            .need-item.selected {
                border-color: var(--accent-primary);
                background: var(--accent-primary-glow);
                box-shadow: inset 3px 0 0 var(--accent-primary);
            }
            .need-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
            }
            .need-header h4 {
                font-size: 15px;
                font-weight: 600;
            }
            .need-meta {
                display: flex;
                gap: 16px;
                font-size: 12px;
                color: var(--text-muted);
            }

            .match-suggestions {
                display: flex;
                flex-direction: column;
                gap: 16px;
            }
            .match-card {
                border: 1px solid var(--border);
                border-radius: var(--radius-md);
                padding: 16px;
                position: relative;
                background: rgba(0,0,0,0.2);
            }
            .match-card.top-match {
                border-color: var(--accent-secondary);
                background: linear-gradient(180deg, rgba(45, 212, 191, 0.05) 0%, transparent 100%);
            }
            .match-badge {
                position: absolute;
                top: -10px;
                right: 16px;
                background: var(--accent-secondary);
                color: var(--bg-surface-solid);
                font-size: 11px;
                font-weight: bold;
                padding: 4px 8px;
                border-radius: var(--radius-sm);
                border: 2px solid var(--bg-surface-solid);
            }
            .match-reasons {
                display: flex;
                flex-direction: column;
                gap: 6px;
                margin-top: 16px;
                padding-top: 16px;
                border-top: 1px dashed var(--border);
            }
            .reason {
                font-size: 12px;
                color: var(--text-secondary);
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .reason i {
                color: var(--status-success);
            }
        </style>
    `;
}
