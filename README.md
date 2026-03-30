# HALL OF DEV | Project Graveyard 🪦

**HALL OF DEV** is a thematic "Project Graveyard" designed for developers to document and pay respects to their dormant, stalled, or abandoned projects. Instead of letting old repositories gather digital dust in silence, this platform gives them a final resting place where they can be reflected upon—and perhaps even resurrected.

## 🌟 Features

- **Multi-Tenant Developer Identities**: Switch between different personas (Personal, Work, Experimental) to manage project burials across different facets of your coding life.
- **The Graveyard Dashboard**: A specialized UI to visualize the state of your "deceased" ideas, featuring stats on dormant vs. active projects.
- **AI Project Revival (Genkit)**: Not ready to say goodbye? Our integrated AI consultant analyzes your project's remains and suggests actionable steps to bring it back to life using Google's Gemini models.
- **Detailed Burial Logs**: Document the original vision, features implemented, and the reason for burial.
- **Thematic UI**: A dark, atmospheric interface built with Tailwind CSS and ShadCN UI, designed to feel like a digital catacomb.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/)
- **AI Engine**: [Genkit](https://firebase.google.com/docs/genkit) (with Google Gemini)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Space Grotesk (Headline), Inter (Body)

## 🚀 How It Works

1. **Browse the Catacombs**: Explore projects organized by "Tenant" (developer identity) using the switcher in the navigation bar.
2. **Inspect the Remains**: Click on any project card to see its original README, feature progress, and metadata.
3. **Summon the Spirits**: Use the **AI Project Revival** tool on the project detail page. The AI analyzes the project description and tags to generate a fresh, actionable plan for resurrection.
4. **Manage the Dead**: Update project statuses or "erase them forever" from the graveyard if they no longer serve a purpose.

## 📦 Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL 14+ installed (local or cloud)
- A Google AI (Gemini) API key

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables in a `.env` file:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/hallofdev"
   GOOGLE_GENAI_API_KEY="your_api_key_here"
   NEXTAUTH_URL="http://localhost:9002"
   NEXTAUTH_SECRET="your_secret_here"
   ```
   
   📝 See [Environment Setup Guide](./docs/environment-setup-guide.md) for detailed instructions.

4. Set up the database:
   ```bash
   # Generate Prisma Client
   npm run db:generate
   
   # Run migrations
   npm run db:migrate
   
   # Seed with sample data
   npm run db:seed
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:9002](http://localhost:9002) to view your graveyard.

## 📜 Scripts

- `npm run dev`: Starts the Next.js development server on port 9002.
- `npm run build`: Build for production.
- `npm run start`: Start production server.
- `npm run genkit:dev`: Starts the Genkit UI for debugging AI flows.
- `npm run genkit:watch`: Genkit with auto-reload.
- `npm run db:generate`: Generate Prisma Client.
- `npm run db:migrate`: Run database migrations.
- `npm run db:push`: Push schema changes to database.
- `npm run db:studio`: Open Prisma Studio.
- `npm run db:seed`: Seed database with sample data.
- `npm test`: Run tests in watch mode.
- `npm run test:ci`: Run tests once (for CI).
- `npm run test:coverage`: Run tests with coverage report.
- `npm run lint`: Run ESLint.
- `npm run typecheck`: Check TypeScript types.
- `npm run zip`: Packages the project into a `project.zip` file for easy sharing or backup.
