function renderDataEntry() {
    return `
        <div class="view data-entry-view">
            <h1 class="page-title">Data Ingestion Form</h1>
            <p class="page-subtitle">Digitize paper surveys or report new community needs from the field.</p>

            <div class="card" style="max-width: 800px;">
                <form id="ingestion-form">
                    <div class="grid-2">
                        <div class="form-group">
                            <label class="form-label" for="need-category">Category of Need</label>
                            <select class="form-control" id="need-category" name="category" required>
                                <option value="">Select Category</option>
                                <option value="Medical Supplies & First Aid">Medical Supplies & First Aid</option>
                                <option value="Food / Nutrition">Food / Nutrition</option>
                                <option value="Shelter & Housing">Shelter & Housing</option>
                                <option value="Clean Drinking Water">Clean Water</option>
                                <option value="Logistics / Transport">Logistics / Transport</option>
                                <option value="Monsoon Flood Relief">Monsoon Flood Relief</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="need-severity">Urgency Level</label>
                            <select class="form-control" id="need-severity" name="severity" required>
                                <option value="">Select Urgency</option>
                                <option value="Urgent">CRITICAL (Immediate Action Required)</option>
                                <option value="High">HIGH (Action within 24hrs)</option>
                                <option value="Normal">NORMAL (Standard processing)</option>
                            </select>
                        </div>
                    </div>

                    <div class="grid-2">
                        <div class="form-group">
                            <label class="form-label" for="need-location">Geographic Location</label>
                            <input type="text" id="need-location" name="location" class="form-control" placeholder="Search address or district name..." required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="people-affected">People Affected</label>
                            <input type="number" id="people-affected" name="peopleAffected" class="form-control" min="0" placeholder="Example: 120">
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="reported-by">Reported By</label>
                        <input type="text" id="reported-by" name="reportedBy" class="form-control" placeholder="Field team, clinic, ward office, or coordinator name">
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="need-description">Detailed Description</label>
                        <textarea id="need-description" name="description" class="form-control" placeholder="Describe the situation, number of people affected, and specific resources required..."></textarea>
                    </div>

                    <div class="form-group" style="padding-top: 16px; border-top: 1px dashed var(--border);">
                        <label class="form-label">Upload Paper Records (OCR Support)</label>
                        <div class="upload-zone">
                            <i class="ri-upload-cloud-2-line"></i>
                            <p>Drag & drop PDF or Image files here</p>
                            <span class="text-sm">OCR upload is planned for phase 2. The backend now saves the digital report.</span>
                        </div>
                    </div>

                    <div id="ingestion-status" class="form-status"></div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="document.getElementById('ingestion-form').reset()">Reset</button>
                        <button type="submit" class="btn btn-primary" id="submit-report-btn">Submit Report</button>
                    </div>
                </form>
            </div>
        </div>

        <style>
            .upload-zone {
                border: 2px dashed var(--border);
                border-radius: var(--radius-md);
                padding: 32px;
                text-align: center;
                background: rgba(255,255,255,0.02);
                transition: all 0.3s ease;
            }
            .upload-zone i {
                font-size: 32px;
                color: var(--text-muted);
                margin-bottom: 12px;
                display: block;
            }
            .text-sm {
                font-size: 12px;
                color: var(--text-muted);
            }
            .form-status {
                min-height: 20px;
                margin-top: 16px;
                font-size: 13px;
                color: var(--text-secondary);
            }
            .form-status.success { color: var(--status-success); }
            .form-status.error { color: var(--status-urgent); }
            .form-actions {
                display: flex;
                justify-content: flex-end;
                gap: 16px;
                margin-top: 24px;
            }
        </style>
    `;
}

window.bindDataEntryForm = function bindDataEntryForm() {
    const form = document.getElementById('ingestion-form');
    const status = document.getElementById('ingestion-status');
    const submitButton = document.getElementById('submit-report-btn');
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const payload = {
            category: formData.get('category'),
            severity: formData.get('severity'),
            location: formData.get('location'),
            peopleAffected: Number(formData.get('peopleAffected') || 0),
            reportedBy: formData.get('reportedBy'),
            description: formData.get('description')
        };

        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
        status.className = 'form-status';
        status.textContent = 'Saving report to backend...';

        try {
            await window.api.createNeed(payload);
            await window.api.loadData();
            status.className = 'form-status success';
            status.textContent = 'Report saved successfully.';
            setTimeout(() => window.app.navigateTo('dashboard'), 600);
        } catch (error) {
            status.className = 'form-status error';
            status.textContent = error.message;
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Submit Report';
        }
    });
};
