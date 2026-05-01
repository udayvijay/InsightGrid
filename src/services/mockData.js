export const mockUsers = [
  { id: 1, name: 'Alex Johnson', email: 'alex@example.com', role: 'Admin', status: 'Active', activity: '2 mins ago' },
  { id: 2, name: 'Sarah Williams', email: 'sarah@example.com', role: 'Manager', status: 'Active', activity: '1 hour ago' },
  { id: 3, name: 'Michael Chen', email: 'michael@example.com', role: 'User', status: 'Inactive', activity: '3 days ago' },
  { id: 4, name: 'Emily Davis', email: 'emily@example.com', role: 'User', status: 'Active', activity: '5 mins ago' },
  { id: 5, name: 'James Wilson', email: 'james@example.com', role: 'Manager', status: 'Active', activity: '12 hours ago' },
  { id: 6, name: 'David Brown', email: 'david@example.com', role: 'User', status: 'Inactive', activity: '1 week ago' },
  { id: 7, name: 'Jessica Taylor', email: 'jessica@example.com', role: 'Admin', status: 'Active', activity: 'Just now' },
];

export const mockSalesData = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 5000 },
  { month: 'Apr', revenue: 4500 },
  { month: 'May', revenue: 6000 },
  { month: 'Jun', revenue: 7000 },
  { month: 'Jul', revenue: 6500 },
];

export const mockUserGrowthData = [
  { month: 'Jan', users: 100 },
  { month: 'Feb', users: 250 },
  { month: 'Mar', users: 400 },
  { month: 'Apr', users: 380 },
  { month: 'May', users: 500 },
  { month: 'Jun', users: 800 },
  { month: 'Jul', users: 950 },
];

export const mockRoleDistribution = [
  { name: 'Admin', value: 2 },
  { name: 'Manager', value: 2 },
  { name: 'User', value: 3 },
];

export const mockAnalyticsMetrics = {
  totalVisits: '124,563',
  visitsTrend: '+14%',
  conversions: '3.4%',
  conversionsTrend: '+1.2%',
  activeUsers: '1,240',
  activeUsersTrend: '+8%',
};

export const fetchMockData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        users: mockUsers,
        sales: mockSalesData,
        growth: mockUserGrowthData,
        roles: mockRoleDistribution,
        metrics: mockAnalyticsMetrics
      });
    }, 1000); // Simulate API delay of 1 second
  });
};
