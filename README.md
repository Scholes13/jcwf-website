# JCWF (Jogja Cultural Wellness Festival) 2025

Website untuk Jogja Cultural Wellness Festival 2025 - event yang menggabungkan budaya dan kesehatan di Yogyakarta.

## 🚀 Tech Stack

### Frontend
- **React 18** - Library UI modern
- **Vite** - Build tool yang cepat
- **React Router** - Client-side routing
- **CSS3** - Styling dengan responsive design

### Backend (Coming Soon)
- **Strapi CMS** - Headless CMS untuk content management

## 📁 Project Structure

```
jcwf/
├── frontend/              # React application
│   ├── public/           # Static assets (logo, background)
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── layouts/      # Layout components (Header, Footer)
│   │   ├── pages/        # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Program.jsx
│   │   │   ├── Gallery.jsx
│   │   │   └── Contact.jsx
│   │   ├── constants/    # Constants and data
│   │   ├── utils/        # Utility functions
│   │   ├── App.jsx       # Main App with routing
│   │   └── main.jsx      # Entry point
│   ├── PROJECT_STRUCTURE.md  # Detailed structure guide
│   └── package.json
├── backend/              # Strapi CMS (akan di-setup)
├── index.html            # Original HTML (reference)
├── style.css             # Original CSS (reference)
└── README.md
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v20.19+ atau v22.12+)
- npm atau yarn

### Frontend Setup

1. **Navigate ke folder frontend:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Jalankan development server:**
   ```bash
   npm run dev
   ```

4. **Buka di browser:**
   ```
   http://localhost:5173
   ```

## 🎨 Features

### Saat Ini (Multi-Page Website)
- ✅ Full routing dengan React Router
- ✅ Responsive navigation dengan hamburger menu
- ✅ **Home Page** - Landing page dengan hero section
- ✅ **About Page** - Informasi tentang festival, vision, mission, values
- ✅ **Program Page** - Event schedule (placeholder)
- ✅ **Gallery Page** - Photo/video gallery (placeholder)
- ✅ **Contact Page** - Contact information dan form (placeholder)
- ✅ Header & Footer components
- ✅ Mobile-friendly responsive design
- ✅ Modular component structure
- ✅ Centralized data management (constants)

### Roadmap
- 🔲 Complete Program page dengan event schedule
- 🔲 Complete Gallery dengan image grid
- 🔲 Working contact form
- 🔲 Integrasi dengan Strapi CMS
- 🔲 Dynamic content management
- 🔲 SEO optimization
- 🔲 Performance optimization
- 🔲 Multi-language support (ID/EN)

## 📝 Development

### Available Scripts

**Frontend:**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Project Structure Guide

Lihat `frontend/PROJECT_STRUCTURE.md` untuk panduan lengkap tentang:
- Folder structure detail
- Naming conventions
- Component organization
- Best practices
- Development workflow

### Pages
- `/` - Home/Landing page
- `/about` - About Us
- `/program` - Event Program
- `/gallery` - Gallery
- `/contact` - Contact

## 🎯 Content Management (Future)

Akan menggunakan **Strapi CMS** untuk:
- Edit text content (title, subtitle, descriptions)
- Manage contact information
- Upload/change images (logo, background)
- Event information management
- Program/schedule management
- Gallery management
- Multi-language support (ID/EN)

## 📞 Contact Information

**Event Contact:**
- Fitri Susanti: +62 89513403366
- Ajeng Wirasti: +62 8995290154
- Instagram: [@jcwf.id](https://instagram.com/jcwf.id)
- Email: info@jcwf.id

**Event Details:**
- 📅 November 2025
- 📍 Yogyakarta, Indonesia

## 📄 License

© 2025 Jogja Cultural Wellness Festival (JCWF)

---

**Status:** 🚧 In Active Development
