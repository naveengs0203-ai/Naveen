# iPhone 17 Pro Landing Page

A modern landing page built with React showcasing the iPhone 17 Pro. This project demonstrates a clean, responsive design with smooth animations and an interactive color selector.

## Technologies

This project uses React 19 with Vite as the build tool. Styling is handled with Tailwind CSS, and animations are powered by AOS (Animate On Scroll) for a polished user experience.

## Getting Started

Make sure you have Node.js installed on your system. Then install the dependencies:

```bash
npm install
```

To start the development server, run:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` or the port shown in your terminal.

## Building for Production

When you're ready to build for production:

```bash
npm run build
```

This creates an optimized build in the `dist` folder. You can preview it locally with:

```bash
npm run preview
```

## Project Overview

The landing page consists of several main sections. The navigation bar stays fixed at the top and provides smooth scrolling to different sections. The hero section features a large background image with a call-to-action button and pricing information.

The intro section highlights key specifications like the display, chip, camera system, and battery life. Below that, the highlights section showcases the design, the A18 Pro chip, and the advanced camera system with details about each lens.

One of the interactive features is the color selector, which allows users to switch between three titanium finishes: Blue, Natural, and Orange. The page updates the iPhone image based on the selected color.

The footer includes organized links for purchasing, specifications, support, and general Apple information.

## Features

The page includes smooth scroll animations that trigger as you navigate through the content. The color selector uses React state to manage the selected color and update the displayed image accordingly. All sections are fully responsive and adapt to different screen sizes.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Create a production build
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Notes

This is an educational project created as part of React studies. The content and images related to the iPhone 17 Pro are for demonstration purposes only.
