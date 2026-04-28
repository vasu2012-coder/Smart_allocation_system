function renderDataEntry() {
    return `
        <div class="view data-entry-view">
            <h1 class="page-title">Data Ingestion Form</h1>
            <p class="page-subtitle">Digitize paper surveys or report new community needs from the field.</p>

            <div class="card" style="max-width: 800px;">
                <form id="ingestion-form">
                    <div class="grid-2">
                        <div class="form-group">
                            <label class="form-label">Category of Need</label>
                            <select class="form-control" required>
                                <option value="">Select Category</option>
                                <option value="Medical">Medical Supplies & First Aid</option>
                                <option value="Food">Food / Nutrition</option>
                                <option value="Shelter">Shelter & Housing</option>
                                <option value="Water">Clean Water</option>
                                <option value="Logistics">Logistics / Transport</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Urgency Level</label>
                            <select class="form-control" required>
                                <option value="">Select Urgency</option>
                                <option value="Urgent">CRITICAL (Immediate Action Required)</option>
                                <option value="High">HIGH (Action within 24hrs)</option>
                                <option value="Normal">NORMAL (Standard processing)</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Geographic Location</label>
                        <div style="display: flex; gap: 12px;">
                            <input type="text" class="form-control" placeholder="Search address or district name..." required>
                            <button type="button" class="btn btn-secondary icon-btn" title="Use current location">
                                <i class="ri-map-pin-user-line"></i>
                            </button>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Detailed Description</label>
                        <textarea class="form-control" placeholder="Describe the situation, number of people affected, and specific resources required..."></textarea>
                    </div>

                    <div class="form-group" style="padding-top: 16px; border-top: 1px dashed var(--border);">
                        <label class="form-label">Upload Paper Records (OCR Support)</label>
                        <div class="upload-zone">
                            <i class="ri-upload-cloud-2-line"></i>
                            <p>Drag & drop PDF or Image files here</p>
                            <span class="text-sm">or click to browse files</span>
                            <button type="button" class="btn btn-secondary" style="margin-top: 12px;">Browse Files</button>
                        </div>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="document.getElementById('ingestion-form').reset()">Reset</button>
                        <button type="submit" class="btn btn-primary" onclick="event.preventDefault(); alert('Form submitted successfully!'); app.navigateTo('dashboard');">Submit Report</button>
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
                cursor: pointer;
            }
            .upload-zone:hover {
                border-color: var(--accent-primary);
                background: var(--accent-primary-glow);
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
            .form-actions {
                display: flex;
                justify-content: flex-end;
                gap: 16px;
                margin-top: 32px;
            }
        </style>
    `;
}
