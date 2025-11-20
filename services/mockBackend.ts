import { UserProfile, FeedItem, TagColor } from '../types';

// --- MOCK DATABASE ---

// Extend UserProfile internally to include password
interface MockUser extends UserProfile {
  password?: string;
}

const MOCK_USERS: MockUser[] = [
  {
    id: 'admin',
    name: 'admin',
    email: 'admin@bujuan.com',
    password: '123456',
    avatarUrl: 'https://ui-avatars.com/api/?name=Admin&background=000&color=fff',
    bio: 'Platform Administrator',
    role: 'admin',
    status: 'active',
    tags: []
  },
  {
    id: 'default_user',
    name: 'user',
    email: 'user@bujuan.com',
    password: '123456',
    avatarUrl: 'https://ui-avatars.com/api/?name=User&background=1E1E1E&color=fff',
    bio: 'Just a normal person.',
    role: 'user',
    status: 'active',
    tags: [
      { id: 'u1', label: 'Newcomer', color: TagColor.BLUE, weight: 50, isSelfDefined: true }
    ]
  },
  {
    id: '1',
    name: 'NeoWalker',
    email: 'neo@bujuan.com',
    password: '123456',
    avatarUrl: 'https://picsum.photos/200?random=1',
    bio: 'Defining myself before the algo defines me.',
    role: 'user',
    status: 'active',
    tags: [
      { id: '1', label: 'Anti-996', color: TagColor.GOLD, weight: 90, isSelfDefined: true },
      { id: '2', label: 'Minimalist', color: TagColor.BLUE, weight: 60, isSelfDefined: true },
      { id: '4', label: 'React Dev', color: TagColor.GOLD, weight: 85, isSelfDefined: true },
    ]
  },
  {
    id: '2',
    name: 'CyberPunk_Alice',
    email: 'alice@wonderland.com',
    password: '123456',
    avatarUrl: 'https://picsum.photos/200?random=10',
    bio: 'Living in the void.',
    role: 'user',
    status: 'active',
    compatibilityScore: 98,
    tags: [
      { id: '10', label: 'INTJ', color: TagColor.GOLD, weight: 90, isSelfDefined: true },
      { id: '11', label: 'Digital Nomad', color: TagColor.BLUE, weight: 80, isSelfDefined: false },
      { id: '12', label: 'Hates Meetings', color: TagColor.RED, weight: 95, isSelfDefined: true },
    ]
  },
  {
    id: '3',
    name: 'ZenCoder',
    email: 'zen@code.com',
    password: '123456',
    avatarUrl: 'https://picsum.photos/200?random=20',
    bio: 'Code is poetry.',
    role: 'user',
    status: 'active',
    compatibilityScore: 85,
    tags: [
      { id: '20', label: 'Nature Lover', color: TagColor.BLUE, weight: 70, isSelfDefined: true },
      { id: '21', label: 'Slow Living', color: TagColor.GOLD, weight: 60, isSelfDefined: true },
    ]
  },
  {
    id: '4',
    name: 'Corporate_Zombie',
    email: 'zombie@work.com',
    password: '123456',
    avatarUrl: 'https://picsum.photos/200?random=30',
    bio: 'Help me...',
    role: 'user',
    status: 'banned', // Example of banned user
    compatibilityScore: 10,
    tags: [
      { id: '30', label: 'Workaholic', color: TagColor.RED, weight: 99, isSelfDefined: false },
    ]
  }
];

const MOCK_FEED: FeedItem[] = [
  {
    id: 'f1',
    user: MOCK_USERS[4], // ZenCoder
    type: 'image',
    text: 'Looking for people with [Nature Lover] and [Slow Living] tags to join a silent hike this Sunday. No work talk allowed.',
    timestamp: '2h ago'
  },
  {
    id: 'f2',
    user: MOCK_USERS[2], // NeoWalker
    type: 'text',
    text: 'Just quit my job to pursue woodworking. The "Rat Race" tag on my profile is finally fading to grey.',
    timestamp: '5h ago'
  }
];

// --- MOCK API SERVICE ---

export const MockBackend = {
  login: async (identifier: string, password?: string): Promise<UserProfile> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = MOCK_USERS.find(u => 
      u.email.toLowerCase() === identifier.toLowerCase() || 
      u.name.toLowerCase() === identifier.toLowerCase()
    );
    
    if (user) {
      if (user.status === 'banned') throw new Error('Account suspended.');
      
      // Password check
      if (user.password && password && user.password !== password) {
        throw new Error('Invalid password');
      }
      
      // Return user without password
      const { password: _, ...userProfile } = user;
      return userProfile;
    }
    throw new Error('User not found');
  },

  getUsers: async (): Promise<UserProfile[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    // Return users without passwords
    return MOCK_USERS.map(({ password, ...user }) => user);
  },

  toggleUserStatus: async (userId: string): Promise<UserProfile> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const userIndex = MOCK_USERS.findIndex(u => u.id === userId);
    if (userIndex > -1) {
      const newStatus = MOCK_USERS[userIndex].status === 'active' ? 'banned' : 'active';
      MOCK_USERS[userIndex] = { ...MOCK_USERS[userIndex], status: newStatus as any };
      const { password, ...userProfile } = MOCK_USERS[userIndex];
      return userProfile;
    }
    throw new Error('User not found');
  },

  getFeed: async (): Promise<FeedItem[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    // Map mock feed to return safe user objects
    return MOCK_FEED.map(item => ({
      ...item,
      user: (() => {
        const { password, ...u } = item.user as MockUser;
        return u;
      })()
    }));
  },

  getPotentialMatches: async (currentUserId: string): Promise<UserProfile[]> => {
    // Return users who are not the current user and are active
    return MOCK_USERS
      .filter(u => u.id !== currentUserId && u.role !== 'admin' && u.status === 'active')
      .map(({ password, ...user }) => user);
  }
};