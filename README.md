# Apartment Management System

An apartment building management web application for managing residents, apartments, billing, maintenance requests, announcements, and user accounts.

The project is organized as a full-stack application:

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, and React Router
- **Backend:** Java 21, Spring Boot, Spring Data JPA, Spring Security, JWT, and Maven
- **Database:** MySQL 8
- **Cache/session support:** Redis
- **Deployment:** Docker Compose with Nginx serving the frontend

## Main Features

### Authentication and accounts

- Login and logout with JWT access tokens and refresh-token cookies
- Role-based application areas for managers, accountants, residents, and technicians
- Change password and forgot-password OTP flow
- Manager account management

### Apartment and resident management

- View apartments grouped by floor
- View and edit apartment information and status
- Add or remove residents from apartments
- Create, edit, search, sort, and delete resident records
- Upload and view resident documents

### Billing and payments

- Create and manage billing periods
- Configure fee types and meter readings
- Import meter data from Excel files
- Generate invoices for a billing period
- View paginated invoices and invoice details
- Record cash and banking transactions
- View transaction statistics and invoice status charts

### Maintenance

- Residents can submit maintenance requests
- Managers can review requests and assign technicians
- Technicians can view assigned requests and update their status
- Request details, activity history, and maintenance statistics

### Announcements

- Managers can create and manage building announcements
- Residents can view notifications and announcement details

## Project Structure

```text
.
├── backend/          # Spring Boot REST API
├── frontend/         # React/Vite single-page application
├── docker-compose.yml
└── .env.example
```

The frontend calls the backend through the `/api` path. In development, Vite proxies `/api` to `http://localhost:5002`. In Docker Compose, Nginx proxies `/api` to the `backend` container.

## Requirements

For local development, install:

- Java 21
- Maven 3.9 or newer
- Node.js 22 or newer and npm
- MySQL 8
- Redis

Docker users only need Docker Desktop (or Docker Engine with the Compose plugin).

## Run in Development Mode

### 1. Configure the backend

Edit [`backend/src/main/resources/application.properties`](backend/src/main/resources/application.properties) and provide values for:

```properties
jwt-secret=replace-with-a-long-random-secret
spring.datasource.username=your-mysql-user
spring.datasource.password=your-mysql-password
spring.mail.username=your-gmail-address
spring.mail.password=your-gmail-app-password
```

Create a MySQL database named `apartment_building_web` before starting the backend. Start Redis on `localhost:6379`.

The development defaults are:

- Backend: `http://localhost:5002`
- Frontend: `http://localhost:3002`
- MySQL: `localhost:3306`
- Redis: `localhost:6379`

### 2. Start the backend

From the repository root:

```bash
cd backend
mvn spring-boot:run
```

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3002` in a browser.

For a production frontend build, run:

```bash
npm run build
npm run preview
```

## Run with Docker Compose

### 1. Create the environment file

Copy `.env.example` to `.env` in the repository root and fill in all values:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

At minimum, configure:

```dotenv
JWT_SECRET=replace-with-a-long-random-secret
DB_USERNAME=root
DB_PASSWORD=your-mysql-root-password
MYSQL_ROOT_PASSWORD=your-mysql-root-password
MAIL_USERNAME=your-gmail-address
MAIL_PASSWORD=your-gmail-app-password
```

The Compose configuration creates the `apartment_management_system` database automatically. `DB_PASSWORD` must match the configured MySQL user's password; with the default Compose setup, use the root credentials shown above.

### 2. Build and start all services

```bash
docker compose up --build
```

The application will be available at:

- **Web application:** `http://localhost`
- **Backend API:** `http://localhost:5000`
- **MySQL:** `localhost:3306`
- **Redis:** `localhost:6379`

The Compose setup includes four services:

- `frontend`: builds the React application and serves it with Nginx on port 80
- `backend`: builds and runs the Spring Boot API on port 5000
- `mysql`: runs MySQL 8 with persistent database storage
- `redis`: runs Redis with the default Redis image

Stop the services with:

```bash
docker compose down
```

To stop the services and remove persistent database and upload volumes:

```bash
docker compose down -v
```

## Configuration Notes

- `spring.jpa.hibernate.ddl-auto=update` allows Hibernate to update the schema from the entity model. Use a migration strategy before production deployment.
- Gmail SMTP requires an app password when two-step verification is enabled.
- Uploaded files are stored in the `uploads` directory. Docker Compose persists them in the `uploads_data` volume.
- MySQL data is persisted in the `mysql_data` volume.
- Never commit `.env` or real credentials to source control.