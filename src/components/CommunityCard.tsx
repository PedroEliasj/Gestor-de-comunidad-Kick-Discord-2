import { Users, ExternalLink } from 'lucide-react';
import { Community } from '../data/mockData';

interface CommunityCardProps {
  community: Community;
  onSelect: (community: Community) => void;
}

export const CommunityCard = ({ community, onSelect }: CommunityCardProps) => {
  const isKick = community.type === 'Kick';

  return (
    <div
      onClick={() => onSelect(community)}
      className={`bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 ${
        isKick ? 'border-green-500 hover:border-green-400' : 'border-indigo-500 hover:border-indigo-400'
      } transform hover:-translate-y-1`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={community.image}
          alt={community.name}
          className="w-full h-full object-cover"
        />
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
          isKick ? 'bg-green-500 text-black' : 'bg-indigo-500 text-white'
        }`}>
          {community.type}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2">{community.name}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{community.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-300">
            <Users size={18} />
            <span className="text-sm font-medium">{community.members.toLocaleString()} miembros</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              window.open(community.url, '_blank');
            }}
            className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              isKick
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            <span>Unirse</span>
            <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
