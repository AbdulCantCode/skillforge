# ⚔️ SkillForge: AI-Powered Placement Prep Platform

SkillForge is a comprehensive, state-of-the-art platform designed to sharpen your technical and professional skills for placement success. Leveraging advanced AI, SkillForge provides personalized feedback and practice across various domains.

---

## 🔥 Key Features

- **💻 AI Coding Coach**: Practice Data Structures and Algorithms with real-time AI feedback and performance analysis.
- **🧠 Intelligent Aptitude Tests**: Master Quantitative, Logical, and Verbal reasoning with curated question sets.
- **🗣️ Communication Skill Forge**: Enhance your professional conversation and English speaking skills through AI-driven sessions.
- **📄 Pro Resume Builder**: Create standout resumes with AI suggestions to bypass ATS and impress recruiters.
- **👔 Mock Interview Simulations**: Experience realistic, AI-led interviews tailored to your target roles.
- **⌨️ Dynamic Typing Test**: Level up your WPM with infinite text generation and live performance insights.
- **🏅 Certifications & Tracking**: Earn badges as you progress and track your growth on a global leaderboard.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI Engine**: [Anthropic Claude 3.5 Sonnet](https://www.anthropic.com/) / [Google Gemini](https://deepmind.google/technologies/gemini/)
- **Database**: [Drizzle ORM](https://orm.drizzle.team/) with [PostgreSQL](https://www.postgresql.org/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **UI & Styling**: [TailwindCSS](https://tailwindcss.com/), Framer Motion, and Lucide Icons
- **Deployment**: [Vercel](https://vercel.com/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- A PostgreSQL database instance
- API keys for Anthropic or Google Gemini

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/skillforge.git
   cd skillforge
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory and add the necessary tokens (see `.env.example`).

4. **Run the development server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to start your journey.

---

## 📜 Development Workflow

We use a modular approach for building SkillForge:

- `src/app`: Next.js App Router pages and API routes.
- `src/components`: UI components organized by feature.
- `src/lib`: Core logic, AI helpers, and database utilities.
- `src/types`: Shared TypeScript interfaces.

---

## 🤝 Contributing

Contributions are welcome! If you have ideas for new features or find any bugs, feel free to open an issue or submit a pull request.

## 📄 License

This project is open-sourced under the [MIT License](LICENSE).

---

*Built with ❤️ for the next generation of engineers.*
