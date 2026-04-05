import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import axios from 'axios';

/**
 * Main React component for the GreenTrack application.
 * Handles routing, state management, and API interactions.
 */
const App = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch user data from API on component mount
    const fetchUserData = async () => {
      try {
        const response = await axios.get('/api/user');
        setUser(response.data);
      } catch (err) {
        setError('Failed to fetch user data');
      }
    };
    fetchUserData();
  }, []);

  return (
    <Router>
      <div className="bg-green-50 min-h-screen">
        <header className="bg-green-500 py-4 px-6 shadow-md">
          <nav className="flex justify-between items-center">
            <Link to="/" className="text-white font-bold text-xl">
              GreenTrack
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-white">{user.name}</span>
                <Link to="/profile" className="text-white hover:text-green-200">
                  Profile
                </Link>
                <Link to="/logout" className="text-white hover:text-green-200">
                  Logout
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-white hover:text-green-200">
                  Login
                </Link>
                <Link to="/register" className="text-white hover:text-green-200">
                  Register
                </Link>
              </div>
            )}
          </nav>
        </header>

        <main className="py-8 px-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <Switch>
            <Route path="/profile">
              <ProfilePage user={user} />
            </Route>
            <Route path="/login">
              <LoginPage />
            </Route>
            <Route path="/register">
              <RegisterPage />
            </Route>
            <Route path="/">
              <HomePage user={user} />
            </Route>
          </Switch>
        </main>

        <footer className="bg-green-500 text-white py-4 px-6 mt-8 text-center">
          &copy; 2023 GreenTrack. All rights reserved.
        </footer>
      </div>
    </Router>
  );
};

export default App;

/**
 * Renders the home page with user-specific content.
 *
 * @param {Object} user - The currently logged-in user.
 * @returns {JSX.Element} The home page component.
 */
const HomePage = ({ user }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Welcome to GreenTrack!</h1>
      {user ? (
        <div>
          <p className="mb-4">
            Hello, {user.name}. Here's a summary of your environmental impact:
          </p>
          {/* Add user-specific data and recommendations */}
        </div>
      ) : (
        <p className="mb-4">
          GreenTrack is a premium all-in-one sustainability platform that
          automatically tracks, analyzes, and optimizes your environmental
          impact. Sign up today to get started!
        </p>
      )}
      <div className="flex justify-center">
        <Link
          to="/register"
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};

/**
 * Renders the user profile page.
 *
 * @param {Object} user - The currently logged-in user.
 * @returns {JSX.Element} The profile page component.
 */
const ProfilePage = ({ user }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Your Profile</h1>
      {user ? (
        <div>
          <p className="mb-2">Name: {user.name}</p>
          <p className="mb-2">Email: {user.email}</p>
          {/* Add more user profile information */}
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

/**
 * Renders the login page.
 *
 * @returns {JSX.Element} The login page component.
 */
const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/login', { email, password });
      // Handle successful login, e.g., store token, redirect to dashboard
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Login</h1>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleLogin}>
        <div className="mb-4">
          <label htmlFor="email" className="block font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-400 p-2 rounded w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block font-bold mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-400 p-2 rounded w-full"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
};

/**
 * Renders the registration page.
 *
 * @returns {JSX.Element} The registration page component.
 */
const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/register', { name, email, password });
      // Handle successful registration, e.g., redirect to login page
    } catch (err) {
      setError('Failed to register. Please try again.');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Register</h1>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleRegister}>
        <div className="mb-4">
          <label htmlFor="name" className="block font-bold mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-400 p-2 rounded w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-400 p-2 rounded w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block font-bold mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-400 p-2 rounded w-full"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
        >
          Register
        </button>
      </form>
    </div>
  );
};