# Devlance Frontend

Modern, responsive React TypeScript frontend with Silicon Valley SaaS styling and deep red/crimson gradient theme.

## Features

### Design
- ✅ Silicon Valley SaaS style
- ✅ Deep red/crimson gradient theme
- ✅ Soft pink accents
- ✅ Fully responsive design
- ✅ Modern animations and transitions
- ✅ Dark theme with gradient effects

### Pages Implemented
- ✅ **Home** - Hero, Services preview, Portfolio preview, Tech stack, Testimonials, CTA
- ✅ **About** - Story, Mission, Vision, Core Values
- ✅ **Services** - Detailed service sections with features
- ✅ **Portfolio** - Dynamic project grid
- ✅ **Pricing** - 3 pricing plans with feature comparison
- ✅ **Blog** - Dynamic blog posts with categories
- ✅ **Blog Post** - Single article pages
- ✅ **Contact** - Contact form with validation
- ✅ **Login** - Authentication with validation
- ✅ **Sign Up** - Registration with validation
- ✅ **Dashboard** - User dashboard placeholder
- ✅ **FAQ** - Frequently asked questions
- ✅ **Privacy Policy** - Privacy information
- ✅ **Terms & Conditions** - Terms of service

### Components
- ✅ **Header** - Navigation with functional search bar
- ✅ **Footer** - Links and social media
- ✅ **Hero** - Animated hero section
- ✅ **Search** - Real-time search across Services, Blog, Portfolio

### Features
- ✅ Functional header search bar with real-time filtering
- ✅ Dynamic results across Services, Blog, Portfolio
- ✅ Form validation with modern UI
- ✅ Red/pink gradient buttons
- ✅ JWT authentication integration
- ✅ API integration with backend
- ✅ Responsive mobile design

## Tech Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **Axios** for API calls
- **React Icons** for icons
- **Framer Motion** for animations
- **CSS3** with custom properties

## Installation

```bash
cd devlance-frontend
npm install
```

## Configuration

Update API base URL in `src/services/api.ts` if needed:
```typescript
const API_BASE_URL = 'http://localhost:8080/api';
```

## Running the Application

```bash
npm start
```

Application runs on `http://localhost:3000`

## Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header/         # Navigation with search
│   ├── Footer/         # Footer component
│   └── Hero/           # Hero section
├── pages/              # Page components
│   ├── Home/           # Home page
│   ├── About/          # About page
│   ├── Services/       # Services page
│   ├── Portfolio/      # Portfolio page
│   ├── Pricing/        # Pricing page
│   ├── Blog/           # Blog pages
│   ├── Contact/        # Contact page
│   ├── Auth/           # Login/SignUp
│   ├── Dashboard/      # User dashboard
│   └── Legal/          # FAQ, Privacy, Terms
├── services/           # API services
│   └── api.ts          # API configuration
├── styles/             # Global styles
│   └── global.css      # Global CSS
└── types/              # TypeScript types
    └── index.ts        # Type definitions
```

## Color Scheme

```css
--primary-red: #DC143C
--primary-crimson: #8B0000
--accent-pink: #FFB6C1
--accent-rose: #FF69B4
--dark-bg: #0A0A0A
--dark-card: #1A1A1A
```

## Key Features

### Search Functionality
- Real-time search across services, blog posts, and portfolio
- Dynamic filtering with instant results
- Click to navigate to results
- Responsive search UI

### Form Validation
- Client-side validation
- Error messages
- Success feedback
- Modern gradient buttons

### Authentication
- JWT token storage
- Protected routes
- User session management
- Login/Signup with validation

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly navigation
- Adaptive layouts

## API Integration

All API calls are configured in `src/services/api.ts`:

- **Auth**: signup, login, forgot password, reset password
- **Blog**: CRUD operations
- **Projects**: CRUD operations
- **Contact**: Submit messages
- **Chat Leads**: Submit leads
- **Users**: Admin management

## Environment Variables

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting
- Lazy loading
- Optimized images
- Minimal bundle size

## Deployment

### Netlify
```bash
npm run build
# Deploy dist folder
```

### Vercel
```bash
vercel --prod
```

### AWS S3
```bash
npm run build
aws s3 sync build/ s3://your-bucket-name
```

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## License

© 2024 Devlance. All rights reserved.
