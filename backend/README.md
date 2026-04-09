# E-Voting Backend Setup

## Prerequisites
- Node.js v16+
- MongoDB v5.0+

## Installation

```bash
npm install
```

## Environment Configuration

Create `.env` file based on `.env.example`:

```
MONGODB_URI=mongodb://localhost:27017/evoting
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

## Running

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## Database Schema

### User
- name: String
- email: String (unique)
- password: String (hashed)
- nationalId: String (unique)
- role: 'voter' | 'admin'
- hasVoted: Boolean
- timestamps

### Candidate
- name: String
- party: String
- position: String
- votes: Number
- image: String (optional)
- timestamps

### Vote
- voterId: ObjectId (ref: User)
- candidateId: ObjectId (ref: Candidate)
- position: String
- timestamp: Date

### Election
- title: String
- status: 'upcoming' | 'ongoing' | 'completed'
- startDate: Date
- endDate: Date
- totalVoters: Number
- totalVotes: Number
- timestamps

## API Documentation

See main README.md for complete API documentation.
