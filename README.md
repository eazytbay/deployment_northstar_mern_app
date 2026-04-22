# Northstar MERN App

A professional MERN stack web application built to capture client inquiries through a polished business-facing website and store submissions in MongoDB Atlas.

## Live Demo

Deployed on Google Cloud Run:

https://northstar-app-241364784009.us-central1.run.app

## Overview

Northstar MERN App is a full-stack web application built with React, Node.js, Express, and MongoDB. It presents a modern, responsive company website and includes an inquiry form that sends client submissions to a backend API and stores them in MongoDB Atlas.

This project was originally prepared as a cloud hosting checkpoint project and was successfully deployed using **Google Cloud Run** with **MongoDB Atlas** as the database service.

## Features

- Modern responsive frontend built with React and Vite
- Professional business-focused landing page and web copy
- Inquiry/contact form with backend submission handling
- REST API built with Express
- MongoDB Atlas integration using Mongoose
- Environment-variable-based configuration
- Production build served by the backend from a single deployment target
- Live cloud deployment on Google Cloud Run

## Tech Stack

### Frontend
- React
- Vite
- CSS

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB Atlas

### Deployment
- Google Cloud Run

## Project Structure

\`\`\`
northstar-mern-app/
│
├── client/                  # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/                  # Express backend
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── public/              # Production React build output
│   ├── server.js
│   └── package.json
│
├── package.json             # Root scripts
├── README.md
└── .gitignore
\`\`\`

## How It Works

During development:
- The React frontend runs separately on Vite
- The Express backend runs on Node.js
- The frontend communicates with the backend API
- The backend connects to MongoDB Atlas

For production:
- The React frontend is built into static files
- The build output is placed inside \`server/public\`
- Express serves both the frontend and backend API from one service
- The app is deployed to Google Cloud Run

## API Endpoint

### Health Check
\`GET /api/health\`

Used to confirm that the backend service is running correctly.

### Inquiry Submission
\`POST /api/inquiries\`

Accepts inquiry form submissions from the frontend and stores them in MongoDB Atlas.

## Local Development Setup

### 1. Clone the repository

\`\`\`bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm run install-all
\`\`\`

### 3. Create environment files

#### client/.env
\`\`\`env
VITE_API_BASE_URL=http://localhost:5000
\`\`\`

#### server/.env
\`\`\`env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
NODE_ENV=development
\`\`\`

### 4. Run the app locally

\`\`\`bash
npm run dev
\`\`\`

### 5. Open in browser

Frontend:
\`\`\`
http://localhost:5173
\`\`\`

Backend health check:
\`\`\`
http://localhost:5000/api/health
\`\`\`

## Production Build

To build the frontend for production:

\`\`\`bash
npm run build
\`\`\`

This outputs the frontend build into:

\`\`\`
server/public
\`\`\`

The backend then serves the built frontend in production.

## Deployment

This application was deployed to **Google Cloud Run** by deploying the backend source code after building the frontend into \`server/public\`.

### Deployment Summary
- MongoDB hosted on MongoDB Atlas
- Backend hosted on Google Cloud Run
- Frontend production build served by Express
- Environment variables configured during deployment

## Root Scripts

### Install all dependencies
\`\`\`bash
npm run install-all
\`\`\`

### Run frontend and backend in development
\`\`\`bash
npm run dev
\`\`\`

### Build frontend for production
\`\`\`bash
npm run build
\`\`\`

### Start backend
\`\`\`bash
npm run start
\`\`\`

## Environment Variables

### Development
Frontend:
- \`VITE_API_BASE_URL\`

Backend:
- \`PORT\`
- \`MONGO_URI\`
- \`CLIENT_URL\`
- \`NODE_ENV\`

### Production
- \`NODE_ENV=production\`
- \`MONGO_URI\`

## Notes

- MongoDB Atlas is used because the app requires a cloud-hosted MongoDB database
- Sensitive configuration is handled through environment variables
- The live app is publicly accessible through Google Cloud Run

## Author

Developed by Folarin Ezekiel

## License

This project is for educational and portfolio purposes.



