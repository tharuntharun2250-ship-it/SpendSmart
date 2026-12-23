# 💰 SpendSmart – Personal Finance Management App

SpendSmart is a full-stack personal finance management application designed to help users track income, monitor expenses and manage their finances through a clean, modern and responsive dashboard.

## 🌐 Live Demo

- **Live Application:** [Launch SpendSmart](https://spend-smart-roan-rho.vercel.app)
- **GitHub Repository:** [View Source Code](https://github.com/tharuntharun2250-ship-it/SpendSmart)

## ✨ Features

### User Authentication
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected dashboard
- User session management
- Logout functionality

### Financial Dashboard
- Total balance overview
- Income and expense summaries
- Recent transaction history
- Financial activity overview
- Clean and modern interface

### Transaction Management
- Add income transactions
- Add expense transactions
- Categorize transactions
- Track transaction amounts and dates
- Monitor personal spending

### User Interface
- Modern dashboard design
- Responsive layout
- User-friendly navigation
- Indian Rupee currency formatting
- Dedicated login and registration screens

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application logic |
| CSS3 | User interface styling |
| Axios | API communication |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 🏗️ System Architecture

```text
User
  |
  v
React.js Frontend
  |
  v
REST API
  |
  v
Node.js + Express.js Backend
  |
  v
MongoDB Database
```

The React frontend communicates with the Express backend through REST APIs.

The backend handles user registration, authentication, password hashing and database operations.

MongoDB provides persistent storage for user accounts.

## 📁 Project Structure

```text
SpendSmart/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── auth.js
│   │   ├── components/
│   │   │   ├── Auth.jsx
│   │   │   └── Auth.css
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── user.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Before running the application, install:

- Node.js
- npm
- Git
- MongoDB or MongoDB Atlas

### 1. Clone the Repository

```bash
git clone https://github.com/tharuntharun2250-ship-it/SpendSmart.git
cd SpendSmart
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own credentials.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal from the project root.

```bash
cd client
npm install
```

Create a `.env` file inside the client directory if required.

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Usually:

```text
http://localhost:5173
```

## 🔐 Authentication and Security

SpendSmart implements authentication using:

- JSON Web Tokens (JWT)
- Password hashing with bcrypt
- Authentication middleware
- Protected dashboard access
- Environment variables for sensitive credentials

Database credentials and JWT secrets should never be committed to GitHub.

## ☁️ Deployment

The application is deployed using cloud hosting platforms.

| Component | Platform |
|-----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Version Control | Git |
| Source Code | GitHub |

### Production URLs

**Frontend**

https://spend-smart-roan-rho.vercel.app

**Backend**

https://spendsmart-y3z6.onrender.com

## 📸 Application Screenshots

Screenshots will be added to showcase:

- Login page
- Registration page
- Financial dashboard
- Income and expense tracking
- Transaction management

## 🎯 Project Objectives

- Simplify personal finance management
- Provide an intuitive financial dashboard
- Help users monitor income and expenses
- Implement user authentication
- Demonstrate full-stack development skills
- Gain practical experience with cloud deployment

## 📚 Learning Outcomes

This project provided practical experience in:

- Full-stack web development
- React component development
- State management
- REST API integration
- Node.js and Express.js
- MongoDB database integration
- User authentication
- Password hashing
- JWT authentication
- Responsive web design
- Environment variable management
- Git and GitHub
- Cloud deployment
- Production troubleshooting

## 🔮 Future Enhancements

- Database-backed transaction storage
- Monthly financial reports
- Budget planning
- Savings goals
- Advanced financial analytics
- Interactive expense charts
- Recurring transaction management
- CSV and PDF report exports
- Password recovery
- Email notifications
- Dark mode
- Multi-currency support

## 👨‍💻 Developer

**Tharun P.**

B.Sc. Computer Science Graduate

Aspiring Full-Stack Developer

**GitHub:** https://github.com/tharuntharun2250-ship-it

## ⭐ Support

If you find this project interesting, consider giving the repository a star.

---

**SpendSmart – Track your money. Manage your future.**

Built using React.js, Node.js, Express.js and MongoDB.
