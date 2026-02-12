# Mzansi AI Tutor (MVP+ Scaffold)

Production-minded full-stack scaffold for CAPS + NSC Grade 7-12 tutoring.

## Stack
- Next.js 14 (web + API)
- PostgreSQL + Prisma
- JWT auth, bcrypt hashing
- Framer Motion animations
- Vitest unit tests
- Expo mobile placeholder structure (Phase 2 implementation path)

## Implemented capabilities
- Role-based auth endpoints (`learner` / `teacher`) with SA phone validation and auth rate limiting.
- CAPS/NSC-aware tutor prompt builder with guardrails.
- Learner dashboard, quiz, tutor chat, exam mode, progress screens.
- Teacher dashboard, lesson planner and class screens.
- POPIA flows: data export and account deletion endpoints.
- Robust data model covering users, profiles, curriculum, quizzes, classes, assignments, audit logs and optional messages.
- Curriculum seed: full subject catalog + grade 7-12 term structures with sample lessons and Grade 12 past-paper placeholders.

## Run locally
1. Install deps:
   ```bash
   npm install
   ```
2. Configure env:
   ```bash
   cp .env.example .env
   ```
3. Generate Prisma client and run migrations:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```
4. Start app:
   ```bash
   npm run dev
   ```

## Environment variables
Create `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mzansi"
JWT_SECRET="replace-with-strong-secret"
```

## Testing
```bash
npm test
```

## API overview
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/tutor`
- `POST /api/progress`
- `POST /api/privacy/export`
- `POST /api/privacy/delete`

## Architecture notes
- Domain utilities are under `src/lib/*`.
- API route handlers act as application services.
- Prisma schema is structured to support future S3 paper uploads, push notifications, and mobile offline sync.
- `reduceMotion` and low-bandwidth toggles are modeled in learner profile for accessibility and South African connectivity contexts.
