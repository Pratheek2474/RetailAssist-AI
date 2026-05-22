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
├── backend/
│   ├── requirements.txt
│   ├── main.py
│   └── ...
│
├── frontend/
│   ├── package.json
│   └── ...
│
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

## Backend Setup (FastAPI)

Move to backend directory:

```bash
cd backend
```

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

Start FastAPI server:

```bash
uvicorn main:app --reload
```

Backend will run at:

```bash
http://localhost:8000
```

API documentation:

```bash
http://localhost:8000/docs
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

## Running the Full Application

Start the backend:

```bash
cd backend
uvicorn main:app --reload
```

Open a new terminal and start frontend:

```bash
cd frontend
npm start
```

---

## Tech Stack

**Frontend**
- React
- JavaScript
- CSS/Tailwind

**Backend**
- FastAPI
- Python

**Other**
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
