# Retail Assist 🛍️

Retail Assist is an AI-powered retail assistance platform designed to enhance customer interactions and streamline retail workflows. The project consists of:

- **Frontend**: React application
- **Services**: Python modules for AI/business logic
- **Docker**: Containerization for deployment

---

## Features

- AI-powered customer assistance
- Product recommendations
- Fast API backend services
- Interactive frontend UI
- Scalable architecture

---

## Project Structure

```
Retail-Assist/
│
├── services/
│   ├── history.py
│   ├── ingest.py
│   ├── llm.py
│   └── ...
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── ...
│
├── .env-example
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd Retail-Assist
```

---

## Services Setup (Python)

Create a virtual environment (recommended):

### Linux/Mac

```bash
python -m venv venv
source venv/bin/activate
```

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

Install required dependencies:

```bash
pip install -r requirements.txt
```

---

## Frontend Setup

Move to frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm start
```

Frontend will run at:

```bash
http://localhost:3000
```

---

## Docker Setup

### Build and Run with Docker Compose

```bash
docker-compose up --build
```

This will:
1. Build the frontend container using `frontend/Dockerfile`
2. Build the main application using the root `Dockerfile`
3. Start all services

### Manual Docker Build

**Frontend**:
```bash
docker build -t retail-assist-frontend -f frontend/Dockerfile .
docker run -p 3000:3000 retail-assist-frontend
```

**Main Application**:
```bash
docker build -t retail-assist-app .
docker run -p 8000:8000 retail-assist-app
```

---

## Environment Variables

Create a `.env` file based on `.env-example`:

```bash
cp .env-example .env
# Then edit .env with your actual values
```

---

## Tech Stack

**Frontend**
- React
- JavaScript
- CSS/Tailwind

**Backend**
- Python
- FastAPI (implicitly used via services)

**Other**
- REST APIs
- AI integrations
- ChromaDB for vector storage

---

## Future Improvements

- User authentication
- Advanced recommendation engine
- Analytics dashboard
- Deployment support

---

## Contributors

Developed as part of the Retail Assist project.

### Author

- **Name:** Pratheek
- **LinkedIn:** [pratheek2474](https://www.linkedin.com/in/pratheek2474)
