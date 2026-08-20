// Mock Data for Freelancer Team & Business Management Platform

export const mockUsers = {
  admin: {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@zent.com',
    role: 'ADMIN',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  },
  team: {
    id: 'u2',
    name: 'Team A Leader',
    email: 'team@zent.com',
    role: 'TEAM',
    teamId: 't1',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TeamLeader'
  }
};

export const mockTeams = [
  {
    id: 't1',
    name: 'Creative Growth Team',
    leader: 'Sarah Jenkins',
    membersCount: 8,
    revenue: 124500,
    leads: 45,
    conversionRate: 68,
    commission: 12450,
    performanceScore: 92,
    trend: '+12%'
  },
  {
    id: 't2',
    name: 'Enterprise Solutions',
    leader: 'Michael Chang',
    membersCount: 12,
    revenue: 285000,
    leads: 32,
    conversionRate: 85,
    commission: 28500,
    performanceScore: 95,
    trend: '+8%'
  },
  {
    id: 't3',
    name: 'Startup Acceleration',
    leader: 'Emma Watson',
    membersCount: 6,
    revenue: 85000,
    leads: 64,
    conversionRate: 42,
    commission: 8500,
    performanceScore: 78,
    trend: '-2%'
  }
];

export const mockMembers = [
  { id: 'm1', teamId: 't1', name: 'Alex River', role: 'Frontend Dev', specialization: 'React', status: 'Active', projects: 3, leads: 12, revenue: 45000, score: 94, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: 'm2', teamId: 't1', name: 'Sam Chen', role: 'UI/UX Designer', specialization: 'Figma', status: 'Active', projects: 4, leads: 8, revenue: 32000, score: 88, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam' },
  { id: 'm3', teamId: 't1', name: 'Jordan Lee', role: 'Backend Dev', specialization: 'Node.js', status: 'Away', projects: 2, leads: 5, revenue: 28000, score: 82, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
  { id: 'm4', teamId: 't2', name: 'Taylor Swift', role: 'Fullstack Dev', specialization: 'Next.js', status: 'Active', projects: 5, leads: 15, revenue: 95000, score: 98, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor' },
];

export const mockLeads = [
  { id: 'l1', client: 'TechCorp Inc.', company: 'TechCorp', value: 45000, assignee: 'Alex River', source: 'Website', status: 'Proposal', probability: 75, lastActivity: '2 days ago' },
  { id: 'l2', client: 'Global Media', company: 'Global Media', value: 120000, assignee: 'Sam Chen', source: 'Referral', status: 'Negotiation', probability: 90, lastActivity: '5 hours ago' },
  { id: 'l3', client: 'StartupXYZ', company: 'StartupXYZ', value: 15000, assignee: 'Jordan Lee', source: 'LinkedIn', status: 'New', probability: 20, lastActivity: '1 day ago' },
  { id: 'l4', client: 'EcoSystems', company: 'EcoSystems', value: 85000, assignee: 'Taylor Swift', source: 'Conference', status: 'Qualified', probability: 60, lastActivity: '3 days ago' },
  { id: 'l5', client: 'NextGen Retail', company: 'NextGen Retail', value: 34000, assignee: 'Alex River', source: 'Website', status: 'Won', probability: 100, lastActivity: '1 week ago' },
];

export const mockRevenueData = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 59000 },
  { name: 'Jun', revenue: 75000 },
  { name: 'Jul', revenue: 82000 },
];

export const mockCommissionData = [
  { id: 'c1', freelancer: 'Alex River', dealValue: 45000, rate: 10, amount: 4500, status: 'Paid' },
  { id: 'c2', freelancer: 'Sam Chen', dealValue: 120000, rate: 8, amount: 9600, status: 'Pending' },
  { id: 'c3', freelancer: 'Jordan Lee', dealValue: 15000, rate: 12, amount: 1800, status: 'Paid' },
];

export const mockContributions = [
  { id: 'cont1', freelancer: 'Alex River', tasksCompleted: 45, hoursLogged: 120, revenueGen: 85000 },
  { id: 'cont2', freelancer: 'Taylor Swift', tasksCompleted: 62, hoursLogged: 160, revenueGen: 145000 },
  { id: 'cont3', freelancer: 'Sam Chen', tasksCompleted: 38, hoursLogged: 95, revenueGen: 65000 },
];

export const mockAIInsights = [
  { id: 'i1', type: 'positive', message: 'Team B has shown a 24% increase in revenue over the last 30 days.' },
  { id: 'i2', type: 'warning', message: 'Lead conversion has dropped slightly in the Negotiation stage.' },
  { id: 'i3', type: 'info', message: 'Freelancer productivity is highest between Monday and Wednesday.' },
  { id: 'i4', type: 'alert', message: 'Two high-value leads assigned to Team C have not been contacted in 5 days.' }
];

export const mockReports = [
  { id: 'r1', title: 'Q2 Revenue Report', description: 'Comprehensive breakdown of Q2 revenue by team and channel.', date: '2026-07-01', status: 'Ready' },
  { id: 'r2', title: 'Team Performance Matrix', description: 'Analysis of team productivity and lead conversion rates.', date: '2026-08-15', status: 'Ready' },
  { id: 'r3', title: 'Commission Audit', description: 'Pending and paid commissions for the current fiscal year.', date: '2026-08-18', status: 'Generating' },
];
