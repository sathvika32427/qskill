# 🌍 Text Translator Web Application

A modern, responsive, and visually stunning Text Translator web application built using **React.js (Vite)** and styled with **Tailwind CSS**. The app integrates a translation API from **RapidAPI** using **Axios** to translate English text into 12+ local and international languages.

## 🚀 Key Features

*   **Premium Glassmorphic UI:** A beautiful centered card layout with smooth background gradients, animated ambient blobs, and micro-interactions.
*   **12+ Supported Languages:** Translate seamlessly between:
    *   Hindi (हिन्दी)
    *   Telugu (తెలుగు)
    *   Tamil (தமிழ்)
    *   Kannada (ಕನ್ನಡ)
    *   Malayalam (മലയാളം)
    *   French (Français)
    *   German (Deutsch)
    *   Spanish (Español)
    *   Japanese (日本語)
    *   Korean (한국어)
    *   Chinese (中文)
    *   Arabic (العربية)
    *   English (English)
*   **Dual-way Pronunciation (Text-to-Speech):** High-end audio playback for both source and translated text using the Web Speech Synthesis API.
*   **Swap Languages & Text:** Swaps source and target languages instantly, along with their respective input/output text boxes.
*   **Utility Tools:** Includes a Click-to-Copy button with copy success animations, an instant Clear button, and a live character counter (up to 2,000 characters).
*   **Robust Error States:** Dynamic user-friendly error alerts if API limits, hosts, or authorization keys fail.
*   **Responsive Web Design:** Handcrafted using Tailwind CSS utility styles optimized for mobile, tablet, and desktop viewports.

---

## 📂 Project Structure

```text
text-translator/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # App title header and sub-elements
│   │   ├── Translator.jsx       # Main orchestrator, states & logic
│   │   ├── LanguageSelect.jsx   # Dynamic language dropdown selection
│   │   ├── TextArea.jsx         # Input text box with character counters
│   │   ├── Result.jsx           # Output panel with Copy function
│   │   └── Loader.jsx           # Overlay spinner for translation load states
│   ├── services/
│   │   └── api.js               # RapidAPI Axios service wrapper
│   ├── App.jsx                  # App container & decorative background blurs
│   ├── main.jsx                 # Entry mounting node
│   └── index.css                # Global styles, animations & font imports
│
├── .env                         # Environmental configuration (Ignored by Git)
├── package.json                 # Dependency manifest
├── vite.config.js               # Vite configurations
├── tailwind.config.js           # Tailwind utility config (v3)
├── postcss.config.js            # PostCSS configuration
└── README.md                    # Documentation
```

---

## 🛠️ Installation & Setup

Follow these steps to run the application locally.

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Clone/Copy the Project
Navigate to the `text-translator/` directory in your terminal:
```bash
cd text-translator
```

### 3. Install Dependencies
Install all package configurations:
```bash
npm install
```

### 4. Configure Environment Variables
Create a file named `.env` in the root of the `text-translator/` directory and populate your credentials:

```env
# Your RapidAPI Account Key (Retrieve from rapidapi.com developer panel)
VITE_RAPID_API_KEY=your_actual_api_key_here

# The translation host domain (defaults to text-translator2.p.rapidapi.com)
VITE_RAPID_API_HOST=text-translator2.p.rapidapi.com
```

> **Compatible APIs:** The services file is designed to automatically detect and support multiple translation endpoints including:
> *   `text-translator2.p.rapidapi.com` (using parameter schema `source_language`, `target_language`, `text`)
> *   `google-translate1.p.rapidapi.com` (using standard `q`, `target`, `source` schema)

---

## 💻 Running the Application

Start the local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production
To build a highly optimized distribution bundle:
```bash
npm run build
```
The output files will be compiled inside the `/dist` directory.
