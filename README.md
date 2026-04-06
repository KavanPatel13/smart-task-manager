# Smart Task & Notes Management System

A beginner-friendly MERN project with secure authentication, task CRUD, notes CRUD, MongoDB storage, and a simple responsive dashboard.

## Project Structure

```text
notes-mgmt/
  backend/
  frontend/
  README.md
```

## Features

- User registration and login with hashed passwords and JWT authentication
- Protected backend routes using middleware
- Task CRUD with status filter, search, and due date
- Notes CRUD with search
- React Context API for authentication state
- Private routes, logout, loading states, and error handling
- Simple responsive UI with optional dark mode

## Backend Setup

1. Open a terminal in `backend`
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `backend/.env.example`
4. Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000`.

## Frontend Setup

1. Open a terminal in `frontend`
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `frontend/.env.example`
4. Start the frontend:

```bash
npm run dev
```

The frontend runs on `http://localhost:3000`.

## Environment Variables

### Backend

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:3000
```

### Frontend

```env
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

### Notes

- `GET /api/notes`
- `POST /api/notes`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`

All task and note routes require a Bearer token:

```text
Authorization: Bearer your_jwt_token
```

## Postman Testing

1. Register a user using `POST /api/auth/register`
2. Login using `POST /api/auth/login`
3. Copy the returned JWT token
4. Add the token in Postman Authorization header as `Bearer <token>`
5. Test task and note CRUD routes

## MongoDB Atlas Setup

1. Create a MongoDB Atlas cluster
2. Create a database user and password
3. Add your IP address to Network Access
4. Copy the connection string and place it in `backend/.env`
5. Restart the backend server

## Deployment Steps

### Backend on Render or Railway

1. Push the project to GitHub
2. Create a new Web Service in Render or a new service in Railway
3. Set the root directory to `backend`
4. Add environment variables: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`
5. Build command:

```bash
npm install
```

6. Start command:

```bash
npm start
```

7. Copy the deployed backend URL

### Frontend on Vercel or Netlify

1. Create a new project from the same GitHub repository
2. Set the root directory to `frontend`
3. Add environment variable: `VITE_API_URL=https://your-backend-url/api`
4. Build command:

```bash
npm run build
```

5. Publish directory: `dist`
6. Deploy and open the site

## Important Notes

- Update `CLIENT_URL` in the backend to your deployed frontend URL
- Update `VITE_API_URL` in the frontend to your deployed backend API URL
- Make sure MongoDB Atlas allows connections from your deployment platform
