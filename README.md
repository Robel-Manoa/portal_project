# Internal Company Portal - Implementation Prompt (Version 2.1)

## Mission
You are tasked with building the **complete functional Proof of Concept** of the Internal Company Portal **exactly** as defined in the document **"Technical analysis - Internal Company Portal - Version 2.1.pdf"**.

**Strict compliance is mandatory.** Do not introduce new features, change the architecture, or deviate from the defined roles, workflows, or technical decisions. The goal is to deliver a working PoC that faithfully reflects the architecture and design choices in the document.

---

## Non-Negotiable Architectural Rules

- **Global Architecture**: Hexagonal Architecture (Ports & Adapters) layered on top of Directus as Headless CMS.
- **Core Backend**: Directus (self-hosted) + PostgreSQL.
- **Frontend**: React Admin with a custom data provider.
- **Decoupling Strategy**: Follow precisely the "Architecturally Stable" vs "Deliberately Platform-Dependent" table in the document.
- **Authentication**: Azure AD primary + optional OTP via SendGrid.
- **Email**: SendGrid adapter.
- **Archiving**: OneDrive adapter.
- **Containerization**: Docker + docker-compose.

All business logic must remain protected inside the hexagonal core. Directus is used for data persistence, API exposure, and RBAC enforcement, but must be accessed through adapters.

---

## Project Structure (Mandatory)

Use this exact folder structure:
portal_project/
├── docker-compose.yml
├── .env.example
├── README.md
├── backend/                  # Hexagonal core + adapters
│   ├── src/
│   │   ├── domain/           # Entities, Value Objects, RBAC Engine
│   │   ├── application/      # Use Cases & Services
│   │   ├── ports/            # Inbound & Outbound ports (interfaces)
│   │   ├── adapters/         # DirectusAdapter, EmailAdapter, AuthAdapter, ArchiveAdapter
│   │   └── infrastructure/   # Config, database connection, etc.
│   └── ...
├── frontend/                 # React Admin
│   ├── src/
│   │   ├── components/
│   │   ├── pages/            # Role-based dashboards
│   │   ├── providers/        # Custom Directus data provider
│   │   └── auth/
│   └── ...
├── directus/                 # Directus configuration (collections, permissions, flows)
│   ├── config/
│   └── seeds/
├── database/                 # Migrations & seed scripts
└── docs/


---

## What Must Be Delivered

1. **Database**  
   - Exact schema from the ERD in the document.  
   - All foreign keys and constraints.  
   - Initial seed data (roles + test users for 3 roles).

2. **Directus Setup**  
   - All collections created with correct fields and relationships.  
   - Complete RBAC configuration (field-level + row-level) for HR Admin, Department Admin, and Employee.  
   - Any necessary Flows for basic automation.

3. **Hexagonal Backend**  
   - Full implementation of Domain, Application, Ports, and Adapters layers.  
   - Strong isolation of Directus behind the `DirectusAdapter`.

4. **Frontend (React Admin)**  
   - Role-based redirection after login.  
   - Three distinct dashboards/views corresponding to the three roles.  
   - Full CRUD for Announcements (HR only), Department-scoped content, Feedback, etc.

5. **Key Workflows** (Must work end-to-end)
   - Authentication + role resolution + dashboard loading.
   - Announcement full cycle (HR Admin only).
   - Department isolation.
   - Feedback submission and moderation.
   - Basic audit logging.

6. **Docker Environment**  
   - Complete `docker-compose.yml` (PostgreSQL + Directus + Frontend).  
   - All services must start correctly.

---

## Implementation Rules

- Follow the document **Version 2.1** page by page.
- For external credentials (Azure AD, SendGrid, OneDrive), use environment variables with clear placeholders. I will provide real values later.
- Write clean, typed, well-commented code.
- Include detailed setup instructions in the README (step-by-step).
- Provide scripts to initialize the database and import Directus configuration.
- Test all 3 roles thoroughly.
- Do not stop at partial implementation. Continue until the full PoC is functional and the main workflows work smoothly.

**You may only ask me questions** about truly ambiguous parts or when real API keys are needed. For everything else, make the best architecture-compliant decision and proceed.

---

**Start now.**

Begin with:
1. Project initialization + docker-compose
2. Database schema + seeds
3. Directus collections & RBAC
4. Hexagonal backend structure
5. React Admin frontend + authentication

---

## Setup Guide

1. Copy `.env.example` to `.env` and fill in Azure AD, SendGrid, and OneDrive placeholders.
2. Run `docker-compose up --build` from the project root.
3. Use `npm run setup:db` once PostgreSQL is available to apply migrations and seed data.
4. Use `npm run setup:directus` once Directus is running to load Directus collection definitions.
5. Open `http://localhost:3000` and log in using seeded accounts.

## Notes

- The backend is organized with `backend/src/domain`, `backend/src/application`, `backend/src/ports`, `backend/src/adapters`, and `backend/src/infrastructure`.
- The frontend is in `frontend/src` with role-based dashboards and combined announcement/feedback workflows.
- Directus metadata is prepared through `scripts/setup-directus.js`.
- Database migrations and seed data live in `database/migrations` and `database/seeds`.

Keep me updated with your progress after each major milestone.

Let's build it.