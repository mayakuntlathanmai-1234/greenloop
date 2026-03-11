# GreenLoop Setup & Getting Started Guide

## ✅ What Has Been Created

A complete, production-ready waste management platform with:

- **Backend API Server** (Node.js + Express)
- **Database Models** (MongoDB)
- **Authentication System** (JWT)
- **Frontend UI** (HTML/CSS/JavaScript)
- **Admin Dashboard** (Full control panel)
- **User Dashboard** (Interactive features)
- **API Routes** (All endpoints configured)
- **Middleware** (Security & authentication)

---

## 🚀 Quick Start (5 minutes)

### Step 1: Ensure MongoDB is Running

**Windows Users:**
```bash
# If you have MongoDB installed locally
mongod
```

**Or use MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account & cluster
3. Update `.env` file with connection string

### Step 2: Start the Server

**Option A: Using Command Prompt (Easiest)**
```bash
cd "c:\Users\Lenovo\OneDrive\Desktop\Greenloop"
npm start
```

**Option B: Using the batch file**
- Double-click `start.bat` in the Greenloop folder

**Option C: Development mode (with auto-reload)**
```bash
npm run dev
```

### Step 3: Open in Browser

```
http://localhost:5000
```

You should see the GreenLoop home page!

---

## 📝 First Time Setup Detailed Guide

### A. Install MongoDB

#### Windows:
1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Install MongoDB as a Service"
4. MongoDB will auto-start

#### Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu):
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### B. Verify Installation

Check if MongoDB is running:
```bash
# Test connection
mongo
# Should connect successfully
exit
```

### C. Start GreenLoop

```bash
cd "c:\Users\Lenovo\OneDrive\Desktop\Greenloop"
npm start
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

---

## 🧑‍💻 User Guide

### Creating Your First Account (User)

1. Go to http://localhost:5000/signup.html
2. Fill in:
   - **Full Name**: Your name
   - **Email**: your@email.com
   - **Password**: your password
   - **Role**: Select "User"
3. Click **Sign Up**
4. You'll be redirected to User Dashboard

### User Dashboard Features

#### 📊 Dashboard Tab
- View your statistics
- Check coins earned
- See participation summary

#### 📋 Reports Tab
- Submit environmental reports
- Fill in: Title, Location, Description, Category
- Attached image (optional)
- View all your submitted reports
- Track approval status
- See coins earned per report

#### 🎉 Events Tab
- Browse all community events
- See event details (date, location, capacity)
- Join events with one click
- Track attendance

#### 📚 Exams Tab
- View available exams
- Take exams to earn certificates
- See passing score requirements
- Earn coins on successful completion

#### ✅ Certificates Tab
- View all earned certificates
- Check scores
- Download certificates

---

## 👨‍💼 Admin Guide

### Creating Admin Account

1. Go to http://localhost:5000/signup.html
2. Fill in:
   - **Full Name**: Your name
   - **Email**: admin@email.com
   - **Password**: your password
   - **Role**: Select "Admin"
3. Click **Sign Up**
4. You'll be redirected to Admin Dashboard

### Admin Dashboard Features

#### 📊 Dashboard Tab
- Total users
- Total reports
- Pending reports
- Resolved reports

#### 📋 Reports Tab
- View all user reports
- Update report status (Pending → Reviewed → Resolved)
- Add admin comments
- Award coins to users
- Track improvements

#### 🎉 Events Tab
- Create new events
- Fill: Title, Description, Date/Time, Location, Capacity
- View all events
- Monitor attendance

#### 📚 Exams Tab
- Create new exams
- Set: Title, Description, Passing Score, Coins Reward
- View all exams
- (Question management available via API)

#### 👥 Users Tab
- View all users
- Check user profiles
- Monitor participation

---

## 🔌 API Testing

Use **Postman** or **Insomnia** to test APIs:

### 1. Signup
```
POST http://localhost:5000/api/auth/signup
Body (JSON):
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

### 2. Login
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "role": "user",
    "coins": 0
  }
}
```

### 3. Submit Report (Auth Required)
```
POST http://localhost:5000/api/reports
Headers:
  Authorization: Bearer <your_token>

Body (JSON):
{
  "title": "Littering at Park",
  "description": "Found garbage near playground",
  "location": "Central Park",
  "category": "littering"
}
```

### 4. Get Events
```
GET http://localhost:5000/api/events
```

### 5. Create Event (Admin Only)
```
POST http://localhost:5000/api/events
Headers:
  Authorization: Bearer <admin_token>

Body (JSON):
{
  "title": "Cleanup Drive",
  "description": "Community cleanup event",
  "date": "2024-03-25T10:00:00Z",
  "location": "Downtown",
  "capacity": 50
}
```

---

## 🛠️ Troubleshooting

### Problem: "MongoDB connection error"
**Solution:**
1. Check if MongoDB is running
2. Verify connection string in `.env`
3. For Atlas: Check IP whitelist

### Problem: "Port 5000 already in use"
**Solution:**
Change port in `.env`:
```
PORT=3000
```

### Problem: "Module not found"
**Solution:**
```bash
cd "c:\Users\Lenovo\OneDrive\Desktop\Greenloop"
npm install
```

### Problem: "Cannot find executable"
**Solution:**
Make sure you're in the correct directory:
```bash
cd "c:\Users\Lenovo\OneDrive\Desktop\Greenloop"
```

---

## 📁 Key Files Explained

| File | Purpose |
|------|---------|
| `server.js` | Main Express server |
| `package.json` | Project dependencies |
| `.env` | Configuration (keep secret!) |
| `/models` | Database schemas |
| `/routes` | API endpoints |
| `/middleware` | Authentication logic |
| `/public` | Frontend files |
| `README.md` | Project documentation |

---

## 🔐 Security Checklist

- [ ] Change `JWT_SECRET` in `.env` for production
- [ ] Use strong passwords
- [ ] Enable HTTPS in production
- [ ] Restrict MongoDB access
- [ ] Never commit `.env` to GitHub
- [ ] Regularly update dependencies

---

## 📞 Support

### Common Questions

**Q: Where is my data stored?**
A: In MongoDB (local or Atlas cloud based on `.env`)

**Q: How do I backup my data?**
A: Use MongoDB backup tools or Atlas automated backups

**Q: Can I add more features?**
A: Yes! The project is modular and extensible

**Q: How do I deploy?**
A: Use services like Heroku, AWS, Azure, or DigitalOcean

---

## 🎓 Next Steps

1. ✅ Start the server
2. ✅ Create test accounts
3. ✅ Submit reports
4. ✅ Create events
5. ✅ Create exams
6. ✅ Test the platform
7. ✅ Deploy to cloud

---

## 📚 Learning Resources

- Express.js: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- JWT: https://jwt.io
- JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript

---

**Ready to start? Run `npm start` and visit http://localhost:5000!** 🚀
