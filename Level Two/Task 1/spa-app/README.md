# React SPA Demo

A modern React Single Page Application built with Vite, React Router, and Tailwind CSS. This project demonstrates a complete SPA with multiple pages, navigation, and responsive design.

## Features

- ⚡ Built with Vite for fast development and optimized builds
- 🚀 React 18 with modern hooks and patterns
- 🛣️ Client-side routing with React Router v6
- 🎨 Styled with Tailwind CSS
- 📱 Fully responsive design
- 🔧 ESLint configuration for code quality
- 🌐 Ready for Netlify deployment

## Pages

- Home - Landing page with hero section
- About - About page with company information
- Services - Services offered
- Portfolio - Project showcase
- Blog - Blog listing and individual posts
- Contact - Contact form and information
- 404 - Custom not found page

## Development

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd spa-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The development server will start at `http://localhost:3000`.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Deployment

### Netlify Deployment

This project is configured for easy deployment on Netlify:

#### Method 1: Drag and Drop

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist` folder to [Netlify's deploy page](https://app.netlify.com/drop)

#### Method 2: Git Integration

1. Push your code to a Git repository (GitHub, GitLab, etc.)

2. Connect your repository to Netlify:
   - Go to [Netlify](https://app.netlify.com/)
   - Click "New site from Git"
   - Choose your Git provider and repository
   - Netlify will automatically detect the build settings from `netlify.toml`

#### Method 3: Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build and deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

### Configuration Files

The project includes the following deployment configuration:

- `netlify.toml` - Netlify build configuration
- `public/_redirects` - SPA routing configuration for Netlify

These files ensure that:
- The build command and output directory are correctly configured
- Client-side routing works properly (all routes redirect to index.html)
- 404 errors are handled gracefully

## Project Structure

```
spa-app/
├── public/              # Static assets
│   ├── _redirects      # Netlify redirects for SPA routing
│   └── ...
├── src/
│   ├── components/     # Reusable components
│   ├── context/        # React context providers
│   ├── pages/          # Page components
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── netlify.toml        # Netlify configuration
├── vite.config.js      # Vite configuration
└── tailwind.config.js  # Tailwind CSS configuration
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and development server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **ESLint** - Code linting

## Browser Support

This project supports all modern browsers that support ES6+ features.
