# E-Voting Frontend Setup

## Prerequisites
- Node.js v16+
- npm or yarn

## Installation

```bash
npm install
```

## Development

```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Production Build

```bash
npm run build
```

## Configuration

Update API URL in `src/services/api.js` if backend is on different port:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Available Pages

- `/login` - User login
- `/register` - User registration
- `/voting` - Voting page
- `/results` - Election results
- `/admin` - Admin dashboard

## Features

- User authentication
- Candidate selection
- Vote submission
- Real-time results
- Admin dashboard
- Responsive design
