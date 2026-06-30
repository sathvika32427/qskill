# Ninja Code Academy

A premium educational platform homepage inspired by Coding Ninjas, built from scratch using **React (Vite)**, **Tailwind CSS**, and **React Icons**.

## 🚀 Key Features

* 💻 **Premium Visual Mockups:** CSS-based interactive mockups simulating coding editors, statistics overlays, and live dashboard elements.
* ⚙️ **Modular React Components:** Separated building blocks for Hero, Courses, Roadmaps, Alumni, and Partners.
* 📱 **Fully Responsive Layouts:** Highly optimized for mobile views, tablet aspect-ratios, and widescreen desktops.
* 🎨 **Curated Aesthetic Theme:** Custom slate-dark base theme paired with vibrant orange accents, glowing gradients, glassmorphism panels, and smooth hover translations.
* 📄 **Clean Database Architecture:** Dummy database schemas mapped into clean visual catalog elements.

## 🛠️ Tech Stack & Dependencies

* **Frontend:** React.js (v18)
* **Build Engine:** Vite
* **Styling System:** Tailwind CSS (with custom animations and palettes)
* **Icon Engine:** React Icons
* **Routing System:** React Router DOM (prepared for multi-page scale)

## 📁 Directory Structure

```
ninja-code-academy/
 ├── src/
 │    ├── assets/       # Visual media and static graphics
 │    ├── components/   # Isolated reusable view panels (Navbar, Hero, CourseCard...)
 │    ├── data/         # Mock database entries (courses, reviews, FAQs...)
 │    ├── pages/        # Unified page routing entrypoints (Home...)
 │    ├── App.jsx       # Routing wrapper setup
 │    ├── index.css     # Tailored tailwind utilities, mesh styles, scrollbar styling
 │    └── main.jsx      # Bootstrapper entrypoint
 ├── index.html         # Root HTML entrypoint with metadata and Google Fonts
 ├── package.json       # Project scripts and configurations
 ├── tailwind.config.js # Extended Tailwind palette & keyframes
 ├── postcss.config.js  # Preprocessor parameters
 └── vite.config.js     # Bundler options
```

## ⚙️ Quick Start Installation

### 1. Install Dependencies
Run the following command within the project root to install dependencies:
```bash
npm install
```

### 2. Start Local Development Server
Launch the development server on `localhost:5173`:
```bash
npm run dev
```

### 3. Compile Production Bundle
Compile the files into optimized build assets inside `/dist`:
```bash
npm run build
```
