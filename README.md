# Magic Match

**Flip, Match & Learn!**

Created by Team Gryffindor

## About the Project

Magic Match is an educational memory card game designed for children aged 3–10 to practise and improve their first-language skills through pictures and words.

This project is part of the HackYourFuture Foundation programme.

## Project Goal

To create a fun, simple and tablet-friendly memory game with age-appropriate learning content and different difficulty levels.

## Project Links

- **Live Application:** https://flip-game---fundation-project.petru19932001.workers.dev/
- **Backend API:** https://flip-game-backend.onrender.com
- **GitHub Repository:** https://github.com/AlinPetru/Flip-Game---Fundation-Project
- **Trello Board:** https://trello.com/b/61hCfLNx/magic-match-team-gryffindor

## Features

### Implemented

- Interactive memory cards with flip animations
- Dynamic 3×4 card grid
- Six unique fruit cards forming twelve cards in matching pairs
- Random card shuffling
- Fruit images displayed dynamically using JavaScript
- Card reveal counter
- Game timer
- Automatic card flip-back after two cards are revealed
- Backend API integration using GET requests
- Card data retrieved from PostgreSQL through the Express API
- Loading message while fetching card data
- Error handling when the API request fails

### Planned

- Age group selection
- Different grid sizes and difficulty levels
- Age-appropriate pictures and words
- Card matching and game completion
- Restart option
- Additional learning content
- Further tablet-friendly layout improvements

## Technologies

### Frontend

- HTML
- CSS
- JavaScript

### Backend

- Node.js
- Express.js
- PostgreSQL
- node-postgres (`pg`)
- dotenv
- CORS

### Development and Collaboration Tools

- VS Code
- Git and GitHub
- Trello
- Postman
- Figma

### Deployment

- Cloudflare Workers (frontend)
- Render (backend and PostgreSQL database)

## Current Progress

The project is currently in Sprint 1.

Completed work includes:

- Initial single-card prototype
- Interactive card flipping and animation
- Dynamic 3×4 card grid
- Six unique fruit cards forming twelve cards in matching pairs
- Random card shuffling
- Fruit images displayed dynamically using JavaScript
- Initial game design in Figma
- Frontend deployed using Cloudflare Workers
- Backend API developed using Express.js
- PostgreSQL database created
- Database schema implemented
- API endpoints tested successfully using Postman
- Local PostgreSQL development environment configured
- Initial fruit card data stored in PostgreSQL
- Frontend integrated with the backend API using a GET request
- Loading and error states implemented for API requests
- Frontend retrieves card records from PostgreSQL through the Express API

## Project Structure

- `public/index.html` - HTML structure
- `public/style.css` - Styling and layout
- `public/script.js` - JavaScript functionality
- `public/images/` - Fruit card images
- `backend/server.js` - Express API
- `backend/db.js` - PostgreSQL connection
- `backend/schema.sql` - Database schema
- `backend/setup-db.js` - Database table setup
- `backend/seed.js` - Initial card data
- `backend/.env.example` - Environment configuration example
- `README.md` - Project documentation
- `.gitignore` - Files excluded from Git tracking

## How to Run Locally

### Requirements

- Node.js and npm
- PostgreSQL 18 or compatible version
- VS Code
- Live Server extension (for frontend)

### 1. Clone the Repository

```bash
git clone https://github.com/AlinPetru/Flip-Game---Fundation-Project.git
cd Flip-Game---Fundation-Project
```

### 2. Set Up the Database

Install and start PostgreSQL.

Create a local database:

```bash
createdb flipgame
```

### 3. Configure the Backend

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create your local environment file:

```bash
cp .env.example .env
```

Update `.env` with your local PostgreSQL connection:

```env
DATABASE_URL=postgresql://YOUR_USERNAME@localhost:5432/flipgame
PORT=3000
FRONTEND_URL=http://127.0.0.1:5500,http://localhost:5500
```

Replace `YOUR_USERNAME` with your local PostgreSQL username.

Never commit your `.env` file or share database credentials.

### 4. Create Database Tables

For a new, empty local database, run:

```bash
npm run setup-db
```

**Note:** Only run this command against a new, empty database.

### 5. Insert Initial Card Data

Run:

```bash
npm run seed
```

This inserts the six fruit cards into the database.

### 6. Start the Backend

Run:

```bash
npm run dev
```

The API will be available at:

http://localhost:3000

### 7. Start the Frontend

Open `public/index.html` using the VS Code Live Server extension.

The frontend will request card data from the backend API.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/health` | Health check |
| GET | `/api/test-db` | Test database connection |
| GET | `/api/cards` | Retrieve all cards |

### Production API

https://flip-game-backend.onrender.com

## Live Demo

https://flip-game---fundation-project.petru19932001.workers.dev/

## Image Credits

Fruit illustrations by [OpenMoji](https://openmoji.org/).

Licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

The original image files have been renamed for use in this project.

## Team

- Ayşenur
- Alin

**Team Gryffindor**

## Project Status

This project is currently under development as part of the HackYourFuture Foundation programme.

Sprint 1 focuses on the initial game prototype, frontend functionality, backend API, PostgreSQL database integration and deployment.

Future development will include matching logic, game completion, age selection, difficulty levels, additional learning content and design improvements.

This README will be updated as development progresses.
