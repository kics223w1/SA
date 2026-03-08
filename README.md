# Electron React Vite Boilerplate

This project is a clean, barebones starter template using **Electron**, **React**, **TypeScript**, and **Vite**. It has been stripped down from a previous application to provide a solid foundation for rebuilding a new desktop app.

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed, along with [pnpm](https://pnpm.io/) as the package manager.

```bash
# Install pnpm globally if you haven't already
npm install -g pnpm
```

### Installation

Clone the repository and install the dependencies:

```bash
pnpm install
```

---

## 💻 Running the App Locally

To start the application in development mode with Hot Module Replacement (HMR) for the React frontend, run:

```bash
pnpm run dev
```

This will automatically open the Electron application window. The renderer process runs on localhost via Vite, allowing your UI changes to update instantly.

---

## 📦 Packaging for Release

When you are ready to build the production version of your application into an installer or executable, use the packaging scripts.

### Build for Current OS

To package the application for your current operating system (e.g., building a `.app` and `.dmg` if you are on macOS):

```bash
pnpm run package
```

### Cross-Platform Building

Because this project relies on specific binary dependencies, you need to download the target platform dependencies before packaging for that platform.

#### 🍎 macOS

```bash
# Download macOS dependencies first (if on another OS)
pnpm run uv:download:mac

# Package for macOS
pnpm run package:mac
```

#### 🪟 Windows

You can cross-compile Windows `.exe` installers directly from your Mac without a Windows license.

```bash
# Download Windows dependencies first
pnpm run uv:download:win

# Package for Windows
pnpm run package:win
```

#### 🐧 Linux

```bash
# Download Linux dependencies first
pnpm run uv:download:linux

# Package for Linux (.deb, AppImage)
pnpm run package:linux
```

### Build Outputs

After a successful packaging run, the output installers and executables will be available in the **`release/`** directory at the root of the project.

---

## 🛠 Project Structure

- **`src/`**: The React frontend (Renderer Process). Edit `src/App.tsx` to start building your UI.
- **`electron/`**: The Electron backend (Main Process).
  - `main/index.ts`: The main entry point for Electron.
  - `main/ipc-handlers.ts`: Handlers for Main-Renderer communication.
  - `preload/index.ts`: Preload scripts exposed to the renderer.
- **`scripts/`**: Build and bundling scripts.
# SA
