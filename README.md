# Quotes API

A production-ready REST API that serves inspirational and philosophical quotes.

## Features

- Random quote generation
- Rate limiting (100 requests per 15 minutes)
- CORS support
- Security headers with Helmet
- Health check endpoint
- Error handling

## Quick Start

```bash
npm install
npm start
```

## API Endpoints

### Get Random Quote
```
GET /quote
```

**Response:**
```json
{
  "quote": "Success is where preparation and opportunity meet.",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "total": 40
}
```

### Health Check
```
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Environment Variables

```
PORT=3000
NODE_ENV=production
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## Rate Limiting

- 100 requests per 15 minutes per IP address
- Returns 429 status when limit exceeded

## Dependencies

- Express.js - Web framework
- Helmet - Security headers
- CORS - Cross-origin resource sharing
- express-rate-limit - Rate limiting middleware
- dotenv - Environment configuration