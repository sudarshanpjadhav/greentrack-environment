/**
 * @file Main application logic for GreenTrack
 * @author Expert Full-Stack Developer
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './hooks/useAuth';
import { useConfig } from './hooks/useConfig';
import { DashboardView } from './components/DashboardView';
import { SettingsView } from './components/SettingsView';
import { CarbonFootprintView } from './components/CarbonFootprintView';
import { RecommendationsView } from './components/RecommendationsView';
import { ChallengesView } from './components/ChallengesView';
import { MarketplaceView } from './components/MarketplaceView';

/**
 * Main application component for GreenTrack
 * @returns {JSX.Element} The main application UI
 */
const App = () => {
  const { user, isAuthenticated, login, logout } = useAuth();
  const { config } = useConfig();
  const [activeView, setActiveView] = useState('dashboard');

  useEffect(() => {
    // Fetch user data and configuration on mount
    fetchUserData();
    fetchConfig();
  }, []);

  /**
   * Fetch user data from the API
   */
  const fetchUserData = async () => {
    try {
      const response = await axios.get(`${config.apiUrl}/users/${user.id}`);
      // Update user data in state
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  /**
   * Fetch application configuration from the API
   */
  const fetchConfig = async () => {
    try {
      const response = await axios.get(`${config.apiUrl}/config`);
      // Update configuration in state
      setConfig(response.data);
    } catch (error) {
      console.error('Error fetching configuration:', error);
    }
  };

  /**
   * Handle user login
   */
  const handleLogin = async (email, password) => {
    try {
      await login(email, password);
      // Fetch user data after successful login
      fetchUserData();
    } catch (error) {
      console.error('Error logging in:', error);
    }
  };

  /**
   * Handle user logout
   */
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  /**
   * Handle view changes
   * @param {string} view - The name of the view to display
   */
  const handleViewChange = (view) => {
    setActiveView(view);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-green-500 py-4 px-6 text-white">
        <h1 className="text-2xl font-bold">GreenTrack</h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <button
                className={`hover:text-gray-300 ${
                  activeView === 'dashboard' ? 'text-gray-300' : ''
                }`}
                onClick={() => handleViewChange('dashboard')}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button
                className={`hover:text-gray-300 ${
                  activeView === 'carbon-footprint' ? 'text-gray-300' : ''
                }`}
                onClick={() => handleViewChange('carbon-footprint')}
              >
                Carbon Footprint
              </button>
            </li>
            <li>
              <button
                className={`hover:text-gray-300 ${
                  activeView === 'recommendations' ? 'text-gray-300' : ''
                }`}
                onClick={() => handleViewChange('recommendations')}
              >
                Recommendations
              </button>
            </li>
            <li>
              <button
                className={`hover:text-gray-300 ${
                  activeView === 'challenges' ? 'text-gray-300' : ''
                }`}
                onClick={() => handleViewChange('challenges')}
              >
                Challenges
              </button>
            </li>
            <li>
              <button
                className={`hover:text-gray-300 ${
                  activeView === 'marketplace' ? 'text-gray-300' : ''
                }`}
                onClick={() => handleViewChange('marketplace')}
              >
                Marketplace
              </button>
            </li>
            <li>
              <button
                className={`hover:text-gray-300 ${
                  activeView === 'settings' ? 'text-gray-300' : ''
                }`}
                onClick={() => handleViewChange('settings')}
              >
                Settings
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main className="py-8 px-6">
        {activeView === 'dashboard' && <DashboardView user={user} />}
        {activeView === 'carbon-footprint' && <CarbonFootprintView user={user} />}
        {activeView === 'recommendations' && <RecommendationsView user={user} />}
        {activeView === 'challenges' && <ChallengesView user={user} />}
        {activeView === 'marketplace' && <MarketplaceView user={user} />}
        {activeView === 'settings' && <SettingsView user={user} />}
      </main>

      <footer className="bg-green-500 py-4 px-6 text-white text-center">
        <p>&copy; 2023 GreenTrack. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;