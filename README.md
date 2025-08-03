# abtoolkit

A modern full-stack AI-enhanced toolkit built with **Next.js 15**, **React 18**, and **Genkit**, combining intuitive UI components and advanced backend intelligence for web applications. The project features seamless AI integration using Google AI, a comprehensive UI component system with Radix UI, and responsive interactivity through Tailwind CSS and Framer Motion.

---

## 🚀 Introduction

**abtoolkit** is a private, AI-driven development toolkit designed for creating modern, performant, and dynamic web applications. Built with a modular and maintainable architecture, the toolkit is ideal for rapidly prototyping or launching production-grade apps enhanced with Genkit AI services.

---

## ✨ Features

* ⚡ **Next.js 15 with Turbopack** for blazing fast builds and dev refresh
* 🧠 **Genkit + Google AI** integration for intelligent features and workflows
* 🧩 **Radix UI** components for accessible, composable interfaces
* 🎯 **Form validation** using React Hook Form + Zod
* 🌘 **Dark mode support** with `next-themes`
* 📊 **Charting tools** with Recharts
* 📦 **TypeScript-first** development setup
* 🔧 **Patch support** for dependency tweaks via `patch-package`
* 🪄 **Animations** with Framer Motion and Tailwind CSS utilities

---

## 🛠 Installation

```bash
# Clone the repository
git clone https://your-repo-url.com/abtoolkit.git
cd abtoolkit

# Install dependencies
npm install
```

---

## 🚦 Usage

### Development

```bash
npm run dev
```

By default, the app runs on `http://localhost:9002`.

### AI Development Mode

```bash
npm run genkit:dev
# or
npm run genkit:watch
```

### Production

```bash
npm run build
npm start
```

---

## 📜 Scripts

| Command        | Description                                          |
| -------------- | ---------------------------------------------------- |
| `dev`          | Start development server with Turbopack on port 9002 |
| `genkit:dev`   | Launch Genkit AI backend in development mode         |
| `genkit:watch` | Same as above but with file watching                 |
| `build`        | Create optimized production build                    |
| `start`        | Run the production server                            |
| `lint`         | Run ESLint for code linting                          |
| `typecheck`    | Check for TypeScript type errors                     |

---

## 📦 Dependencies

Some key runtime dependencies include:

* **Core Libraries**: `next`, `react`, `react-dom`, `typescript`
* **AI + Backend**: `genkit`, `@genkit-ai/googleai`, `firebase`
* **UI Components**: Radix UI (`@radix-ui/*`), `lucide-react`
* **Styling + Animations**: `tailwindcss`, `tailwindcss-animate`, `framer-motion`
* **Forms & Validation**: `react-hook-form`, `zod`, `@hookform/resolvers`
* **Charts & Visuals**: `recharts`, `react-day-picker`, `react-tweet`

For a complete list, refer to [`package.json`](./package.json).

---

## ⚙️ Configuration

Ensure the following environment files and configuration files are properly set up:

* `.env` – for your API keys and private tokens
* `tsconfig.json` – for TypeScript settings
* `tailwind.config.js` – for Tailwind theme customization
* `postcss.config.js` – for PostCSS plugin config

> You may need to define variables like:
>
> ```
> NEXT_PUBLIC_API_KEY=...
> FIREBASE_PROJECT_ID=...
> ```

---

## 🧪 Troubleshooting

| Issue                        | Solution                                                  |
| ---------------------------- | --------------------------------------------------------- |
| Port 9002 already in use     | Change the `dev` script port or close the conflicting app |
| Genkit startup issues        | Ensure `genkit-cli` is installed and config is valid      |
| Tailwind styles not applying | Confirm correct class usage and Tailwind config setup     |
| Zod validation not working   | Double-check your schema definitions                      |

---

## 👥 Contributors

> *Update this section to credit team members or open-source contributors.*

* **Abdul Jabbar Al Nahid** – *Lead Developer / Maintainer*

---

## 📄 License

**Private Project** – This source code is not licensed for public use or distribution.

> *Consider adding a proper license like MIT, GPL, or Apache if applicable.*


