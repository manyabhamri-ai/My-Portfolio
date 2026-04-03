# My Portfolio - Social Media Manager

A modern, interactive portfolio website for a social media manager specializing in advertisement campaigns. Built with cutting-edge web technologies for stunning visuals and smooth interactions.

## 🚀 Features

- **Interactive Hero Section**: 3D animated cube using React Three Fiber
- **Smooth Animations**: Framer Motion for elegant transitions and interactions
- **Responsive Design**: TailwindCSS for mobile-first styling
- **Contact Form**: EmailJS integration for direct communication
- **Service Showcase**: Display all services and expertise
- **Portfolio Gallery**: Showcase successful campaigns and projects
- **Professional Navigation**: Fixed navbar for easy site navigation

## 🛠️ Tech Stack

- **React** - JavaScript library for building UIs
- **Vite** - Fast bundler and development environment
- **TailwindCSS** - Utility-first CSS framework
- **React Three Fiber** - 3D rendering with Three.js
- **Drei** - Helpers and abstractions for R3F
- **Framer Motion** - Advanced animation library
- **EmailJS** - Form handling and email integration
- **Magic UI** - Prebuilt UI components (CLI available)

## 📋 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd My-Portfolio
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Project

### Development Server
```bash
npm run dev
```
Visit `http://localhost:5173/` to view your portfolio.

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       - Fixed navigation bar
│   ├── Hero.jsx         - Hero section with 3D cube
│   ├── About.jsx        - About section
│   ├── Services.jsx     - Services showcase
│   ├── Portfolio.jsx    - Portfolio/projects gallery
│   └── Contact.jsx      - Contact form with EmailJS
├── App.jsx              - Main app component
├── main.jsx             - Entry point
└── index.css            - Global styles
```

## ⚙️ Configuration

### EmailJS Setup

To enable the contact form:

1. Create a free account at [EmailJS](https://www.emailjs.com/)
2. Get your Service ID, Template ID, and Public Key
3. Update these values in [src/components/Contact.jsx](src/components/Contact.jsx):

```javascript
await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  formData,
  'YOUR_PUBLIC_KEY'
);
```

### Tailwind Configuration

Custom Tailwind configuration can be modified in [tailwind.config.js](tailwind.config.js).

## 🎨 Adding Magic UI Components

To add Magic UI components:
```bash
npx magicui-cli add <component-name>
```

## 📚 Using Aceternity UI

Aceternity UI components are available as copy-paste components. Visit [aceternity.com](https://aceternity.com) to browse and copy components directly into your project.

## 🚀 Deployment

The project can be deployed to any static hosting service:

- **Vercel**: `npm install -g vercel && vercel`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Configure GitHub Actions workflow

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💡 Tips

- Customize colors and fonts in `tailwind.config.js`
- Add more 3D elements by modifying [src/components/Hero.jsx](src/components/Hero.jsx)
- Extend animations using Framer Motion documentation
- Update portfolio projects in [src/components/Portfolio.jsx](src/components/Portfolio.jsx)
- Add services in [src/components/Services.jsx](src/components/Services.jsx)

## 🤝 Support

For questions or issues, feel free to open an issue or contact through the portfolio contact form.