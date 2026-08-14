```markdown
# Complete Project Setup Instructions

This guide provides the exact terminal commands required to install every dependency for the React (Vite) frontend and Express/MySQL backend.

## Step 1: Set Up the Backend (`server`)

Open your terminal and create the backend environment from scratch.

### 1. Initialize the Server Directory
```bash
mkdir server
cd server
npm init -y

```

### 2. Install Backend Dependencies

Run this exact command to install all required production packages:

```bash
npm install express mysql2 dotenv cors bcryptjs jsonwebtoken

```

### 3. Create the Backend `.env` File

Create a `.env` file to store your database credentials:

```bash
touch .env

```

Open that `.env` file and paste this exactly (update with your actual MySQL password and database name):

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name
JWT_SECRET=super_secret_key

```

### 4. Setup the MySQL Database

Log into your MySQL terminal:

```bash
mysql -u root -p

```

Run the schema file (`server/scheme.sql`):

```sql
SOURCE scheme.sql;
EXIT;

```

---

## Step 2: Set Up the Frontend (`client`)

Open a **new** terminal window, go back to your main project folder, and set up the React client.

### 1. Initialize the Client Directory

```bash
mkdir client
cd client
npm init -y

```

### 2. Install React and Production Dependencies

Run this exact command to install React, React DOM, React Router, and Axios:

```bash
npm install react react-dom react-router-dom axios

```

### 3. Install Development Dependencies (Vite & Linting)

Run this command to install the build tools and TypeScript definitions as dev dependencies:

```bash
npm install -D vite @vitejs/plugin-react oxlint @types/react @types/react-dom

```

### 4. Configure Vite Scripts

Ensure your `package.json` inside the `client` folder has these exact scripts:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "oxlint",
  "preview": "vite preview"
}

```

---

## Step 3: Run the Application!

Now that everything is manually installed and configured, here is how you turn it on.

**Terminal 1: Start the Backend**

```bash
cd server
node server.js

```

*(Your server will start on port 5000)*

**Terminal 2: Start the Frontend**

```bash
cd client
npm run dev

```

*(Vite will start your React app on `http://localhost:5173`)*

```

```
