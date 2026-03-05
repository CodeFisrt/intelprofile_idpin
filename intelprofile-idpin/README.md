# IntelProfile (IDPIN) – MVP Backend

Node.js (Express) + MySQL + JWT + RBAC backend for the IntelProfile platform.  
Compatible with MySQL 8+ and phpMyAdmin.

## Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express
- **Database:** MySQL 8+ (mysql2, Sequelize)
- **Auth:** JWT, bcrypt
- **Validation:** Joi
- **IDs:** UUID (CHAR(36))

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment

Copy `.env.example` to `.env` and set:

- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` (MySQL)
- `JWT_SECRET` (strong secret in production)

### 3. Database

Create the database and run migrations:

```bash
npm run migrate
```

Seed user types and roles:

```bash
node src/database/seed.js
```

### 4. Run

```bash
npm start
# or
npm run dev
```

API base: `http://localhost:3000/api`

## Frontend (Angular 19)

The Angular app lives in `frontend/`. To run it:

```bash
cd frontend && npm install && npm start
```

Open **http://localhost:4200**. Ensure the backend is running on port 3000; `/api` is proxied to it.

See `frontend/README.md` for details.

## Project Structure

```
src/
  config/           # App config (env, db, jwt)
  database/
    migrations/      # Raw SQL migrations (001–004)
    models/         # Sequelize models
    connection.js
    runMigrations.js
    seed.js
  middleware/        # auth, rbac, validate, upload, errorHandler
  modules/
    auth/           # Register, login, me
    users/          # List, approval (Super Admin)
    candidates/     # Profile, education, experience, verifications, access requests
    companies/      # CRUD, access requests
    interviews/     # Questions, responses (video upload)
  routes/           # Mounted under /api
  utils/            # uuid, asyncHandler, response
```

## API Summary

- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- **Users:** `GET /api/users`, `PATCH /api/users/:id/approval` (IDPIN Super Admin)
- **Candidates:** Register, profile, education/experience/verifications, access requests, search by number
- **Companies:** Create, list, access request, list access requests
- **Interviews:** Add questions, upload video per question, list responses

See **docs/API_ENDPOINTS.md** for the full list.  
ER diagram: **docs/ER_DIAGRAM.txt**.

## Security

- Passwords hashed with bcrypt
- JWT in `Authorization: Bearer <token>`
- RBAC via `requireRoles()` and `requireApproved()` middleware
- Input validation with Joi

## Scalability (1 lakh+ users)

- Indexes on `email`, `candidate_number`, `company_id`, FKs
- Pagination on list endpoints (limit cap 100)
- Connection pooling in Sequelize config
- Stateless JWT; file paths in DB for QR/videos (no BLOB)
