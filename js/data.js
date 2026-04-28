// API Data Layer for Smart Resource Allocation
const API_BASE_URL = window.API_BASE_URL || 'http://127.0.0.1:8000';

const emptyData = {
    needs: [],
    volunteers: [],
    assignments: [],
    notifications: [],
    priorityNeeds: [],
    analytics: {
        statusCounts: {},
        skillDemand: [],
        volunteerSupply: [],
        highRiskLocations: [],
        averageMatchScore: 0
    },
    metrics: {
        activeNeeds: 0,
        unmetUrgent: 0,
        activeVolunteers: 0,
        avgDeploymentTime: '--',
        activeAssignments: 0,
        completionRate: 0,
        peopleReachedEstimate: 0,
        unreadNotifications: 0
    }
};

window.appData = { ...emptyData };

async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options
    });

    let data = null;
    try {
        data = await response.json();
    } catch (error) {
        data = null;
    }

    if (!response.ok) {
        const message = data?.error?.message || `API request failed with status ${response.status}`;
        throw new Error(message);
    }

    return data;
}

window.api = {
    baseUrl: API_BASE_URL,

    async loadData() {
        const data = await apiRequest('/api/data');
        window.appData = {
            ...emptyData,
            ...data,
            metrics: {
                ...emptyData.metrics,
                ...(data.metrics || {})
            },
            analytics: {
                ...emptyData.analytics,
                ...(data.analytics || {})
            }
        };
        return window.appData;
    },

    async createNeed(payload) {
        return apiRequest('/api/needs', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
    },

    async createVolunteer(payload) {
        return apiRequest('/api/volunteers', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
    },

    async getMatches(needId) {
        return apiRequest(`/api/tasks/${encodeURIComponent(needId)}/matches`);
    },

    async assignVolunteer(needId, volunteerId) {
        return apiRequest('/api/assignments', {
            method: 'POST',
            body: JSON.stringify({
                needId,
                volunteerId,
                assignedBy: 'Program Manager'
            })
        });
    },

    async getNotifications(unreadOnly = false) {
        return apiRequest(`/api/notifications${unreadOnly ? '?unread=true' : ''}`);
    },

    async markNotificationRead(notificationId) {
        return apiRequest(`/api/notifications/${encodeURIComponent(notificationId)}`, {
            method: 'PATCH',
            body: JSON.stringify({ isRead: true })
        });
    },

    async getAnalytics() {
        return apiRequest('/api/analytics');
    }
};
