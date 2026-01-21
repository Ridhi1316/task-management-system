# Task Management System

A full-stack Task Management application where users can register, log in using JWT authentication, and manage their tasks.

---

## Screenshots

### Login Page
![Login](screenshots/login.png)

### Register Page
![Register](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Dashboard - Next Page
![Dashboard](screenshots/dashboard2.png)


##  Tech Stack

### Frontend
- React (Hooks)
- Axios
- CSS

### Backend
- Django
- Django REST Framework
- JWT Authentication (SimpleJWT)

### Database
- SQLite (default)

---

## Features

- User Registration & Login
- JWT-based Authentication
- Protected APIs
- Create, Update, Delete Tasks
- Task Status Management
- Pagination
- Auto Logout on Token Expiry
- Responsive UI

---

## API Endpoints

| Method | Endpoint | Description |
|------|---------|-------------|
| POST | /api/auth/register/ | Register user |
| POST | /api/auth/login/ | Login user |
| GET | /api/tasks/ | List tasks |
| POST | /api/tasks/ | Create task |
| PUT | /api/tasks/:id/ | Update task |
| DELETE | /api/tasks/:id/ | Delete task |

---

## Setup Instructions

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

```
### Backend runs on -

- http://127.0.0.1:8000

### Frontend Setup

 - cd frontend
 - npm install
 - npm start

### Frontend runs on - 

- http://localhost:3000


