# PaymentTracker-Backend

Node.js, Express, and MongoDB (Mongoose) REST API for the Payment Tracker mobile application.

## Overview

`PaymentTracker-Backend` provides REST endpoints to retrieve persisted payment activity records sorted by date and create new validated payment entries in MongoDB.

## Tech Stack

- **Runtime**: Node.js (ES Modules, `"type": "module"`)
- **Web Framework**: Express `^5.3.0`
- **Database / ODM**: MongoDB with Mongoose `^9.13.6`
- **Environment Config**: `dotenv` `^18.0.10`
- **Dev Watcher**: `nodemon` `^3.1.14`

## Folder Structure

```text
PaymentTracker-Backend/
├── Models/
│   └── Payment.js          # Mongoose schema & field validation
├── Routes/
│   └── paymentRoutes.js    # GET /payments and POST /payments handlers
├── app.js                  # Express setup, CORS headers, MongoDB connection & server entry point
├── .env.example            # Environment variable template
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Prerequisites

- **Node.js** (v18+ or v22+ recommended) and npm
- **MongoDB** database (MongoDB Atlas URI or local MongoDB server)

## Installation & Setup

```sh
cd PaymentTracker-Backend
npm install
cp .env.example .env
```

Open `.env` and set your MongoDB connection string in `MONGO_URI`.

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `MONGO_URI` | Yes | — | MongoDB connection string passed to `mongoose.connect()` |
| `PORT` | No | `3000` | Port on which Express listens |

Template in [.env.example](.env.example):

```env
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
```

> Never commit `.env` or share real database credentials in source archives or repositories.

## Running the Server

### Standard Start

```sh
node app.js
```

### Development Mode

```sh
npm run dev
```

On successful startup, the console logs:

```text
MongoDB connected successfully
Server running on port 3000
```

## Data Model (`Models/Payment.js`)

| Field | Type | Constraints |
| --- | --- | --- |
| `recipient` | `String` | Required (`"Recipient is required"`), trimmed |
| `amount` | `Number` | Required (`"Amount is required"`), must satisfy `Number.isFinite(value) && value > 0` |
| `description` | `String` | Required (`"Description is required"`), trimmed |
| `date` | `Date` | Defaults to `Date.now` |
| `createdAt` / `updatedAt` | `Date` | Automatically added via `{ timestamps: true }` |

## API Reference

All payment routes are mounted under `/api` in [app.js](app.js).

### 1. Health Check — `GET /`

**Response (`200 OK`)**:

```text
Payment Activity Tracker API is running!
```

### 2. List Payments — `GET /api/payments`

Fetches all records sorted by `date` descending (`{ date: -1 }`).

**Success Response (`200 OK`)**:

```json
{
  "success": true,
  "totalAmount": 81750.05,
  "count": 4,
  "data": [
    {
      "_id": "6763a1f2c9b4...",
      "recipient": "Aarav Mehta",
      "amount": 500,
      "description": "Lunch split",
      "date": "2026-12-19T08:00:00.000Z",
      "createdAt": "2026-12-19T08:00:00.000Z",
      "updatedAt": "2026-12-19T08:00:00.000Z"
    }
  ]
}
```

**Error Response (`500 Internal Server Error`)**:

```json
{
  "success": false,
  "message": "Failed to fetch payments",
  "error": "..."
}
```

### 3. Create Payment — `POST /api/payments`

**Request Headers**:
- `Content-Type: application/json`

**Request Body**:

```json
{
  "recipient": "Aarav Mehta",
  "amount": 500,
  "description": "Lunch split"
}
```

**Validation Rules**:
- `recipient` and `description` must be non-empty after `.trim()`.
- `amount` must be provided as a JSON number (`typeof amount === "number"`), finite, and `> 0`.

**Success Response (`201 Created`)**:

```json
{
  "success": true,
  "message": "Payment added successfully",
  "data": {
    "_id": "6763a1f2c9b4...",
    "recipient": "Aarav Mehta",
    "amount": 500,
    "description": "Lunch split",
    "date": "2026-12-19T08:00:00.000Z",
    "createdAt": "2026-12-19T08:00:00.000Z",
    "updatedAt": "2026-12-19T08:00:00.000Z"
  }
}
```

**Validation Error Response (`400 Bad Request`)**:

```json
{
  "success": false,
  "message": "All fields are required"
}
```

or:

```json
{
  "success": false,
  "message": "Amount must be a valid positive number"
}
```

## Deployment & Troubleshooting

- **Render Hosting**: The live instance consumed by `PaymentTrackerApp` is hosted at `https://paymenttrackerbackend.onrender.com` (endpoints under `/api/payments`). Configure `MONGO_URI` in Render environment variables and ensure MongoDB Atlas Network Access allows Render outbound connections.
- **Startup Exit on DB Error**: If `MONGO_URI` is missing or unreachable, `app.js` logs `Server startup failed` and exits with code `1`.
- **Syntax Verification**: Verify module syntax locally with `node --check app.js Routes/paymentRoutes.js Models/Payment.js`.
