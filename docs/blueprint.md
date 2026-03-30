# **App Name**: HALL OF DEV

## Core Features:

- Authentication & Tenant Switching: Secure JWT-based authentication for user login and a UI component to easily select and switch between active developer identities (tenants).
- Tenant Management: Create, view, edit, and delete multiple developer identities, each representing a distinct GitHub account or persona.
- GitHub Account Integration: Securely connect and manage GitHub accounts for each tenant, including storing access tokens and fetching repository metadata and README files.
- Project Graveyard Management: Add, view, edit, and delete 'graveyard' projects, with all data strictly scoped and isolated to the active tenant. Projects include name, description, status, GitHub repo URL, and live URL.
- GitHub README Rendering: Fetch and cache README.md files from linked GitHub repositories and render them beautifully within the application for project insights.
- Project Progress Tracking: Track the completion status of projects using flexible percentage-based indicators or customizable checklist-based features.
- AI Project Revival Tool: Leverage generative AI to provide intelligent suggestions, next steps, and fresh ideas to 'resurrect' dormant projects or push them towards completion.

## Style Guidelines:

- A dark theme for a 'graveyard aesthetic'. The primary interactive color is a muted deep purple (#594666), balancing professionality with a hint of unconventional depth. The background is a very dark, subtly tinted gray (#19171B). An accent of bright cool blue (#6666F0) provides high contrast for call-to-actions and important highlights.
- Headline font: 'Space Grotesk' (sans-serif), for a modern, techy, and slightly industrial feel. Body font: 'Inter' (sans-serif), chosen for its objective readability and versatility across various text lengths and UI elements. 'Source Code Pro' (monospace) for displaying any code snippets.
- Use sleek, professional icons with a subtle abstract quality that hints at the 'graveyard' theme without being overly literal. Focus on icons that clearly represent development concepts, project status, and tenant switching.
- A minimalist and functional layout with a prominent top navigation bar featuring the crucial tenant switcher dropdown. Projects are displayed as clean 'card' components, offering visual hierarchy and intuitive interaction. Integrate progress bars within project cards for at-a-glance status updates.
- Subtle, smooth animations for state changes, such as opening the tenant switcher, filtering projects, or interacting with project cards, ensuring a polished and responsive user experience without being distracting.