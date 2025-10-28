# JCWF Website - Project Structure & Development Guide

## 📁 Folder Structure

```
frontend/
├── public/                 # Static assets
│   ├── logo.png           # JCWF logo
│   ├── bg.jpg             # Background images
│   └── ...                # Other static files
│
├── src/
│   ├── assets/            # Dynamic assets (images, icons, fonts)
│   │   ├── images/        # Image files
│   │   └── icons/         # Icon files
│   │
│   ├── components/        # Reusable UI components
│   │   ├── common/        # Common components (Button, Card, etc)
│   │   ├── sections/      # Page sections (Hero, Features, etc)
│   │   └── ...
│   │
│   ├── layouts/           # Layout components
│   │   ├── Header.jsx     # Navigation bar
│   │   ├── Footer.jsx     # Footer
│   │   └── MainLayout.jsx # Main layout wrapper
│   │
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Landing page
│   │   ├── About.jsx      # About Us page
│   │   ├── Program.jsx    # Event program/schedule
│   │   ├── Gallery.jsx    # Photo/video gallery
│   │   └── Contact.jsx    # Contact page
│   │
│   ├── constants/         # Constants and configuration
│   │   ├── siteData.js    # Site-wide data (contact info, social media)
│   │   ├── menuItems.js   # Navigation menu items
│   │   └── eventData.js   # Event information
│   │
│   ├── utils/             # Utility functions
│   │   ├── helpers.js     # Helper functions
│   │   └── api.js         # API calls (future: Strapi integration)
│   │
│   ├── styles/            # Global styles (if using CSS modules)
│   │   ├── variables.css  # CSS variables
│   │   └── global.css     # Global styles
│   │
│   ├── App.jsx            # Main App component (Router setup)
│   ├── App.css            # App styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global base styles
│
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Pages & Features

### 1. **Home / Landing Page** (`pages/Home.jsx`)
- Hero section with festival branding
- Quick info (date, location)
- Featured highlights
- Call-to-action buttons
- Contact quick info

### 2. **About Us** (`pages/About.jsx`)
- Festival overview
- Vision & Mission
- Organizing team/committee
- Partners & sponsors

### 3. **Program/Schedule** (`pages/Program.jsx`)
- Event schedule/timeline
- Activities list
- Workshop details
- Speaker/facilitator profiles

### 4. **Gallery** (`pages/Gallery.jsx`)
- Photo gallery
- Video gallery
- Past event highlights
- Media coverage

### 5. **Contact** (`pages/Contact.jsx`)
- Contact form
- Contact information
- Location map
- Social media links

## 🧩 Component Organization

### Layout Components (`layouts/`)
- **Header**: Navigation, logo, menu
- **Footer**: Copyright, links, social media
- **MainLayout**: Wrapper untuk semua pages

### Common Components (`components/common/`)
- Button
- Card
- Modal
- Loading
- etc.

### Section Components (`components/sections/`)
- HeroSection
- AboutSection
- ProgramSection
- GallerySection
- ContactSection
- etc.

## 📝 Naming Conventions

### Files & Folders
- **Components**: PascalCase (e.g., `Header.jsx`, `HeroSection.jsx`)
- **Utilities**: camelCase (e.g., `helpers.js`, `api.js`)
- **Constants**: camelCase (e.g., `siteData.js`)
- **Styles**: Same name as component (e.g., `Header.css` for `Header.jsx`)

### Code
- **Components**: PascalCase (e.g., `const Header = () => {}`)
- **Functions**: camelCase (e.g., `const handleClick = () => {}`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `const API_URL = ''`)
- **Props**: camelCase (e.g., `title`, `onClick`)

## 🎨 Styling Strategy

### Current: Plain CSS
- Component-specific CSS files
- Global styles in `index.css`
- BEM or similar naming convention

### Future Options:
- CSS Modules
- Tailwind CSS
- Styled Components

## 🔄 State Management

### Current Phase: React State
- `useState` for local state
- `useContext` for shared state (if needed)

### Future: 
- Redux/Zustand (if complex state needed)
- React Query (for API data)

## 🌐 Routing Structure

```
/                  → Home/Landing Page
/about            → About Us
/program          → Event Program/Schedule
/gallery          → Gallery
/contact          → Contact
```

## 📦 Dependencies to Install

```bash
# Core routing
npm install react-router-dom

# Future: Form handling
npm install react-hook-form

# Future: API integration
npm install axios
```

## 🚀 Development Workflow

### 1. Create New Page
```bash
# Create page file
touch src/pages/NewPage.jsx
touch src/pages/NewPage.css

# Add route in App.jsx
# Add menu item in constants/menuItems.js
```

### 2. Create New Component
```bash
# Create in appropriate folder
touch src/components/sections/NewSection.jsx
touch src/components/sections/NewSection.css

# Import and use in page
```

### 3. Add New Data
```bash
# Add to constants/
# Import where needed
```

## 🔗 Integration with CMS (Future)

### Strapi Integration Plan:
1. Content Types akan mirror halaman:
   - Home Content
   - About Content
   - Programs/Events
   - Gallery Items
   - Contact Info

2. API calls di `utils/api.js`
3. Environment variables untuk API URL
4. Loading states untuk data fetching

## ✅ Best Practices

1. **Component Size**: Keep components small and focused
2. **Reusability**: Extract repeated code into components
3. **Props**: Use prop-types or TypeScript for type checking
4. **CSS**: Scope styles to components
5. **Constants**: Store all static data in constants/
6. **Comments**: Document complex logic
7. **File Organization**: Group related files together
8. **Performance**: Use React.memo for expensive components

## 🎯 Current Phase Checklist

- [ ] Install React Router
- [ ] Create layout components (Header, Footer)
- [ ] Setup routing structure
- [ ] Create constants for site data
- [ ] Build Home page
- [ ] Build About page
- [ ] Build Program page
- [ ] Build Gallery page
- [ ] Build Contact page
- [ ] Add responsive design
- [ ] Test all pages
- [ ] Optimize performance

## 🔮 Future Enhancements

- [ ] Add animations (Framer Motion)
- [ ] Implement dark mode
- [ ] Add multi-language support (i18n)
- [ ] Integrate with Strapi CMS
- [ ] Add SEO optimization
- [ ] Implement PWA features
- [ ] Add analytics tracking

---

**Note**: Struktur ini dirancang untuk scalable dan maintainable. Setiap perubahan harus mengikuti struktur yang sudah ditentukan.
