# GreenLoop - Waste Management Platform

A complete full-stack waste management and awareness platform with user authentication, reporting system, event management, exams, and certificate generation.

## Features

✅ **User Login/Signup** - Secure authentication with JWT
✅ **Admin Login/Signup** - Role-based access control
✅ **Coins System** - Earn coins for activities
✅ **Report Submission** - Store reports in MongoDB
✅ **Admin Receives Reports** - Dashboard to manage reports
✅ **Admin Adds Events** - Create and manage events
✅ **Events Appear for Users** - Browse and attend events
✅ **Exam System** - Take exams and submit answers
✅ **Certificate Generation** - Auto-generated on passing exams
✅ **Database** - MongoDB integration
✅ **Authentication System** - JWT-based security
✅ **Backend Logic** - Node.js/Express APIs
✅ **Role-Based Access** - Admin/User permissions

## Project Structure

```
greenloop/
├── public/              # Frontend files
│   ├── css/            # Stylesheets
│   ├── js/             # Frontend JavaScript
│   ├── index.html      # Home page
│   ├── login.html      # Login page
│   ├── signup.html     # Signup page
│   ├── user-dashboard.html
│   └── admin-dashboard.html
├── models/             # MongoDB schemas
│   ├── User.js
│   ├── Report.js
│   ├── Event.js
│   ├── Exam.js
│   └── Certificate.js
├── routes/             # API routes
│   ├── auth.js
│   ├── users.js
│   ├── reports.js
│   ├── events.js
│   ├── exams.js
│   └── admin.js
├── middleware/         # Authentication middleware
│   └── auth.js
├── server.js           # Express server
├── package.json        # Dependencies
├── .env                # Environment variables
└── README.md           # This file
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas cloud)
- npm or yarn

## Installation

### 1. Clone or navigate to the project
```bash
cd greenloop
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure MongoDB

**Option A: Local MongoDB**
- Install MongoDB Community Edition
- Ensure MongoDB is running on `localhost:27017`

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create an account and cluster
3. Get your connection string
4. Update the `.env` file with your connection string

### 4. Configure Environment Variables

Edit `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/greenloop
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

### 5. Start the Server

#### Development mode (with auto-reload):
```bash
npm run dev
```

#### Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Reports
- `POST /api/reports` - Submit report (auth required)
- `GET /api/reports/user/my-reports` - Get user's reports (auth required)
- `GET /api/reports` - Get all reports (admin only)
- `PUT /api/reports/:id` - Update report (admin only)

### Events
- `POST /api/events` - Create event (admin only)
- `GET /api/events` - Get all events
- `POST /api/events/:id/attend` - Attend event (auth required)

### Exams
- `POST /api/exams` - Create exam (admin only)
- `GET /api/exams` - Get all exams
- `POST /api/exams/:id/submit` - Submit exam answers (auth required)

### Users
- `GET /api/users/profile` - Get user profile (auth required)
- `PUT /api/users/profile` - Update profile (auth required)

### Admin
- `GET /api/admin/stats` - Get dashboard stats (admin only)
- `GET /api/admin/users` - Get all users (admin only)

## Usage

### For Users

1. **Sign Up**: Create an account at `/signup.html`
2. **Login**: Log in with your credentials
3. **Submit Reports**: Report littering/pollution issues
4. **Earn Coins**: Get coins for reports and exams
5. **Attend Events**: Browse and join community events
6. **Take Exams**: Complete exams to earn certificates

### For Admin

1. **Admin Sign Up**: Register with admin role
2. **Manage Reports**: Review and approve reports, award coins
3. **Create Events**: Add new community events
4. **Create Exams**: Set up exams with questions
5. **View Statistics**: Monitor platform activity

## Test Accounts

**Admin Account** (create during signup with admin role):
- Email: admin@greenloop.com
- Password: admin@123

**User Account** (create during signup with user role):
- Email: user@greenloop.com
- Password: user@123

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/user),
  coins: Number,
  reportsSubmitted: [ObjectId],
  eventsAttended: [ObjectId],
  certificatesEarned: [ObjectId]
}
```

### Report
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  location: String,
  category: String,
  image: String,
  status: String (pending/reviewed/resolved),
  adminComment: String,
  coinsRewarded: Number
}
```

### Event
```javascript
{
  title: String,
  description: String,
  date: Date,
  location: String,
  capacity: Number,
  attendees: [ObjectId],
  createdBy: ObjectId
}
```

### Exam
```javascript
{
  title: String,
  description: String,
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: Number
    }
  ],
  passingScore: Number,
  coinsReward: Number
}
```

### Certificate
```javascript
{
  userId: ObjectId,
  examId: ObjectId,
  certificateName: String,
  score: Number,
  certificateNumber: String,
  issuedDate: Date
}
```

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Role-based access control
- Protected API endpoints
- Secure token storage in localStorage

## Future Enhancements

- Certificate PDF download
- Image upload for reports
- Email notifications
- Leaderboard system
- Mobile app version
- Advanced analytics dashboard
- Social sharing features

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check connection string in `.env`
- For Atlas, whitelist your IP address

### Port Already in Use
```bash
# Change PORT in .env file or use a different port
PORT=3000
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Support

For issues and questions, contact: greenloop@gmail.com

## License

MIT License - Feel free to use for educational purposes
