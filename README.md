# SpendSmart – Personal Finance Management App

SpendSmart is a full-stack personal finance management application designed to help users track their income, expenses, and manage their money through a clean and modern dashboard.

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Protected dashboard
- Income and expense tracking
- Transaction management
- Modern and responsive user interface

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
SMARTSPEND/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/tharuntharun2250-ship-it/SpendSmart.git
cd SpendSmart
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own configuration. Never upload your `.env` file to GitHub.

### 5. Start the backend

From the `server` folder:

```bash
npm run dev
```

### 6. Start the frontend

From the `client` folder:

```bash
npm run dev
```

Open the local URL displayed in your frontend terminal.

## Future Improvements

- Store transactions in MongoDB
- Monthly expense reports
- Budget planning
- Data visualization and charts
- Improved mobile experience

## Author

Created as a personal full-stack development project.

---

**SpendSmart – Track your money. Manage your future.**