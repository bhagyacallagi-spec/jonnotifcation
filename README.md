## Job Notification App – Design System

This project is a premium, production-grade design system foundation for a Job Notification App. It focuses on coherent visual language, layout, and reusable primitives, without introducing product-specific features or business logic.

### Design philosophy

- **Calm, intentional, coherent, confident**
- **No gradients, glassmorphism, neon, or decorative effects**
- **Minimal animation**, only 150–200ms ease-in-out transitions on interactive elements

### Foundations

- **Color system**
  - Background: `#F7F6F3`
  - Primary text: `#111111`
  - Accent: `#8B0000`
  - Success (muted): `#4F6F52`
  - Warning (muted): `#B38728`
- **Typography**
  - Headings: serif (`Georgia`, `Times New Roman`, serif)
  - Body: sans-serif (`system-ui`, `Segoe UI`, sans-serif)
  - Body size: 16–18px with line-height 1.6–1.8
  - Text blocks constrained to 720px for comfortable reading
- **Spacing scale**
  - Only: 8px, 16px, 24px, 40px, 64px (and multiples via CSS variables)

All design tokens are available in:

- CSS custom properties in `src/index.css`
- TypeScript tokens in `src/design/tokens.ts`

### Layout structure

Every page built on this system should follow:

1. **Top Bar** – app name (left), step progress (center), status badge (right)
2. **Context Header** – large serif headline and one-line subtext
3. **Primary Workspace (70%) + Secondary Panel (30%)** – implemented via a responsive CSS grid
4. **Proof Footer** – checklist-style confirmation (`UI Built`, `Logic Working`, `Test Passed`, `Deployed`)

The initial `App` component renders this full structure using only design-system primitives.

### Core primitives

- **Buttons** – `.button`, `.button--primary`, `.button--secondary`
  - Primary: solid deep red
  - Secondary: outlined, with subtle hover fill
- **Inputs** – `.input-field`, `.prompt-card__textarea`
  - Clean borders, clear focus state using the accent color
- **Cards** – `.card`
  - Subtle borders, shared radius, no shadows
- **Badges** – `.badge`, `.badge--accent`
- **State text helpers** – `.text-success`, `.text-warning`, `.text-muted`

### Running the app

- **Install dependencies**

```bash
npm install
```

- **Start the dev server**

```bash
npm run dev
```

Then open the printed local URL in your browser. You should see the top bar, context header, 70/30 workspace, and proof footer rendered with the calm, coherent visual language described above.

### Next steps (when you add product features)

- Model steps in the job notification workflow (e.g. define triggers, channels, templates).
- Map system tokens and components directly into each step.
- Add real logic behind the prompt box and proof footer once core flows are defined.

