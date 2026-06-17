# Startup Reality Check

> **Stop building. Start validating.** A brutal, AI-powered reality check for early-stage startup ideas.

Startup Reality Check is a 3-minute validation tool designed to force founders to confront the hardest questions about their market, competition, and execution readiness before writing a single line of code. 

Built with a premium glass-morphic UI, smooth Framer Motion animations, and powered by Google's Gemini AI.

## 🧠 How It Works

The application follows a structured, multi-pass validation architecture:

```mermaid
graph TD
    A[User Visits Landing Page] -->|Starts Assessment| B(Frontend Assessment Form)
    B -->|Completes 17 Questions| C{Submit Data}
    
    subgraph "Vercel Deployment / Backend"
        C -->|POST /api/analyze| D[Serverless Function]
        D -->|Step 1: Calculate Hard Scores| E[Deterministic Scoring Engine]
        D -->|Step 2: Contextual Prompt| F[Gemini AI Interface]
    end
    
    F <-->|Generate Insights| G[(Google Gemini API)]
    
    D -->|Step 3: Combine JSON Data| H{Return Results}
    H -->|Render Dashboard| I[Results Dashboard]
    
    I --> J[Strengths & Risks]
    I --> K[Category Breakdown]
    I --> L[Competitor Landscape]
    I --> M[30-Day Action Plan]
    
    style A fill:#fafafa,stroke:#e4e4e7,color:#09090b
    style B fill:#e0e7ff,stroke:#818cf8,color:#3730a3
    style D fill:#fef3c7,stroke:#f59e0b,color:#b45309
    style G fill:#d1fae5,stroke:#10b981,color:#065f46
    style I fill:#fee2e2,stroke:#ef4444,color:#991b1b
```

## 🛠️ Tech Stack

* **Frontend Framework:** Next.js (App Router)
* **Styling:** Tailwind CSS (v4) with custom CSS Variables
* **UI/UX & Animations:** Framer Motion, Lucide React, Sonner
* **Backend:** Vercel Python Serverless Functions (`/api`) and Next.js Route Handlers (Local Dev Fallback)
* **AI Engine:** Google Gemini API (Flash 2.0)
* **Deployment:** Vercel

## 🚀 Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/reality-of-startups.git
   cd reality-of-startups
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Rename `.env.local.example` to `.env.local` (or create a new `.env.local` file) and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🌐 Deployment

This application is highly optimized for deployment on **Vercel**. 
The repository includes a `vercel.json` configuration file that natively maps the Python backend routing seamlessly for production.

1. Install the Vercel CLI: `npm i -g vercel`
2. Run `vercel --prod`
3. Add your `GEMINI_API_KEY` to the Environment Variables in the Vercel Dashboard.
4. Redeploy.

---
**Built for Digital Heroes**
