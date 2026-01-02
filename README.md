# Chair Yoga Wellness Platform

A beautiful, fully functional, accessible, and responsive website for chair yoga and wellness designed for seniors, individuals with limited mobility, and wellness enthusiasts.

## ✨ Features

### 🧘‍♂️ Comprehensive Wellness Platform
- **Chair Yoga Exercise Library** with filters by goal (Energy Boost, Sleep, Pain Relief)
- **Brain Boost Section** with daily mental games, breathing exercises, and calming audio
- **Interactive Calendar** for scheduling sessions with Google/Apple calendar sync
- **Personal Dashboard** with progress tracking, mood logs, and symptom tracking
- **AI Wellness Assistant** chatbot for routine suggestions and FAQs
- **Community Section** with forums, live sessions, and success stories

### 🎨 Beautiful Design
- **Soothing Animated Background** with flowing leaves, waves, and soft patterns
- **Modern UI Elements** with large readable fonts, soft rounded corners
- **Responsive Design** works seamlessly on mobile and desktop
- **Custom Animations** using Framer Motion
- **Wellness Color Palette** with mint, sage, lavender, and peaceful tones

### ♿ Accessibility First
- **Adjustable Font Sizes** (small, medium, large, extra-large)
- **High Contrast Mode** for better visibility
- **Light/Dark Theme** support
- **Reduced Motion** options for users with vestibular disorders
- **Voice-to-Text** capabilities
- **Screen Reader** optimizations
- **Keyboard Navigation** support
- **Focus Management** and skip links

### 📱 Technical Excellence
- **Next.js 14** with App Router for optimal performance
- **TypeScript** for type safety
- **Tailwind CSS** for responsive design
- **Framer Motion** for smooth animations
- **Zustand** for state management
- **SEO Optimized** for chair yoga and wellness keywords

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd ChairYogaWebsite
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🗂️ Project Structure

```
chair-yoga-wellness-platform/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles with Tailwind
│   ├── layout.tsx               # Root layout with navigation
│   ├── page.tsx                 # Homepage
│   └── providers.tsx            # Theme and state providers
├── components/                  # Reusable components
│   ├── accessibility/           # Accessibility components
│   ├── layout/                  # Layout components (Nav, Footer)
│   ├── sections/                # Page sections (Hero, Features, etc.)
│   └── ui/                      # UI components (Animated Background)
├── lib/                         # Utilities and store
│   └── store.tsx                # Zustand state management
├── hooks/                       # Custom React hooks
├── types/                       # TypeScript type definitions
├── utils/                       # Utility functions
└── public/                      # Static assets
```

## 🎯 Key Pages & Features

### 🏠 Homepage
- Hero section with compelling call-to-action
- Features overview with animated cards
- Testimonials from real users
- Community statistics
- Quick start options

### 🧘‍♀️ Exercise Library
- Categorized exercises (Energy, Sleep, Pain Relief, Flexibility)
- Difficulty levels (Beginner, Intermediate, Advanced)
- Video demonstrations with diverse instructors
- Progress tracking and favorites
- Accessibility modifications for each exercise

### 🧠 Brain Boost
- Daily mental games and puzzles
- Guided breathing exercises
- Calming audio library
- Mindfulness practices
- Cognitive health tracking

### 📅 Schedule
- Interactive calendar interface
- Recurring session setup
- Reminder notifications
- Calendar sync (Google, Apple, Outlook)
- Personal routine builder

### 👥 Community
- Discussion forums by topic
- Live session scheduling
- Member success stories
- Progress sharing (optional)
- Expert Q&A sessions

### 📊 Dashboard
- Session completion tracking
- Mood and wellness logs
- Progress visualization
- Achievement badges
- Personal goals and reminders

## ♿ Accessibility Features

### Visual Accessibility
- High contrast mode toggle
- Customizable font sizes
- Color-blind friendly palette
- Sufficient color contrast ratios
- Clear focus indicators

### Motor Accessibility
- Large click targets (minimum 44px)
- Keyboard navigation support
- Reduced motion options
- Voice control compatibility
- Easy-to-use interface elements

### Cognitive Accessibility
- Clear, simple language
- Consistent navigation
- Progress indicators
- Error prevention and correction
- Contextual help and guidance

### Screen Reader Support
- Semantic HTML structure
- ARIA labels and descriptions
- Skip navigation links
- Screen reader announcements
- Alternative text for all images

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Wellness**: Mint (#a7f3d0), Sage (#86efac), Lavender (#c4b5fd)
- **Accent**: Warm (#fbbf24), Cool (#60a5fa), Earth (#a78bfa)

### Typography
- **Display**: Lato (headings)
- **Body**: Open Sans (content)
- **System**: Inter (interface elements)

### Animations
- Gentle floating elements
- Smooth page transitions
- Hover and focus states
- Loading animations
- Respect user motion preferences

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_CALENDAR_API_KEY=your_api_key
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

### Customization
- Modify `tailwind.config.js` for design system changes
- Update `app/globals.css` for custom styles
- Configure `next.config.js` for build optimizations

## 📱 Browser Support
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🏗️ Development

### Code Quality
- ESLint configuration
- TypeScript strict mode
- Prettier formatting
- Husky pre-commit hooks

### Testing
```bash
npm run test        # Unit tests
npm run test:e2e    # End-to-end tests
npm run test:a11y   # Accessibility tests
```

## 🌟 SEO Optimization

### Keywords Targeted
- "Chair yoga for seniors"
- "Seated stretches for pain relief" 
- "Accessible yoga exercises"
- "Gentle movement for limited mobility"
- "Senior fitness routines"
- "Mindful chair exercises"

### Technical SEO
- Semantic HTML structure
- Meta tags and Open Graph
- Schema.org markup
- Sitemap generation
- Image optimization
- Fast loading times

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Designed with seniors and accessibility in mind
- Icons by [Lucide React](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For questions or support, please contact:
- Email: support@chairyogawellness.com
- Phone: 1-800-WELLNESS (1-800-935-5637)

---

**Chair Yoga Wellness Platform** - Empowering wellness through gentle, accessible movement. 🧘‍♂️✨ 