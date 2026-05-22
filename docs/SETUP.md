# Setup Instructions

## 1. Environment
1. Copy `.env.example` to `.env`.
2. Fill in the placeholder values for Azure AD, SendGrid, and OneDrive.

## 2. Start the Docker environment
1. Run `docker-compose up --build` from the project root.
2. Confirm that:
   - PostgreSQL is listening on port `5432`
   - Directus is available at `http://localhost:8055`
   - Backend is available at `http://localhost:4000`
   - Frontend is available at `http://localhost:3000`

## 3. Initialize the database
1. Once PostgreSQL is available, run:
   ```bash
   npm run setup:db
   ```
2. This applies the migration and seed data.

## 4. Import Directus configuration
1. Once Directus is running, run:
   ```bash
   npm run setup:directus
   ```
2. This will attempt to create the collections and fields required for the portal.

## 5. Validate the portal
1. Open the frontend and log in via the internal portal login.
2. Use the seeded test accounts in the database to verify role-based behavior.

## 6. Notes
- The backend implements a hexagonal architecture with a `DirectusAdapter`, `SendGridAdapter`, `AzureAdAdapter`, and `OneDriveAdapter`.
- The frontend is built with React and routes users to role-specific dashboards.
- The portal is intentionally scoped for HR Admin, Department Admin, and Employee workflows.
