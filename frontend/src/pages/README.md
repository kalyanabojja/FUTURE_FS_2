# CRM Application

A full-stack Customer Relationship Management (CRM) web application built for managing leads and sales pipeline.

## Features

- Secure admin login and registration with JWT authentication
- Add, edit, and delete leads
- Track lead status (New, Contacted, Converted)
- Add notes and follow-ups for each lead
- Search and filter leads
- Dashboard with lead statistics

## Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Tools
- Postman (API testing)
- XAMPP (local MySQL server)
- VS Code
- GitHub

## Project Structure
crm-app/

├── frontend/          # React frontend

│   └── src/

│       ├── pages/

│       │   ├── Login.jsx

│       │   ├── Register.jsx

│       │   └── Dashboard.jsx

│       └── App.jsx

└── backend/           # Node.js backend

├── src/

│   ├── config/

│   │   └── db.js

│   ├── controllers/

│   │   ├── authController.js

│   │   └── leadsController.js

│   ├── middlewares/

│   │   └── auth.js

│   └── routes/

│       ├── auth.js

│       └── leads.js

└── server.js

## Setup Instructions

### Prerequisites
- Node.js installed
- XAMPP installed (for MySQL)

### Database Setup
1. Start XAMPP and run MySQL
2. Open phpMyAdmin at `http://localhost/phpmyadmin`
3. Create a database called `crm`
4. Run the following SQL:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  source VARCHAR(50),
  status ENUM('New', 'Contacted', 'Converted') DEFAULT 'New',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Backend Setup
1. Navigate to backend folder:
```bash
cd backend
```
2. Install dependencies:
```bash
npm install
```
3. Create `.env` file:
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=crm
PORT=5000
JWT_SECRET=mysecretkey123

4. Start the server:
```bash
node server.js
```

### Frontend Setup
1. Navigate to frontend folder:
```bash
cd frontend
```
2. Install dependencies:
```bash
npm install
```
3. Start the app:
```bash
npm run dev
```

4. Open browser at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/leads | Get all leads | Yes |
| POST | /api/leads | Create new lead | Yes |
| PUT | /api/leads/:id | Update lead | Yes |
| DELETE | /api/leads/:id | Delete lead | Yes |

## Usage

1. Register an admin account
2. Login with your credentials
3. Add leads with name, email, phone, source and status
4. Update lead status as you progress (New → Contacted → Converted)
5. Add notes for follow ups
6. Search leads by name, email or status