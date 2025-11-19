import { LogOut, Settings, Bell, Lock, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar = ({ currentPage, onNavigate }: NavbarProps) => {
  const { currentUser, logout } = useAuth();

  const isAdmin = currentUser?.role === 'Admin' || currentUser?.role === 'Staff';

  return (
    <nav className="bg-gray-900 border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold text-white">Gestor de Comunidades</h1>

            <div className="flex space-x-4">
              <button
                onClick={() => onNavigate('home')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'home'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                Inicio
              </button>
              <button
                onClick={() => onNavigate('servers')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'servers'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                Servidores
              </button>
              {isAdmin && (
                <button
                  onClick={() => onNavigate('admin')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === 'admin'
                      ? 'bg-red-600 text-white'
                      : 'text-red-400 hover:bg-red-600 hover:text-white'
                  }`}
                >
                  Admin
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm text-gray-300">{currentUser?.name}</span>
              <span className={`text-xs px-2 py-1 rounded ${
                currentUser?.role === 'Admin' ? 'bg-red-600 text-white' :
                currentUser?.role === 'Staff' ? 'bg-yellow-600 text-white' :
                'bg-blue-600 text-white'
              }`}>
                {currentUser?.role}
              </span>
            </div>

            <button
              onClick={() => onNavigate('config')}
              className={`p-2 rounded-md transition-colors ${
                currentPage === 'config'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Settings size={20} />
            </button>

            <button
              onClick={logout}
              className="p-2 text-red-400 hover:text-red-300 hover:bg-gray-800 rounded-md transition-colors"
              title="Cerrar sesión"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
