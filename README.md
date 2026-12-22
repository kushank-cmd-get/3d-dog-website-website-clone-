# 3D Website

A cinematic, scroll-based creative studio website built with React and Three.js. The experience combines an animated GLB 3D model, matcap textures, GSAP scroll animations, and a full-screen editorial layout.

## Features

- Interactive 3D canvas rendered with React Three Fiber
- Animated dog model loaded from a compressed `.glb` file
- Custom matcap and normal-map materials
- Scroll-driven camera and model movement with GSAP and ScrollTrigger
- Full-screen sections with a dark studio-style visual theme
- Responsive Vite development environment with hot module replacement

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [React Three Drei](https://drei.docs.pmnd.rs/)
- [GSAP](https://gsap.com/) + ScrollTrigger
- [Oxlint](https://oxc.rs/docs/guide/usage/linter)

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

```bash
# Clone the repository
git clone <[your-repository-url](https://github.com/kushank-cmd-get/3d-dog-website-website-clone-)>

# Enter the project directory
cd "3D website"

# Install dependencies
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The optimized output is generated in `dist/`.

### Preview the Production Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |

## How It Works

The app uses a fixed `<Canvas>` as the background for the page. [src/components/dog.jsx](src/components/dog.jsx) loads `/models/dog.drc.glb`, applies separate dog and branch materials, and plays the model's `Take 001` animation.

[src/App.jsx](src/App.jsx) defines the page sections and overlays them above the 3D scene. GSAP timelines in the dog component connect the model position and rotation to page scrolling.

## Project Structure

```text
.
├── public/
│   ├── models/
│   │   └── dog.drc.glb
│   ├── background-m.png
│   ├── branches_diffuse.jpeg
│   ├── branches_normals.jpeg
│   ├── dog_normals.jpg
│   ├── mat-2.png
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   └── dog.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Customization

- Edit page copy and sections in [src/App.jsx](src/App.jsx).
- Update layout and typography in [src/App.css](src/App.css).
- Replace or reconfigure the 3D model in [src/components/dog.jsx](src/components/dog.jsx).
- Add or replace public textures and the 3D model inside [public/](public/).
- Adjust the background image through the `Canvas` style in [src/App.jsx](src/App.jsx).

## Deployment

Run `npm run build`, then deploy the contents of `dist/` to a static host such as Vercel, Netlify, GitHub Pages, Cloudflare Pages, or a static web server.

Make sure the deployment host serves the files in `public/` from the root of the application.
