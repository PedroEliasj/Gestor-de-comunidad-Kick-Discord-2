import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Login } from './components/Login';
import { Home } from './components/Home';
import { CommunityList } from './components/CommunityList';
import { Admin } from './components/Admin';
import { Config } from './components/Config';
import { useCommunities } from './hooks/useCommunities';
import { useState } from 'react';

function AppContent() {
  const { currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const { communities } = useCommunities();

  const totalMembers = communities.reduce((sum, c) => sum + c.members, 0);

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === 'home' && (
        <Home totalServers={communities.length} totalMembers={totalMembers} />
      )}

      {currentPage === 'servers' && (
        <CommunityList />
      )}

      {currentPage === 'admin' && (currentUser.role === 'Admin' || currentUser.role === 'Staff') && (
        <Admin />
      )}

      {currentPage === 'config' && <Config />}

      <footer className="bg-gray-900 border-t border-gray-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">© 2025 Gestor de Comunidades</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
