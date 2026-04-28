function renderVolunteers() {
    const { volunteers } = window.appData;

    return `
        <div class="view volunteers-view">
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px;">
                <div>
                    <h1 class="page-title">Volunteer Network</h1>
                    <p class="page-subtitle">Manage profiles, skills, and availability.</p>
                </div>
                <button class="btn btn-primary"><i class="ri-user-add-line"></i> Register Volunteer</button>
            </div>

            <div class="filters card" style="margin-bottom: 24px; display: flex; gap: 16px; padding: 16px;">
                <input type="text" class="form-control" placeholder="Search by name or skill..." style="flex: 1;">
                <select class="form-control" style="width: 200px;">
                    <option>All Locations</option>
                    <option>Dharavi</option>
                    <option>Kurla West</option>
                    <option>Andheri East</option>
                    <option>Mankhurd</option>
                    <option>Sion Circle</option>
                </select>
                <select class="form-control" style="width: 200px;">
                    <option>Availability: All</option>
                    <option>Available Now</option>
                    <option>Available Tomorrow</option>
                </select>
            </div>

            <div class="grid-3 volunteer-grid">
                ${volunteers.map(v => `
                    <div class="card vol-card">
                        <div class="vol-header">
                            <img src="${v.avatar}" alt="${v.name}" class="vol-avatar">
                            <div class="vol-info">
                                <h3>${v.name}</h3>
                                <p><i class="ri-map-pin-line"></i> ${v.location}</p>
                            </div>
                            <div class="reliability-ring" title="Reliability Score: ${v.reliabilityScore}%">
                                ${v.reliabilityScore}%
                            </div>
                        </div>
                        <div class="vol-skills">
                            ${v.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                        <div class="vol-footer">
                            <div class="vol-status ${v.availability.includes('Now') ? 'active' : ''}">
                                <span></span> ${v.availability}
                            </div>
                            <button class="icon-btn tooltip"><i class="ri-message-3-line"></i></button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <style>
            .vol-card {
                padding: 20px;
                display: flex;
                flex-direction: column;
                gap: 16px;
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
            .vol-info flex: 1; }
            .vol-info h3 {
                font-size: 16px;
                color: var(--text-primary);
                font-weight: 600;
            }
            .vol-info p {
                font-size: 12px;
                color: var(--text-muted);
                display: flex;
                align-items: center;
                gap: 4px;
            }
            
            .reliability-ring {
                width: 36px;
                height: 36px;
                border-radius: var(--radius-full);
                background: var(--bg-surface-solid);
                border: 2px solid var(--status-success);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 10px;
                font-weight: bold;
                color: var(--status-success);
                margin-left: auto;
            }

            .vol-skills {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .skill-tag {
                background: rgba(255,255,255,0.05);
                border: 1px solid var(--border);
                padding: 4px 10px;
                border-radius: var(--radius-full);
                font-size: 12px;
                color: var(--text-secondary);
            }
            
            .vol-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-top: auto;
                padding-top: 16px;
                border-top: 1px solid var(--border);
            }
            .vol-status {
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 12px;
                color: var(--text-muted);
            }
            .vol-status span {
                display: inline-block;
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: var(--text-muted);
            }
            .vol-status.active span {
                background: var(--status-success);
                box-shadow: 0 0 5px var(--status-success);
            }
            .vol-status.active {
                color: var(--status-success);
            }
        </style>
    `;
}
