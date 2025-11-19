import { Community, User, Server } from '../data/mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const simulatedCommunities: Community[] = [
  {
    id: '1',
    name: 'Kick Gaming Community',
    type: 'Kick',
    members: 15420,
    url: 'https://kick.com/gaming',
    description: 'La comunidad más grande de gaming en Kick. Únete para ver streams en vivo, participar en torneos y conectar con otros gamers apasionados.',
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    id: '2',
    name: 'Kick Music Live',
    type: 'Kick',
    members: 8765,
    url: 'https://kick.com/music',
    description: 'Disfruta de música en vivo 24/7. DJs, artistas independientes y conciertos exclusivos. La mejor experiencia musical en streaming.',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    id: '3',
    name: 'Discord Developers Hub',
    type: 'Discord',
    members: 23890,
    url: 'https://discord.gg/developers',
    description: 'Comunidad oficial para desarrolladores. Comparte proyectos, resuelve dudas técnicas y colabora con otros programadores de todo el mundo.',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    id: '4',
    name: 'Discord Art Community',
    type: 'Discord',
    members: 12340,
    url: 'https://discord.gg/art',
    description: 'Espacio creativo para artistas digitales. Comparte tu arte, recibe feedback constructivo y participa en desafíos semanales de ilustración.',
    image: 'https://images.pexels.com/photos/1209843/pexels-photo-1209843.jpeg?auto=compress&cs=tinysrgb&w=1200'
  }
];

const simulatedUsers: User[] = [
  {
    id: '1',
    email: 'admin@gestor.com',
    password: 'admin123',
    role: 'Admin',
    name: 'Admin Principal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    isConnected: true
  },
  {
    id: '2',
    email: 'staff@gestor.com',
    password: 'staff123',
    role: 'Staff',
    name: 'Staff Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Staff',
    isConnected: false
  },
  {
    id: '3',
    email: 'user@gestor.com',
    password: 'user123',
    role: 'User',
    name: 'Usuario Normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
    isConnected: true
  },
  {
    id: '4',
    email: 'gamer@gestor.com',
    password: 'gamer123',
    role: 'User',
    name: 'ProGamer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Gamer',
    isConnected: false
  }
];

let communities = [...simulatedCommunities];
let users = [...simulatedUsers];

export const communityApi = {
  getCommunities: async (): Promise<Community[]> => {
    await delay(800);
    return communities;
  },

  getCommunityById: async (id: string): Promise<Community | null> => {
    await delay(500);
    return communities.find(c => c.id === id) || null;
  },

  createCommunity: async (data: Omit<Community, 'id'>): Promise<Community> => {
    await delay(600);
    const newCommunity: Community = {
      ...data,
      id: Date.now().toString()
    };
    communities.push(newCommunity);
    return newCommunity;
  },

  updateCommunity: async (id: string, data: Partial<Community>): Promise<Community> => {
    await delay(600);
    const index = communities.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Community not found');
    communities[index] = { ...communities[index], ...data };
    return communities[index];
  },

  deleteCommunity: async (id: string): Promise<void> => {
    await delay(500);
    communities = communities.filter(c => c.id !== id);
  }
};

export const serverApi = {
  getServers: async (): Promise<Server[]> => {
    await delay(800);
    return communities.map(c => ({
      id: c.id,
      platform: c.type,
      name: c.name,
      url: c.url,
      description: c.description,
      image: c.image,
      members: c.members
    }));
  },

  createServer: async (data: Omit<Server, 'id'>): Promise<Server> => {
    await delay(600);
    const newServer: Server = {
      ...data,
      id: Date.now().toString()
    };
    const community: Community = {
      id: newServer.id,
      name: newServer.name,
      type: newServer.platform,
      members: newServer.members,
      url: newServer.url,
      description: newServer.description,
      image: newServer.image
    };
    communities.push(community);
    return newServer;
  },

  updateServer: async (id: string, data: Partial<Server>): Promise<Server> => {
    await delay(600);
    const index = communities.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Server not found');

    communities[index] = {
      ...communities[index],
      name: data.name || communities[index].name,
      type: data.platform || communities[index].type,
      members: data.members || communities[index].members,
      url: data.url || communities[index].url,
      description: data.description || communities[index].description,
      image: data.image || communities[index].image
    };

    return {
      id: communities[index].id,
      platform: communities[index].type,
      name: communities[index].name,
      url: communities[index].url,
      description: communities[index].description,
      image: communities[index].image,
      members: communities[index].members
    };
  },

  deleteServer: async (id: string): Promise<void> => {
    await delay(500);
    communities = communities.filter(c => c.id !== id);
  }
};

export const userApi = {
  getUsers: async (): Promise<User[]> => {
    await delay(700);
    return users;
  },

  updateUserRole: async (userId: string, newRole: 'User' | 'Staff' | 'Admin'): Promise<User> => {
    await delay(500);
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) throw new Error('User not found');
    users[index].role = newRole;
    return users[index];
  },

  deleteUser: async (userId: string): Promise<void> => {
    await delay(500);
    users = users.filter(u => u.id !== userId);
  }
};
