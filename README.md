# E-Voting System - Professional Fullstack Application

A complete, secure, and professional E-Voting system built with modern web technologies. This system includes user authentication, voting functionality, real-time results, and an admin dashboard.

## Features

✅ **User Authentication**
- User registration with National ID verification
- Secure login with JWT tokens
- Password hashing with bcryptjs
- Role-based access control (Voter/Admin)

✅ **Voting System**
- Browse all candidates
- Cast vote for preferred candidate
- One vote per user enforcement
- Real-time result tracking

✅ **Results Dashboard**
- Live voting results
- Vote distribution percentages
- Real-time updates every 5 seconds
- Candidate ranking

✅ **Admin Panel**
- Add/manage candidates
- Create elections
- View comprehensive statistics
- Monitor voting percentage
- Track total votes

✅ **Security Features**
- Password encryption
- JWT token authentication
- Protected API routes
- CORS enabled
- Helmet for HTTP security headers

## Project Structure

```
E-Voting System/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Candidate.ts
│   │   │   ├── Vote.ts
│   │   │   └── Election.ts
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── voteController.ts
│   │   │   └── adminController.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── voteRoutes.ts
│   │   │   └── adminRoutes.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   └── errorHandler.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Voting.jsx
    │   │   ├── Results.jsx
    │   │   └── Admin.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── styles/
    │   │   ├── Auth.css
    │   │   ├── Voting.css
    │   │   ├── Results.css
    │   │   └── Admin.css
    │   ├── App.jsx
    │   └── index.js
    └── package.json
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5.0 or higher)
- npm or yarn

## Installation & Setup

### 1. Clone/Setup Backend

```bash
cd backend
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/evoting
JWT_SECRET=your_secure_jwt_secret
PORT=5000
NODE_ENV=development
```

### 2. Start MongoDB

```bash
mongod
```

### 3. Build & Start Backend

```bash
npm run build
npm start
```

Backend will run on: `http://localhost:5000`

### 4. Setup Frontend

```bash
cd frontend
npm install
```

### 5. Start Frontend

```bash
npm start
```

Frontend will run on: `http://localhost:3000`

## Usage

### For Voters

1. **Register** - Create account with email, password, and national ID
2. **Login** - Sign in with credentials
3. **Vote** - Select preferred candidate and submit vote
4. **View Results** - See live voting results and percentages

### For Admin

1. **Login** - Use admin credentials
2. **Dashboard** - View voting statistics
3. **Add Candidates** - Create new candidates for election
4. **Monitor Elections** - Track voting participation

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Voting
- `GET /api/vote/candidates` - Get all candidates
- `POST /api/vote/vote` - Submit vote
- `GET /api/vote/results` - Get election results

### Admin
- `POST /api/admin/candidate` - Add candidate
- `DELETE /api/admin/candidate/:id` - Delete candidate
- `POST /api/admin/election` - Create election
- `GET /api/admin/stats` - Get statistics

## Technologies Used

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **TypeScript** - Type safety

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

## Error Handling

The application includes comprehensive error handling:
- Input validation
- Duplicate entry prevention
- Token expiration handling
- Database connection errors
- API error responses

## Security Measures

✅ Password hashing with bcryptjs
✅ JWT token authentication
✅ CORS configuration
✅ HTTP headers security (Helmet)
✅ Protected API routes
✅ One vote per user enforcement
✅ National ID verification

## Running the Project

### Quick Start (Both Services)

**Terminal 1 - Backend:**
```bash
cd backend
npm run build
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at `http://localhost:3000`

## Troubleshooting

**MongoDB connection error:**
- Ensure MongoDB is running
- Check connection string in `.env`

**Port already in use:**
- Change PORT in `.env` file
- Change React port: `PORT=3001 npm start`

**API not responding:**
- Verify backend is running on port 5000
- Check network tab in browser console
- Verify MongoDB connection

## License

ISC

## Support

For issues or questions, please check the API response messages and ensure all services are running correctly.
