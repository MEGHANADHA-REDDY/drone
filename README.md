# Drone Website

A modern, interactive landing page featuring 3D drone visualization built with Next.js, Three.js, and React Three Fiber.

## Features

- 🚁 Interactive 3D drone models
- ✨ Smooth animations and transitions
- 🎨 Modern UI with Tailwind CSS
- ⚡ Next.js 14 with App Router
- 📱 Responsive design
- 🎯 TypeScript for type safety

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
drone/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Drone.tsx        # 3D Drone component
│   └── DroneScene.tsx   # Scene wrapper with animations
└── public/              # Static assets
```

## Technologies

- **Next.js 14** - React framework
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type safety
- **Framer Motion** - Animation library (for future use)

## Next Steps

- Add more drone models
- Create additional pages/sections
- Enhance animations
- Add interactive controls
- Implement scroll-triggered animations

