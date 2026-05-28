# Retail Assist 🛍️

Retail Assist is an AI-powered retail assistance platform designed to enhance customer interactions and streamline retail workflows. The project consists of:

- **Frontend**: React application
- **Backend**: FastAPI server
- **AI/Business Logic**: Integrated APIs and processing services

---

## Features

- AI-powered customer assistance
- Product recommendations
- Fast API backend services
- Interactive frontend UI
- Scalable architecture

---

## Project Structure

```bash
Retail-Assist/
│
├── backend/                 # FastAPI backend application
│   ├── requirements.txt
│   ├── main.py
│   ├── Dockerfile           # Dockerfile for the backend service
│   └── ...
│
├── frontend/                # React frontend application
│   ├── package.json
│   ├── Dockerfile           # Dockerfile for the frontend service
│   └── ...
│
├── docker-compose.yml       # Defines and runs multi-container Docker application
├── .env.example             # Example environment variables
└── README.md                # Project overview and documentation
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd Retail-Assist
```

### 2. Environment Variables

Create a `.env` file in the root directory based on `.env.example` and fill in necessary environment variables (e.g., API keys, database connection strings).

```bash
cp .env.example .env
# Edit .env file
```

### 3. Build and Run with Docker Compose

Ensure you have Docker and Docker Compose installed.

```bash
docker compose up --build
```

This command will:
- Build the Docker images for both frontend and backend services.
- Start the services defined in `docker-compose.yml`.

The application will be accessible at:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`
- **Backend API Docs**: `http://localhost:8000/docs`

---

## Tech Stack

**Frontend**
- React
- JavaScript
- CSS/Tailwind

**Backend**
- FastAPI
- Python
- ChromaDB (Vector Database)

**Other**
- Docker
- Docker Compose
- REST APIs
- AI integrations

---

## Future Improvements

- User authentication
- Advanced recommendation engine
- Analytics dashboard
- Deployment support

---

## Contributors

Developed as part of the Retail Assist project.
