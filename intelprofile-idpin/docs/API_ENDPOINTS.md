# IntelProfile (IDPIN) – API Endpoints

Base URL: `/api`

## Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register (Company, BVA, RA, Candidate) | No |
| POST | `/auth/login` | Login (email, password); returns JWT | No |
| GET | `/auth/me` | Current user profile | JWT |

## Users (IDPIN Super Admin)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/users` | List users (pagination, filter by approval_status, user_type) | JWT, IDPIN_SUPER_ADMIN |
| PATCH | `/users/:id/approval` | Set user approval_status (PENDING, APPROVED, REJECTED, HOLD) | JWT, IDPIN_SUPER_ADMIN |

## Candidates

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/candidates` | Register candidate (generates candidate_number, QR; body: user_id, first_name, last_name, …) | JWT |
| GET | `/candidates/me` | Get own candidate profile (full) | JWT, CANDIDATE |
| PATCH | `/candidates/me` | Update own profile | JWT, CANDIDATE |
| POST | `/candidates/me/education` | Add education row | JWT, CANDIDATE |
| POST | `/candidates/me/experience` | Add experience row | JWT, CANDIDATE |
| POST | `/candidates/me/verifications` | Add verification row | JWT |
| GET | `/candidates/me/access-requests` | List access requests for my profile | JWT, CANDIDATE |
| PATCH | `/candidates/me/access-requests/:id` | Approve/reject access request (body: `{ "status": "APPROVED" \| "REJECTED" }`) | JWT, CANDIDATE |
| GET | `/candidates/:id` | Get candidate by ID (company with access) | JWT, approved |
| GET | `/candidates/by-number/:candidateNumber` | Search by candidate number (e.g. IDP-000001-2026) | JWT, approved |

## Companies

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/companies` | Create company | JWT, IDPIN_SUPER_ADMIN |
| GET | `/companies` | List companies | JWT |
| GET | `/companies/:id` | Get company by ID | JWT |
| POST | `/companies/access-request` | Request profile access (body: candidate_id or candidate_number) | JWT, company role, approved |
| GET | `/companies/access-requests` | List my company’s access requests | JWT, company role, approved |

## Interviews

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/interviews/questions` | Add interview question (body: question_text, company_id?, access_request_id?, sort_order?) | JWT, company role, approved |
| GET | `/interviews/questions` | List questions (query: company_id?, access_request_id?) | JWT |
| POST | `/interviews/responses/:questionId/video` | Upload video for question (multipart: field `video`) | JWT, CANDIDATE |
| GET | `/interviews/responses` | List my interview responses | JWT |

## Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check (no auth) |

---

**Auth header:** `Authorization: Bearer <JWT>`

**Roles (for RBAC):** IDPIN_SUPER_ADMIN, COMPANY_SUPER_ADMIN, COMPANY_STAFF, CREATOR, APPROVER, VIEWER, BVA_SUPER_ADMIN, BVA_STAFF, RA_SUPER_ADMIN, RA_STAFF, CANDIDATE.
