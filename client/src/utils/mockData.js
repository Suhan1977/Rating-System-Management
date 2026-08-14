export const mockStores = [
  {
    id: 1,
    name: 'Apex Supermarket & Groceries Center',
    email: 'contact@apexsupermarket.com',
    address: '102 Tech Park Road, Sector 5, Hinjewadi, Pune - 411057',
    overallRating: 4.5,
    myRating: 4,
  },
  {
    id: 2,
    name: 'Blossom Organic Farm Products Outlet',
    email: 'info@blossomorganic.com',
    address: '45 MG Road, Near West End Mall, Camp, Pune - 411001',
    overallRating: 4.8,
    myRating: 0, // 0 indicates not yet rated
  },
  {
    id: 3,
    name: 'Celestial Electronics & Home Appliances',
    email: 'support@celestialstore.com',
    address: '78 Commercial Complex, FC Road, Shivajinagar, Pune - 411004',
    overallRating: 3.9,
    myRating: 3,
  },
];

export const mockOwnerDashboardData = {
  storeName: 'Apex Supermarket & Groceries Center',
  averageRating: 4.5,
  totalRatingsCount: 18,
  ratersList: [
    {
      id: 101,
      userName: 'Christopher Alexander Vance',
      userEmail: 'christopher.vance@example.com',
      userAddress: '124 Market Street, Suite 400, San Francisco, CA 94105',
      rating: 5,
      submittedAt: '2026-03-10',
    },
    {
      id: 102,
      userName: 'Eleanor Roosevelt Montgomery',
      userEmail: 'eleanor.montgomery@example.com',
      userAddress: '789 Oak Ridge Boulevard, Apt 12B, Chicago, IL 60611',
      rating: 4,
      submittedAt: '2026-03-12',
    },
    {
      id: 103,
      userName: 'Suhani Devendra Mulchandani',
      userEmail: 'suhani.mulchandani@example.com',
      userAddress: '302 Park Vista Towers, Wakad, Pune, Maharashtra - 411057',
      rating: 4,
      submittedAt: '2026-03-15',
    },
  ],
};