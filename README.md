# AddAiDemo

Fullstack application with React frontend, Spring Boot backend, and PostgreSQL database.

## Project Structure

```
AddAiDemo/
├── backend/          # Java Spring Boot API
├── frontend/         # React SPA
├── docker-compose.yml
└── README.md
```

## Quick Start

### With Docker Compose

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api/items
- PostgreSQL: localhost:5432

### Local Development

**Backend** (requires Java 17+ and Maven):
```bash
cd backend
mvn spring-boot:run
```

**Frontend** (requires Node.js 18+):
```bash
cd frontend
npm install
npm start
```

## API Endpoints

| Method | Endpoint         | Description     |
|--------|-----------------|-----------------|
| GET    | /api/items       | List all items  |
| GET    | /api/items/{id}  | Get item by ID  |
| POST   | /api/items       | Create item     |
| PUT    | /api/items/{id}  | Update item     |
| DELETE | /api/items/{id}  | Delete item     |
