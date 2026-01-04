# HackerOS

> An AI co-pilot that helps hackers ideate, plan, and finish hackathon projects end-to-end.

**Built for Hacks for Hackers**

HackerOS empowers hackers to go from idea → plan → execution checklist → demo script → Devpost submission in under 10 minutes.

## 🚀 Features

### 1. **Idea Generator**
Generate hackathon-ready project ideas tailored to your skills and time constraints.
- Input: Tech stack, experience level, hackathon duration, theme (optional)
- Output: 3-5 project ideas with problem statements, solutions, and hackathon fit

### 2. **Execution Planner**
Break down your chosen idea into actionable tasks with time estimates.
- High-level architecture overview
- Detailed task checklist with priorities
- Critical path identification

### 3. **Demo Script Generator**
Create a polished 2-minute demo script aligned with MLH judging expectations.
- Opening introduction
- Problem explanation
- Solution walkthrough
- Tech stack explanation
- Closing statement

### 4. **Submission Writer**
Auto-generate professional hackathon submission content.
- Complete README.md
- Devpost description
- Technology stack list
- Learning outcomes

### 5. **Export System**
Export all generated content as markdown files for easy use.

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript + Next.js
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (gemini-1.5-pro, gemini-1.5-flash)
- **State Management**: React Hooks

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## 🏃 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd HackForHackers
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

1. **Generate Ideas**: Enter your tech stack, experience level, and hackathon duration. Optionally add a theme.
2. **Select an Idea**: Choose from the AI-generated project ideas.
3. **Get Execution Plan**: Review the structured plan with tasks and time estimates.
4. **Create Demo Script**: Generate a 2-minute demo script for your presentation.
5. **Generate Submission**: Create README and Devpost content.
6. **Export**: Download all generated files as markdown.

## 🎯 Demo Plan

The demo follows this structure (2 minutes):
- Intro: "This is HackerOS for Hacks for Hackers"
- Input skills + constraints
- Show AI-generated idea
- Show execution plan
- Show demo script
- Show exported README/Devpost files

## 🏆 Judging Alignment

- **Completion**: End-to-end flow works locally
- **Originality**: Meta tool specifically for hackers
- **Design**: Clean, minimal UI
- **Learning**: Demonstrates effective AI orchestration
- **Technology**: Uses long-context Gemini reasoning

## 📁 Project Structure

```
HackForHackers/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate/
│   │   │       └── route.ts      # API routes for Gemini calls
│   │   ├── layout.tsx
│   │   ├── page.tsx               # Main app page
│   │   └── globals.css
│   ├── components/
│   │   ├── IdeaGenerator.tsx
│   │   ├── ExecutionPlanner.tsx
│   │   ├── DemoScript.tsx
│   │   └── SubmissionWriter.tsx
│   └── lib/
│       ├── geminiClient.ts        # Gemini API client
│       ├── prompts.ts             # Prompt templates
│       └── exporter.ts            # File export utilities
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 🔒 Environment Variables

- `GEMINI_API_KEY`: Your Google Gemini API key (required)

## 🚫 Out of Scope (MVP)

- User authentication
- Databases
- Cloud deployment
- Team real-time collaboration
- Payments

## 📝 License

This project is built for the Hacks for Hackers hackathon.

## 🙏 Acknowledgments

- Google Gemini API for AI capabilities
- Next.js team for the amazing framework
- MLH for hackathon inspiration

---

**Happy Hacking! 🎉**

