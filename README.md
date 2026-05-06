# Auth Task Manager — Backend

REST API built with Node.js, Express, and MongoDB for user authentication and task management.

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (JSON Web Tokens)
- Bcrypt (password hashing)

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev
```

Server runs on **http://localhost:8028**

## Environment Variables

Create a `.env.development` file:

```env
APP_NAME = "Auth Task Manager"
PORT = 8028
NODE_ENV = development
BASE_URL = http://localhost:8028/api/v1/
PORT_BASE_URL = http://localhost:8028/
BASE_URL_WITHOUT_API = http://localhost:8028/
DB_URL = "mongodb://localhost:27017/auth_task_db"
API_KEY = "AUTHTASK"
JWT_SECRET = "auth_task_secret_key_2026"
```

## API Endpoints

All requests require header: `api-key: AUTHTASK`

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/auth/register` | Register new user | No |
| POST | `/api/v1/auth/login` | Login user | No |
| POST | `/api/v1/auth/logout` | Logout user | Yes |
| GET | `/api/v1/auth/get-user-details` | Get user profile | Yes |

### Tasks

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/task/create` | Create a task | Yes |
| GET | `/api/v1/task/list` | Get all tasks (paginated) | Yes |
| PUT | `/api/v1/task/update/:id` | Update a task | Yes |
| PATCH | `/api/v1/task/toggle/:id` | Toggle task completion | Yes |
| DELETE | `/api/v1/task/delete/:id` | Delete a task | Yes |

**Query params for task list:** `page`, `limit`, `completed` (true/false), `search`

## Project Structure

```
├── app.js                        # Entry point
├── app-config/
│   ├── constants.js              # Environment config
│   ├── database.js               # MongoDB connection
│   └── status_code.js            # HTTP status codes
├── middleware/
│   └── headerValidator.js        # API key, JWT, validation middleware
├── models/
│   ├── tbl_users.js              # User model
│   └── tbl_tasks.js              # Task model
├── modules/v1/
│   ├── auth/
│   │   ├── controller/authController.js
│   │   ├── module/authModule.js
│   │   ├── route/authRoute.js
│   │   └── validation_rules.js
│   └── task/
│       ├── controller/taskController.js
│       ├── module/taskModule.js
│       ├── route/taskRoute.js
│       └── validation_rules.js
└── languages/
    └── en.js                     # i18n strings
```
