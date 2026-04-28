function renderVolunteers() {
    const { volunteers } = window.appData;
    const locations = [...new Set(volunteers.map(v => v.location).filter(Boolean))].sort();

    return `
        <div class="view volunteers-view">
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 24px; gap: 16px;">
                <div>
                    <h1 class="page-title">Volunteer Network</h1>
                    <p class="page-subtitle">Manage profiles, skills, availability, and deployment readiness.</p>
                </div>
                <button class="btn btn-primary" id="open-volunteer-form"><i class="ri-user-add-line"></i> Register Volunteer</button>
            </div>

            <div class="card volunteer-form-card" id="volunteer-form-card" style="display: none; margin-bottom: 24px;">
                <form id="volunteer-form">
                    <div class="grid-2">
                        <div class="form-group">
                            <label class="form-label" for="vol-name">Full Name</label>
                            <input class="form-control" id="vol-name" name="name" placeholder="Volunteer name" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="vol-location">Location</label>
                            <input class="form-control" id="vol-location" name="location" placeholder="Area or ward" required>
                        </div>
                    </div>
                    <div class="grid-2">
                        <div class="form-group">
                            <label class="form-label" for="vol-skills">Skills</label>
                            <input class="form-control" id="vol-skills" name="skills" placeholder="Medical, Driving, Logistics" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="vol-availability">Availability</label>
                            <select class="form-control" id="vol-availability" name="availability">
                                <option value="Available Now">Available Now</option>
                                <option value="Available Tomorrow">Available Tomorrow</option>
                                <option value="Unavailable">Unavailable</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid-2">
                        <div class="form-group">
                            <label class="form-label" for="vol-languages">Languages</label>
                            <input class="form-control" id="vol-languages" name="languages" placeholder="Hindi, Marathi, English">
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="vol-score">Reliability Score</label>
                            <input type="number" min="0" max="100" class="form-control" id="vol-score" name="reliabilityScore" value="80">
                        </div>
                    </div>
                    <div id="volunteer-status" class="form-status"></div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" id="cancel-volunteer-form">Cancel</button>
                        <button type="submit" class="btn btn-primary" id="save-volunteer-btn">Save Volunteer</button>
                    </div>
                </form>
            </div>

            <div class="filters card" style="margin-bottom: 24px; display: flex; gap: 16px; padding: 16px;">
                <input type="text" class="form-control" id="volunteer-search" placeholder="Search by name or skill..." style="flex: 1;">
                <select class="form-control" id="location-filter" style="width: 200px;">
                    <option value="">All Locations</option>
                    ${locations.map(location => `<option value="${window.app.escapeHtml(location)}">${window.app.escapeHtml(location)}</option>`).join('')}
                </select>
                <select class="form-control" id="availability-filter" style="width: 200px;">
                    <option value="">Availability: All</option>
                    <option value="Available Now">Available Now</option>
                    <option value="Available Tomorrow">Available Tomorrow</option>
                    <option value="Unavailable">Unavailable</option>
                </select>
            </div>

            <div class="grid-3 volunteer-grid" id="volunteer-grid">
                ${volunteers.map(v => renderVolunteerCard(v)).join('')}
            </div>
        </div>

        <style>
            .vol-card { padding: 20px; display: flex; flex-direction: column; gap: 16px; }
            .vol-header { display: flex; align-items: center; gap: 12px; }
            .vol-avatar { width: 56px; height: 56px; border-radius: var(--radius-full); object-fit: cover; border: 2px solid var(--border); }
            .vol-info { flex: 1; min-width: 0; }
            .vol-info h3 { font-size: 16px; color: var(--text-primary); font-weight: 600; }
            .vol-info p { font-size: 12px; color: var(--text-muted); display: flex; align-items: center; gap: 4px; }
            .reliability-ring { width: 36px; height: 36px; border-radius: var(--radius-full); background: var(--bg-surface-solid); border: 2px solid var(--status-success); display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; color: var(--status-success); margin-left: auto; }
            .vol-skills { display: flex; flex-wrap: wrap; gap: 8px; }
            .skill-tag { background: rgba(255,255,255,0.05); border: 1px solid var(--border); padding: 4px 10px; border-radius: var(--radius-full); font-size: 12px; color: var(--text-secondary); }
            .vol-footer { display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 16px; border-top: 1px solid var(--border); }
            .vol-status { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-muted); }
            .vol-status span { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--text-muted); }
            .vol-status.active span { background: var(--status-success); box-shadow: 0 0 5px var(--status-success); }
            .vol-status.active { color: var(--status-success); }
            .form-actions { display: flex; justify-content: flex-end; gap: 16px; margin-top: 20px; }
            .form-status { min-height: 20px; font-size: 13px; color: var(--text-secondary); }
            .form-status.success { color: var(--status-success); }
            .form-status.error { color: var(--status-urgent); }
            .empty-state { color: var(--text-muted); border: 1px dashed var(--border); border-radius: var(--radius-md); padding: 18px; text-align: center; }
        </style>
    `;
}

function renderVolunteerCard(v) {
    const skills = Array.isArray(v.skills) ? v.skills : [];
    const searchable = `${v.name} ${v.location} ${skills.join(' ')} ${v.availability}`.toLowerCase();
    return `
        <div class="card vol-card" data-search="${window.app.escapeHtml(searchable)}" data-location="${window.app.escapeHtml(v.location)}" data-availability="${window.app.escapeHtml(v.availability)}">
            <div class="vol-header">
                <img src="${window.app.escapeHtml(v.avatar)}" alt="${window.app.escapeHtml(v.name)}" class="vol-avatar">
                <div class="vol-info">
                    <h3>${window.app.escapeHtml(v.name)}</h3>
                    <p><i class="ri-map-pin-line"></i> ${window.app.escapeHtml(v.location)}</p>
                </div>
                <div class="reliability-ring" title="Reliability Score: ${v.reliabilityScore}%">${v.reliabilityScore}%</div>
            </div>
            <div class="vol-skills">
                ${skills.map(skill => `<span class="skill-tag">${window.app.escapeHtml(skill)}</span>`).join('')}
            </div>
            <div class="vol-footer">
                <div class="vol-status ${String(v.availability).includes('Now') ? 'active' : ''}"><span></span> ${window.app.escapeHtml(v.availability)}</div>
                <button class="icon-btn tooltip" title="Message"><i class="ri-message-3-line"></i></button>
            </div>
        </div>
    `;
}

window.bindVolunteersView = function bindVolunteersView() {
    const formCard = document.getElementById('volunteer-form-card');
    const openButton = document.getElementById('open-volunteer-form');
    const cancelButton = document.getElementById('cancel-volunteer-form');
    const form = document.getElementById('volunteer-form');
    const status = document.getElementById('volunteer-status');
    const saveButton = document.getElementById('save-volunteer-btn');
    const searchInput = document.getElementById('volunteer-search');
    const locationFilter = document.getElementById('location-filter');
    const availabilityFilter = document.getElementById('availability-filter');

    openButton?.addEventListener('click', () => {
        formCard.style.display = 'block';
        document.getElementById('vol-name')?.focus();
    });

    cancelButton?.addEventListener('click', () => {
        form.reset();
        formCard.style.display = 'none';
        status.textContent = '';
    });

    form?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const payload = {
            name: formData.get('name'),
            location: formData.get('location'),
            skills: String(formData.get('skills') || '').split(',').map(item => item.trim()).filter(Boolean),
            availability: formData.get('availability'),
            languages: String(formData.get('languages') || '').split(',').map(item => item.trim()).filter(Boolean),
            reliabilityScore: Number(formData.get('reliabilityScore') || 80)
        };

        saveButton.disabled = true;
        saveButton.textContent = 'Saving...';
        status.className = 'form-status';
        status.textContent = 'Saving volunteer to backend...';

        try {
            await window.api.createVolunteer(payload);
            await window.api.loadData();
            status.className = 'form-status success';
            status.textContent = 'Volunteer registered successfully.';
            setTimeout(() => window.app.navigateTo('volunteers'), 500);
        } catch (error) {
            status.className = 'form-status error';
            status.textContent = error.message;
        } finally {
            saveButton.disabled = false;
            saveButton.textContent = 'Save Volunteer';
        }
    });

    [searchInput, locationFilter, availabilityFilter].forEach(control => {
        control?.addEventListener('input', filterVolunteers);
        control?.addEventListener('change', filterVolunteers);
    });
};

function filterVolunteers() {
    const search = document.getElementById('volunteer-search')?.value.toLowerCase().trim() || '';
    const location = document.getElementById('location-filter')?.value || '';
    const availability = document.getElementById('availability-filter')?.value || '';
    let visibleCount = 0;

    document.querySelectorAll('.vol-card').forEach(card => {
        const matchesSearch = !search || card.dataset.search.includes(search);
        const matchesLocation = !location || card.dataset.location === location;
        const matchesAvailability = !availability || card.dataset.availability === availability;
        const visible = matchesSearch && matchesLocation && matchesAvailability;
        card.style.display = visible ? '' : 'none';
        if (visible) visibleCount += 1;
    });

    let empty = document.getElementById('volunteer-empty-state');
    const grid = document.getElementById('volunteer-grid');
    if (!visibleCount && grid && !empty) {
        empty = document.createElement('div');
        empty.id = 'volunteer-empty-state';
        empty.className = 'empty-state';
        empty.textContent = 'No volunteers match the selected filters.';
        grid.appendChild(empty);
    } else if (visibleCount && empty) {
        empty.remove();
    }
}
