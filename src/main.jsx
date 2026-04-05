import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

/**
 * Renders the main GreenTrack application.
 *
 * @returns {void}
 */
const main = () => {
  try {
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error('Error rendering GreenTrack application:', error);
    // Display a user-friendly error message
    ReactDOM.render(
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-4 text-green-600">
            Oops, something went wrong!
          </h1>
          <p className="text-gray-700 mb-6">
            We're sorry, but there was an error loading the GreenTrack application.
            Please try again later or contact support if the issue persists.
          </p>
          <button
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => window.location.reload()}
          >
            Reload
          </button>
        </div>
      </div>,
      document.getElementById('root')
    );
  }
};

main();