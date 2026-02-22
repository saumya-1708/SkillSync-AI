# SkillSync AI

An AI-powered Skill and Job Recommender System built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and Tailwind CSS.

This project is organized as a full-stack monorepo with a `server` (backend API) and `client` (React frontend).

## Apps

- `server`: Node/Express REST API with MongoDB, JWT authentication, resume upload and parsing, job matching, skill gap analysis, and learning path recommendation services.
- `client`: React + Tailwind CSS single-page app providing a modern UI for uploading resumes, viewing job matches, skill gaps, and recommended learning paths.

## Getting started

1. Install dependencies:
   - In the project root: `npm install`
   - In `server`: `npm install`
   - In `client`: `npm install`

2. Copy `.env.example` to `.env` in the root and fill in real values as needed. Do the same for `server/.env.example`.

3. Run the development servers:
   - From the project root: `npm run dev`

The root `dev` script starts both the backend and frontend concurrently.
