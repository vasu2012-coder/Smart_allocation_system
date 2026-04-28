function renderTasks() {
    const { needs } = window.appData;
    const openNeeds = needs.filter(n => n.status === 'Unassigned');

    return `
        <div class="view tasks-view">
            <h1 class="page-title">Intelligent Matching</h1>
            <p class="page-subtitle">API-powered volunteer allocation to high-priority requirements.</p>

            <div class="grid-2">
                <div class="card">
                    <div class="card-header">
                        <h2><i class="ri-list-check" style="color: var(--accent-secondary)"></i> Open Requirements</h2>
                    </div>
                    <div class="needs-list">
                        ${openNeeds.length ? openNeeds.map(need => `
                            <button class="need-item" type="button" data-need-id="${window.app.escapeHtml(need.id)}">
                                <div class="need-header">
                                    <h4>${window.app.escapeHtml(need.category)}</h4>
                                    ${window.app.getStatusBadge(need.severity)}
                                </div>
                                <div class="need-meta">
                                    <span><i class="ri-map-pin-line"></i> ${window.app.escapeHtml(need.location)}</span>
                                    <span><i class="ri-time-line"></i> ${window.app.escapeHtml(need.date)}</span>
                                </div>
                            </button>
                        `).join('') : `<div class="empty-state">No open requirements right now.</div>`}
                    </div>
                </div>

                <div class="card match-panel" id="match-panel" style="opacity: 0.45; transition: all 0.3s ease;">
                    <div class="card-header">
                        <h2><i class="ri-magic-line" style="color: var(--accent-primary)"></i> Suggested Matches</h2>
                        <span class="badge" id="match-count" style="position: static;">0 Found</span>
                    </div>
                    <div class="match-suggestions" id="match-content">
                        <div class="empty-state">Select an open requirement to load backend matches.</div>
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
                width: 100%;
                text-align: left;
                color: inherit;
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
                gap: 12px;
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
            .vol-header {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .vol-avatar {
                width: 56px;
                height: 56px;
                border-radius: var(--radius-full);
                object-fit: cover;
                border: 2px solid var(--border);
            }
            .vol-info h3 {
                font-size: 16px;
                color: var(--text-primary);
                font-weight: 600;
            }
            .vol-info p {
                font-size: 12px;
                color: var(--text-muted);
            }
            .empty-state {
                padding: 18px;
                color: var(--text-muted);
                font-size: 13px;
                border: 1px dashed var(--border);
                border-radius: var(--radius-md);
                text-align: center;
            }
        </style>
    `;
}

window.bindTasksView = function bindTasksView() {
    document.querySelectorAll('.need-item').forEach(item => {
        item.addEventListener('click', async () => {
            document.querySelectorAll('.need-item').forEach(el => el.classList.remove('selected'));
            item.classList.add('selected');
            await loadMatches(item.dataset.needId);
        });
    });
};

async function loadMatches(needId) {
    const panel = document.getElementById('match-panel');
    const content = document.getElementById('match-content');
    const count = document.getElementById('match-count');
    if (!panel || !content || !count) return;

    panel.style.opacity = 1;
    content.innerHTML = `<div class="empty-state">Loading matches from backend...</div>`;
    count.textContent = 'Loading';

    try {
        const data = await window.api.getMatches(needId);
        count.textContent = `${data.count} Found`;
        content.innerHTML = data.matches.length
            ? data.matches.map((match, index) => renderMatchCard(needId, match, index)).join('')
            : `<div class="empty-state">No volunteers found for this requirement.</div>`;

        content.querySelectorAll('.deploy-btn').forEach(button => {
            button.addEventListener('click', async () => {
                await deployVolunteer(button.dataset.needId, button.dataset.volunteerId, button);
            });
        });
    } catch (error) {
        count.textContent = '0 Found';
        content.innerHTML = `<div class="empty-state">${window.app.escapeHtml(error.message)}</div>`;
    }
}

function renderMatchCard(needId, match, index) {
    const volunteer = match.volunteer;
    const isTopMatch = index === 0;
    const reasons = (match.reasons || []).map(reason => `
        <span class="reason"><i class="ri-check-line"></i> ${window.app.escapeHtml(reason)}</span>
    `).join('');

    return `
        <div class="match-card ${isTopMatch ? 'top-match' : ''}">
            <div class="match-badge">${match.matchScore}% Match</div>
            <div class="vol-header">
                <img src="${window.app.escapeHtml(volunteer.avatar)}" alt="${window.app.escapeHtml(volunteer.name)}" class="vol-avatar">
                <div class="vol-info">
                    <h3>${window.app.escapeHtml(volunteer.name)}</h3>
                    <p>Distance: ${match.distanceKm}km &bull; ${window.app.escapeHtml(volunteer.availability)}</p>
                </div>
            </div>
            <div class="match-reasons">${reasons}</div>
            ${match.hasConflict ? `
                <button class="btn btn-secondary" style="width: 100%; margin-top: 16px;" disabled>Conflict Detected</button>
            ` : `
                <button class="btn btn-primary deploy-btn" style="width: 100%; margin-top: 16px;" data-need-id="${window.app.escapeHtml(needId)}" data-volunteer-id="${window.app.escapeHtml(volunteer.id)}">
                    <i class="ri-rocket-line"></i> Deploy Volunteer
                </button>
            `}
        </div>
    `;
}

async function deployVolunteer(needId, volunteerId, button) {
    button.disabled = true;
    button.textContent = 'Deploying...';

    try {
        await window.api.assignVolunteer(needId, volunteerId);
        await window.api.loadData();
        button.textContent = 'Volunteer Deployed';
        setTimeout(() => window.app.navigateTo('dashboard'), 700);
    } catch (error) {
        button.disabled = false;
        button.textContent = error.message;
    }
}

