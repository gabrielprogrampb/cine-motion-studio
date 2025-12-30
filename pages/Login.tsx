import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AnimatedPage from '../components/AnimatedPage';
import { Info } from 'lucide-react';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // For this demo, any username/password is valid
    if (username && password) {
      login();
      navigate('/admin');
    } else {
      alert('Please enter username and password');
    }
  };

  return (
    <AnimatedPage>
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md p-8 space-y-8 bg-gray-900/50 rounded-lg shadow-2xl shadow-black/30 backdrop-blur-sm">
          <div className="text-center">
            <h1 className="text-3xl font-black text-white">Admin Login</h1>
            <p className="mt-2 text-gray-400">Enter your credentials to access the panel.</p>
          </div>
          
          <div className="bg-gray-800/50 border border-amber-400/20 rounded-lg p-4 text-sm text-gray-300">
            <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                    <p className="font-semibold">Test Credentials:</p>
                    <p>Use the following details to log in for testing:</p>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                        <li><strong>Username:</strong> `admin`</li>
                        <li><strong>Password:</strong> `password`</li>
                    </ul>
                </div>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition"
              />
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-amber-400 text-black font-bold py-3 px-6 rounded-md hover:bg-amber-300 transition-colors transform hover:scale-105"
              >
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Login;