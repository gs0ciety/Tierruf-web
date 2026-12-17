# Tierruf — Educational Animal Games Frontend

**Tierruf** is an interactive educational game web app designed to help children explore animals, sounds, silhouettes, and names, built with React, TypeScript, and Vite under **gs0ciety**.

🔗 **Live App:** [Play Tierruf](https://www.gsociety.com.ar/tierruf-app/)

## Game Modes

- **Pad** — Explore 28 animals and listen to their sounds.
- **Shape** — Identify the animal from its silhouette.
- **Sound** — Listen to an animal sound and pick the matching animal.
- **Name** — Match the animal name to its illustration.

## Tech Stack

- **React 18 + TypeScript**
- **Vite** (dev server & production bundler)
- **Redux** (`react-redux` for game mode, question state, and victory feedback)
- **Lottie** (`@lottiefiles/react-lottie-player` for win animations)
- **Plain CSS** (responsive layout)

## Related Repositories

- Android app: [`gs0ciety/tierruf-android`](https://github.com/gs0ciety/tierruf-android)
- Legal / Terms: [`gs0ciety/tierruf-terms-and-conditions`](https://github.com/gs0ciety/tierruf-terms-and-conditions)

## Running Locally

1. Ensure **Node.js** (v22+) and **npm** are installed.
2. Clone and install dependencies:
   ```bash
   git clone https://github.com/gs0ciety/Tierruf-web.git
   cd Tierruf-web
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` — Start Vite dev server.
- `npm run lint` — Run ESLint (`--max-warnings 0`).
- `npm run build` — Type-check (`tsc`) and build production bundle to `dist/`.
- `npm run preview` — Preview the production build locally.

## CI/CD

- **CI** (`.github/workflows/ci.yml`): runs `npm ci`, `npm run lint`, and `npm run build` on pull requests and pushes to `main`.
- **Deploy** (`.github/workflows/deploy.yml`): builds and deploys `dist/` to `https://www.gsociety.com.ar/tierruf-app/` on pushes to `main`.
