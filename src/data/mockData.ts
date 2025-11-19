export interface Community {
  id: string;
  name: string;
  type: 'Kick' | 'Discord';
  members: number;
  url: string;
  description: string;
  image: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  role: 'User' | 'Staff' | 'Admin';
  name: string;
  avatar: string;
  isConnected: boolean;
}

export interface Server {
  id: string;
  platform: 'Kick' | 'Discord';
  name: string;
  url: string;
  description: string;
  image: string;
  members: number;
}

export const mockCommunities: Community[] = [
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

export const mockUsers: User[] = [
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

export const mockServers: Server[] = [
  ...mockCommunities.map(c => ({
    id: c.id,
    platform: c.type,
    name: c.name,
    url: c.url,
    description: c.description,
    image: c.image,
    members: c.members
  }))
];
