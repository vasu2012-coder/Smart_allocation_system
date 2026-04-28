// Mock Data for Smart Resource Allocation

const mockData = {
    needs: [
        { id: 'N-1042', category: 'Monsoon Flood Relief', location: 'Kurla West', severity: 'Urgent', reportedBy: 'BMC Ward L', date: '2 hours ago', status: 'Unassigned', score: 98 },
        { id: 'N-1043', category: 'Medical Supplies (Dengue)', location: 'Dharavi', severity: 'High', reportedBy: 'Local Clinic', date: '4 hours ago', status: 'Assigned', score: 85 },
        { id: 'N-1044', category: 'Shelter & Tarpaulins', location: 'Andheri East', severity: 'Urgent', reportedBy: 'Community Leader', date: '1 day ago', status: 'Unassigned', score: 95 },
        { id: 'N-1045', category: 'Clean Drinking Water', location: 'Mankhurd', severity: 'Normal', reportedBy: 'Field Team Alpha', date: '2 days ago', status: 'Completed', score: 45 },
        { id: 'N-1046', category: 'Clearing Debris', location: 'Sion Circle', severity: 'High', reportedBy: 'Traffic Police', date: '1 hour ago', status: 'Unassigned', score: 78 }
    ],

    volunteers: [
        { id: 'V-001', name: 'Riya Deshmukh', skills: ['Medical', 'First Aid'], location: 'Dharavi', availability: 'Available Now', reliabilityScore: 99, avatar: 'https://i.pravatar.cc/150?img=1' },
        { id: 'V-002', name: 'Rahul Patil', skills: ['Logistics', 'Driving'], location: 'Kurla West', availability: 'Unavailable', reliabilityScore: 88, avatar: 'https://i.pravatar.cc/150?img=11' },
        { id: 'V-003', name: 'Priya Sharma', skills: ['Translation', 'Admin'], location: 'Andheri East', availability: 'Available Now', reliabilityScore: 92, avatar: 'https://i.pravatar.cc/150?img=5' },
        { id: 'V-004', name: 'Arjun Kadam', skills: ['Construction', 'Heavy Lifting'], location: 'Mankhurd', availability: 'Available Tomorrow', reliabilityScore: 75, avatar: 'https://i.pravatar.cc/150?img=8' },
        { id: 'V-005', name: 'Aisha Malik', skills: ['Medical', 'Counseling'], location: 'Sion Circle', availability: 'Available Now', reliabilityScore: 95, avatar: 'https://i.pravatar.cc/150?img=9' }
    ],
    
    metrics: {
        activeNeeds: 42,
        unmetUrgent: 12,
        activeVolunteers: 156,
        avgDeploymentTime: '24 mins'
    }
};

window.appData = mockData;
