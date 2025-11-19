import { Container } from './Container';
import { Users, Server, TrendingUp } from 'lucide-react';

interface HomeProps {
  totalServers: number;
  totalMembers: number;
}

export const Home = ({ totalServers, totalMembers }: HomeProps) => {
  return (
    <Container>
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Bienvenido al Gestor de Comunidades</h1>
          <p className="text-xl text-gray-400">Administra y descubre las mejores comunidades de Kick y Discord</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-lg p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Kick</h3>
              <div className="w-12 h-12 bg-black/30 rounded-full flex items-center justify-center">
                <TrendingUp className="text-white" size={24} />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-2">2</p>
            <p className="text-green-100 text-sm">Comunidades activas</p>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-lg p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Discord</h3>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <Server className="text-white" size={24} />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-2">2</p>
            <p className="text-indigo-100 text-sm">Servidores disponibles</p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Total</h3>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <Users className="text-white" size={24} />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-2">{totalMembers.toLocaleString()}</p>
            <p className="text-blue-100 text-sm">Miembros en total</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4">Sobre el Gestor</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              El Gestor de Comunidades es tu herramienta central para administrar y explorar comunidades en las plataformas más populares de streaming y comunicación.
            </p>
            <p>
              Navega por la sección <span className="text-green-400 font-semibold">Servidores</span> para descubrir comunidades de Kick y Discord, cada una con información detallada sobre miembros, contenido y enlaces directos.
            </p>
            <p>
              Los usuarios con roles de <span className="text-yellow-400 font-semibold">Staff</span> y <span className="text-red-400 font-semibold">Admin</span> tienen acceso al panel de administración para gestionar usuarios, roles y servidores.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
};
