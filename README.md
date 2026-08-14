```markdown
# Full-Stack Application

A modern, full-stack web application featuring a React-based frontend and an Express.js backend, powered by a MySQL database.

## 🚀 Quick Start Guide

Follow these steps to get the application up and running locally.

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+ recommended)
* [MySQL Server](https://dev.mysql.com/) installed and running.

---

### 1. Database Setup
1. Open your MySQL client (Terminal, Workbench, or DBeaver).
2. Create your database:
   ```sql
   CREATE DATABASE app_db;
   USE app_db;

```

3. Run the schema file:
```bash
source server/scheme.sql

```



---

### 2. Backend Setup

1. Navigate to the `server` directory:
```bash
cd server

```


2. Install dependencies:
```bash
npm install

```


3. Create a `.env` file in the `server` folder with the following content:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=app_db
JWT_SECRET=your_jwt_secret

```


4. Start the server:
```bash
node server.js

```



---

### 3. Frontend Setup

1. Open a new terminal and navigate to the `client` directory:
```bash
cd client

```


2. Install dependencies:
```bash
npm install

```


3. Start the development environment:
```bash
npm run dev

```



---

## 🛠 Project Technologies

### Backend (`/server`)

* **Framework:** Express.js 5.x
* **Database:** MySQL2
* **Authentication:** JSON Web Tokens (JWT) & BcryptJS
* **Environment:** Dotenv for config management
* **Middleware:** CORS

### Frontend (`/client`)

* **Library:** React 19.x
* **Build Tool:** Vite 8.x
* **Routing:** React Router DOM 7.x
* **HTTP Client:** Axios 1.x
* **Linting:** OXLint

---

## 📜 Available Scripts

| Location | Command | Description |
| --- | --- | --- |
| `/client` | `npm run dev` | Start development server |
| `/client` | `npm run build` | Build for production |
| `/client` | `npm run lint` | Run OXLint code check |
| `/server` | `node server.js` | Start the backend API |

```

```
