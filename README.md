# Satyam Metro Showstopper - React Landing Page

A modern, responsive React-based landing page for Satyam Metro Showstopper real estate project in Kharghar, Navi Mumbai.

## Features

- **Fully Responsive Design** - Perfect display on all devices (desktop, tablet, mobile)
- **Modern React Architecture** - Component-based structure for maintainability
- **Interactive Elements** - Image carousels, modals, and smooth scrolling navigation
- **SEO Optimized** - Complete meta tags and structured data
- **Performance Optimized** - Lazy loading images and optimized assets
- **Bootstrap Integration** - Responsive grid system and components
- **Font Awesome Icons** - Beautiful iconography throughout
- **Owl Carousel** - Smooth image sliders for amenities
- **Fancybox Gallery** - Elegant image lightbox functionality

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation and hero section
│   ├── About.js           # Project information
│   ├── Price.js           # Pricing table
│   ├── Amenities.js       # Amenities carousel
│   ├── Gallery.js         # Image gallery
│   ├── FloorPlans.js      # Floor plan section
│   ├── Location.js        # Location and connectivity
│   ├── NRIServices.js     # NRI services information
│   ├── RERA.js            # RERA compliance
│   ├── Footer.js          # Footer section
│   ├── FloatingElements.js # WhatsApp and mobile buttons
│   └── Modals.js          # All popup forms
├── assets/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   └── images/            # All project images
├── App.js                 # Main app component
└── index.js              # Entry point
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## Key Components

### Header Component
- Fixed navigation with smooth scrolling
- Responsive carousel for hero images
- Project information overlay
- Mobile-optimized navigation

### Interactive Elements
- **Modals**: Brochure download, site visit booking, pricing inquiries
- **Carousel**: Bootstrap carousel for hero images and amenities
- **Gallery**: Fancybox integration for image viewing
- **Forms**: Contact forms with validation

### Responsive Design
- **Desktop**: Two-column layout with fixed sidebar
- **Tablet**: Optimized layout for medium screens  
- **Mobile**: Single column with bottom action buttons

## Technologies Used

- **React 18** - Modern React with hooks
- **Bootstrap 5** - Responsive framework
- **jQuery** - For carousel and modal functionality
- **Owl Carousel** - Amenities slider
- **Fancybox** - Image gallery lightbox
- **Font Awesome** - Icon library
- **Google Fonts** - Poppins font family

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- Lazy loading images
- Optimized image formats (WebP)
- Minified CSS and JavaScript
- Responsive images with multiple sizes
- Efficient component rendering

## Customization

The project maintains the exact design and functionality of the original HTML version while providing the benefits of React's component architecture. All styling is preserved in the main CSS file, and components can be easily modified or extended.

## Contact Integration

- WhatsApp integration for instant messaging
- Phone call functionality
- Multiple contact forms for different purposes
- Lead capture and inquiry management

## Deployment

The project is ready for deployment to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

Run `npm run build` to create the production build in the `build/` directory.