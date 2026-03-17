# User Management API (Case Study 1)

A robust Node.js and Express API for managing users with MongoDB.

## 🚀 Features
- **CRUD Operations**: Create, Read, Update, and Delete users.
- **Validation**: Schema-based validation using Mongoose.
- **Error Handling**: Comprehensive error responses.
- **CORS Support**: Enabled for cross-origin requests.
- **Environment Config**: Managed via `.env` file.

## 🛠️ Tech Stack
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL Database
- **Mongoose**: ODM for MongoDB
- **Dotenv**: Environment variable management

---

## 🏁 Getting Started

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running locally (or a MongoDB Atlas URI)

### 2. Setup
Install the dependencies:
```bash
npm install
```

### 3. Configuration
The API requires a `.env` file in the root directory. I've already created one for you with the following defaults:
```env
PORT=3005
MONGODB_URI=mongodb://127.0.0.1:27017/user_management_db
NODE_ENV=development
```

### 4. Running the Project
- **Development Mode** (with auto-reload):
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm start
  ```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/` | API Information |
| **POST** | `/api/users` | Create a new user |
| **GET** | `/api/users` | Fetch all users |
| **GET** | `/api/users/:id` | Fetch a single user by ID |
| **PUT** | `/api/users/:id` | Update a user by ID |
| **DELETE** | `/api/users/:id` | Delete a user by ID |

### Example User JSON
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25,
  "city": "New York"
}
```