# MERN Stack Configuration Management Application

A full-stack application built with MongoDB, Express, React, and Node.js (TypeScript) for managing configurations with the ability to fetch 2D array data and update remarks.

## Features

- **Fetch Configuration**: Retrieve and display 2D array data for a given configuration ID
- **Update Remark**: Update remarks for configurations via a user-friendly interface

## Tech Stack

### Backend
- Node.js with Express
- TypeScript
- MongoDB with Mongoose
- CORS enabled for frontend communication

### Frontend
- React with TypeScript
- Vite (build tool)
- React Router for navigation
- Tailwind CSS for styling
- Axios for API calls

## Project Structure

```
CrudApp/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts      # MongoDB connection
│   │   ├── models/
│   │   │   └── Configuration.ts # Configuration model
│   │   ├── routes/
│   │   │   └── configurations.ts # API routes
│   │   └── index.ts             # Server entry point
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── FetchConfig.tsx   # Fetch configuration page
    │   │   └── UpdateRemark.tsx  # Update remark page
    │   ├── services/
    │   │   └── api.ts            # API service functions
    │   ├── App.tsx               # Main app with routing
    │   └── main.tsx              # Entry point
    ├── package.json
    └── vite.config.ts
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (connection string provided)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
PORT=8080
MONGODB_URI=your_mongodb_connection_string_here
```

4. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults are set):
```bash
VITE_API_BASE_URL=http://localhost:8080
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## API Endpoints

### GET /api/configurations/:id
Fetches the 2D array data for a given configuration ID.

**Example Request:**
```
GET http://localhost:8080/api/configurations/qwertyuiop
```

**Example Response:**
```json
[
  ["sym1", "sym2", "sym3"],
  ["sym4", "sym6", "sym8"],
  ["sym5", "sym1", "sym0"]
]
```

### PUT /api/configurations/:id
Updates the remark field for a given configuration ID.

**Example Request:**
```
PUT http://localhost:8080/api/configurations/qwertyuiop
Content-Type: application/json

{
  "remark": "I am done with task"
}
```

**Example Response:**
```json
{
  "message": "success"
}
```

## Usage

1. Start both backend and frontend servers
2. Open the frontend URL in your browser
3. Use the navigation to switch between:
   - **Fetch Configuration**: Enter a configuration ID and view the 2D array data
   - **Update Remark**: Enter a configuration ID and remark text to update

## Database Schema

The Configuration model has the following structure:
- `configurationId` (String, required, unique): The unique identifier for the configuration
- `data` (2D Array of Strings, required): The configuration data as a 2D array
- `remark` (String, optional): Additional remarks for the configuration

## Development

### Backend
- Development: `npm run dev` (uses nodemon with ts-node)
- Build: `npm run build` (compiles TypeScript to JavaScript)
- Production: `npm start` (runs compiled JavaScript)

### Frontend
- Development: `npm run dev` (Vite dev server with HMR)
- Build: `npm run build` (production build)
- Preview: `npm run preview` (preview production build)

## Notes

- The MongoDB connection string should be provided via environment variables (MONGODB_URI) in the `.env` file
- CORS is enabled to allow frontend-backend communication
- Error handling is implemented for both API endpoints
- The UI is responsive and uses modern Tailwind CSS styling

