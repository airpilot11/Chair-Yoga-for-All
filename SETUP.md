# 🚀 Chair Yoga Wellness Platform - Setup Guide

This guide will help you get the Chair Yoga Wellness Platform up and running on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18.x or later)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`
  
- **Package Manager** (one of the following):
  - **npm** (comes with Node.js)
  - **yarn** - Install: `npm install -g yarn`
  - **pnpm** - Install: `npm install -g pnpm`

## 🛠️ Installation Steps

### 1. Clone or Download the Project

If you have Git installed:
```bash
git clone [repository-url]
cd ChairYogaWebsite
```

Or download and extract the ZIP file to your desired location.

### 2. Install Dependencies

Navigate to the project directory and run one of the following commands:

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

This will install all necessary dependencies including:
- Next.js 14 (React framework)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Lucide React (icons)
- TypeScript (type safety)
- Zustand (state management)

### 3. Start the Development Server

```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

### 4. Open Your Browser

Navigate to [http://localhost:3000](http://localhost:3000) to view the website.

You should see the Chair Yoga Wellness Platform homepage with:
- Animated background with floating elements
- Responsive navigation
- Hero section with call-to-action buttons
- Features showcase
- Testimonials section

## 🎯 Available Pages

Once running, you can navigate to these pages:

- **Homepage** (`/`) - Main landing page with overview
- **Exercises** (`/exercises`) - Filterable exercise library
- **Brain Boost** (`/brain-boost`) - Mental wellness activities
- **Community** (`/community`) - Forums and success stories
- **Schedule** (`/schedule`) - Calendar and session planning

## 🔧 Configuration Options

### Environment Variables (Optional)

Create a `.env.local` file in the root directory for custom configuration:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Calendar Integration (Optional)
NEXT_PUBLIC_GOOGLE_CALENDAR_API_KEY=your_api_key_here

# Analytics (Optional)
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id_here
```

### Customizing the Design

#### Colors
Edit `tailwind.config.js` to modify the color scheme:
- Wellness colors (mint, sage, lavender)
- Primary blue gradient
- Accent colors (warm, cool, earth)

#### Fonts
The platform uses three font families:
- **Inter** - Interface elements
- **Lato** - Display headings
- **Open Sans** - Body content

Fonts are loaded via Google Fonts in `app/globals.css`.

#### Animations
Framer Motion animations can be customized in individual components or by modifying the animation configurations in `tailwind.config.js`.

## 🏗️ Building for Production

To create an optimized production build:

```bash
# Build the application
npm run build

# Start the production server
npm run start
```

The production build will be optimized for:
- Fast loading times
- SEO optimization
- Accessibility compliance
- Mobile responsiveness

## 🧪 Testing (Optional)

If you want to run tests:

```bash
# Run unit tests
npm run test

# Run end-to-end tests
npm run test:e2e

# Run accessibility tests
npm run test:a11y
```

## 📱 Mobile Development

The platform is fully responsive and works on:
- Mobile phones (iOS/Android)
- Tablets
- Desktop computers
- Large screens

Test responsiveness by:
1. Using browser developer tools
2. Resizing the browser window
3. Testing on actual devices

## ♿ Accessibility Features

The platform includes comprehensive accessibility features:

### Visual Accessibility
- High contrast mode toggle
- Adjustable font sizes (small, medium, large, extra-large)
- Color-blind friendly palette
- Sufficient color contrast ratios

### Motor Accessibility
- Large click targets (minimum 44px)
- Keyboard navigation support
- Reduced motion options

### Screen Reader Support
- Semantic HTML structure
- ARIA labels and descriptions
- Skip navigation links

To test accessibility:
- Use keyboard navigation (Tab, Enter, Space, Arrow keys)
- Test with screen readers (NVDA, JAWS, VoiceOver)
- Verify color contrast ratios

## 🔍 Troubleshooting

### Common Issues

#### Port Already in Use
If port 3000 is busy:
```bash
# Use a different port
npm run dev -- -p 3001
```

#### Node Version Issues
Ensure you're using Node.js 18.x or later:
```bash
node --version
```

#### Dependency Issues
Clear cache and reinstall:
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules
rm package-lock.json
npm install

# Or for yarn
yarn cache clean
rm -rf node_modules
rm yarn.lock
yarn install
```

#### Styling Issues
If Tailwind CSS isn't working:
1. Check `tailwind.config.js` configuration
2. Verify `postcss.config.js` is present
3. Restart the development server

### Performance Optimization

For optimal performance:
- Use the latest version of Node.js
- Ensure adequate system memory (4GB+ recommended)
- Close unnecessary applications while developing
- Use an SSD for faster file operations

## 📞 Support

If you encounter issues:

1. **Check the Console** - Look for error messages in the browser developer tools
2. **Review Documentation** - Check the main README.md for additional information
3. **Community Support** - Join our wellness community for help from other users

## 🎉 Next Steps

Once you have the platform running:

1. **Explore the Features** - Navigate through all pages to see the full functionality
2. **Customize for Your Needs** - Modify colors, fonts, or content as desired
3. **Add Content** - Replace placeholder content with real exercises and information
4. **Test Accessibility** - Ensure the platform works well for all users
5. **Deploy** - Consider deploying to Vercel, Netlify, or your preferred hosting platform

## 📈 Deployment Options

### Vercel (Recommended)
- Connect your GitHub repository
- Automatic deployments on push
- Global CDN and optimizations

### Netlify
- Simple drag-and-drop deployment
- Form handling and serverless functions
- Split testing capabilities

### Traditional Hosting
- Build with `npm run build`
- Upload the `out` directory to any web server

---

**Congratulations!** 🎉 You now have a fully functional, accessible Chair Yoga Wellness Platform running locally. The platform is designed to grow with your community and can be customized to meet specific needs while maintaining its focus on accessibility and user experience. 