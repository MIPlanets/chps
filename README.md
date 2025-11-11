# CHPS Website

An interactive 3D Earth globe visualization built with React.js and Three.js.

![Earth Globe](https://github.com/user-attachments/assets/63df9c6a-723f-4673-a782-81a276cbaa28)

## Features

- 🌍 Interactive 3D Earth globe
- 🖱️ User controls:
  - **Click and drag** to rotate the globe
  - **Scroll** to zoom in/out
  - **Right-click and drag** to pan
- ⚡ Auto-rotation enabled
- 🎨 Built with React.js and Three.js

## Tech Stack

- **React** 19.2.0 - UI framework
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Vite** - Build tool and dev server

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### Build

```bash
# Build for production
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

## Project Structure

```
chps/
├── src/
│   ├── Earth.jsx       # 3D Earth globe component
│   ├── App.jsx         # Main application component
│   ├── App.css         # Application styles
│   ├── index.css       # Global styles
│   └── main.jsx        # Application entry point
├── public/             # Static assets
├── index.html          # HTML template
└── package.json        # Project dependencies
```

## Linting

```bash
# Run ESLint
npm run lint
```

## License

This project is part of the CHPS (MIPlanets) organization.

