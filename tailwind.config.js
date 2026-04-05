/**
 * Tailwind CSS configuration for the GreenTrack_environment project.
 * Follows the Noxen CSS design system with earthy tones, minimal styles, and intent-based UI.
 */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html'
  ],
  theme: {
    extend: {
      colors: {
        'gt-primary': '#5C8F7D', // Earthy green
        'gt-secondary': '#A2B38B', // Light green
        'gt-accent': '#FFCB77', // Warm yellow
        'gt-background': '#F5F5F5', // Light gray
        'gt-text': '#333333', // Dark gray
        'gt-error': '#E74C3C' // Red for error states
      },
      fontFamily: {
        'body': ['Roboto', 'sans-serif'],
        'heading': ['Montserrat', 'sans-serif']
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'bounce-light': 'bounce-light 1s infinite'
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        'bounce-light': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    }
  },
  plugins: []
}