import { useState } from 'react';
import { Bell, Lock, User, Mail, Key, LogOut, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Container } from './Container';

export const Config = () => {
  const { currentUser, updateProfile, changePassword, logout } = useAuth();
  const [activeSection, setActiveSection] = useState<'notifications' | 'privacy' | 'account'>('notifications');

  const [notificationSettings, setNotificationSettings] = useState({
    systemNotifications: true,
    emailNotifications: false
  });

  const [privacySettings, setPrivacySettings] = useState({
    profilePublic: true
  });

  const [accountForm, setAccountForm] = useState({
    name: currentUser?.name || '',
    avatar: currentUser?.avatar || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(accountForm.name, accountForm.avatar);
    setMessage('Perfil actualizado correctamente');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (accountForm.newPassword !== accountForm.confirmPassword) {
      setMessage('Las contraseñas no coinciden');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    if (accountForm.newPassword.length < 6) {
      setMessage('La contraseña debe tener al menos 6 caracteres');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    changePassword(accountForm.newPassword);
    setAccountForm({...accountForm, currentPassword: '', newPassword: '', confirmPassword: ''});
    setMessage('Contraseña actualizada correctamente');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <Container>
      <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700">
        <div className="border-b border-gray-700 p-6">
          <h2 className="text-2xl font-bold text-white">Configuración</h2>
        </div>

        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setActiveSection('notifications')}
            className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
              activeSection === 'notifications'
                ? 'bg-gray-900 text-white border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Bell size={20} />
            <span>Notificaciones</span>
          </button>
          <button
            onClick={() => setActiveSection('privacy')}
            className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
              activeSection === 'privacy'
                ? 'bg-gray-900 text-white border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Lock size={20} />
            <span>Privacidad</span>
          </button>
          <button
            onClick={() => setActiveSection('account')}
            className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
              activeSection === 'account'
                ? 'bg-gray-900 text-white border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <User size={20} />
            <span>Cuenta</span>
          </button>
        </div>

        <div className="p-6">
          {message && (
            <div className="mb-4 bg-green-900/50 border border-green-700 text-green-300 px-4 py-3 rounded-md">
              {message}
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Configurar Notificaciones</h3>
                <div className="space-y-4">
                  <div className="bg-gray-900 p-4 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Notificaciones del sistema</p>
                      <p className="text-gray-400 text-sm">Recibe alertas en el navegador</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.systemNotifications}
                        onChange={(e) => setNotificationSettings({
                          ...notificationSettings,
                          systemNotifications: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="bg-gray-900 p-4 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Notificaciones por correo</p>
                      <p className="text-gray-400 text-sm">Recibe actualizaciones por email</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailNotifications}
                        onChange={(e) => setNotificationSettings({
                          ...notificationSettings,
                          emailNotifications: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'privacy' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Configuración de Privacidad</h3>
                <div className="bg-gray-900 p-4 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Perfil público</p>
                    <p className="text-gray-400 text-sm">Permite que otros usuarios vean tu perfil</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacySettings.profilePublic}
                      onChange={(e) => setPrivacySettings({
                        ...privacySettings,
                        profilePublic: e.target.checked
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'account' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Editar Perfil</h3>
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={accountForm.avatar}
                      alt={accountForm.name}
                      className="w-20 h-20 rounded-full"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newAvatar = prompt('URL de la nueva foto de perfil:', accountForm.avatar);
                        if (newAvatar) setAccountForm({...accountForm, avatar: newAvatar});
                      }}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                    >
                      <Camera size={18} />
                      <span>Cambiar foto</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Nombre</label>
                    <input
                      type="text"
                      value={accountForm.name}
                      onChange={(e) => setAccountForm({...accountForm, name: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md text-white outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition-colors"
                  >
                    Actualizar Perfil
                  </button>
                </form>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Cambiar Contraseña</h3>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Contraseña actual</label>
                    <input
                      type="password"
                      value={accountForm.currentPassword}
                      onChange={(e) => setAccountForm({...accountForm, currentPassword: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md text-white outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Nueva contraseña</label>
                    <input
                      type="password"
                      value={accountForm.newPassword}
                      onChange={(e) => setAccountForm({...accountForm, newPassword: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md text-white outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Confirmar contraseña</label>
                    <input
                      type="password"
                      value={accountForm.confirmPassword}
                      onChange={(e) => setAccountForm({...accountForm, confirmPassword: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md text-white outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md transition-colors"
                  >
                    Cambiar Contraseña
                  </button>
                </form>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Zona de Peligro</h3>
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md transition-colors"
                >
                  <LogOut size={18} />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};
