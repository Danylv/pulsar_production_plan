# Pulsar Production Plan

Simple React app that shows the amount of equipment produced at the facility compared to the monthly plan, in near real time.

Data comes from an old-standard database: a single DBF file. An Express backend reads it and serves the results to the React frontend through one API endpoint.

![screenshot](screenshot.jpg)

## Stack

- **Frontend:** React, TypeScript, Fluent UI, Axios (`frontend/`)
- **Backend:** Node.js, Express, dbffile (`backend/`)

## Requirements

Node.js only.

## Quick start

```
npm install
npm start
```

`npm install` in the root installs dependencies for the root, `frontend/` and `backend/`. `npm start` runs both servers together:

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Database file

Test database DBF file is not included in the repository. Put your own at (`backend/up04.dbf`) or generate a test file with fake data:

```
cd backend
node make-test-dbf.js
```
