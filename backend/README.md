#  Internship Assignment — Full Stack Teacher Portal

## Tech Stack
- **Frontend**: React.js (functional components + hooks)
- **Styling**: Tailwind CSS v3
- **Backend**: Node.js + Express.js (MVC structure)
- **Database**: MySQL
- **Auth**: JWT + bcrypt

---

##  Folder Structure

```
project/
├── schema.sql                  ← Run this in MySQL first
├── backend/
│   ├── server.js               ← Entry point
│   ├── .env.example            ← Copy to .env and fill in
│   ├── config/
│   │   └── db.js               ← MySQL connection pool
│   ├── middleware/
│   │   └── authMiddleware.js   ← JWT verification
│   ├── models/
│   │   ├── userModel.js        ← auth_user queries
│   │   └── teacherModel.js     ← teachers queries
│   ├── controllers/
│   │   ├── authController.js   ← signup/login logic
│   │   ├── teacherController.js
│   │   └── userController.js
│   └── routes/
│       ├── authRoutes.js
│       ├── teacherRoutes.js
│       └── userRoutes.js
└── frontend/
    ├── public/index.html
    └── src/
        ├── App.js              ← Routes defined here
        ├── index.js
        ├── index.css           ← Global styles + CSS variables
        ├── services/
│           └── api.js          ← All Axios calls here
        ├── components/
        │   ├── Navbar.js
        │   ├── Navbar.css
        │   ├── AuthForm.js     ← Reusable form wrapper
        │   └── AuthForm.css
        └── pages/
            ├── LoginPage.js
            ├── SignupPage.js
            ├── CreateTeacherPage.js   ← Inserts into BOTH tables
            ├── UserDataPage.js        ← Protected
            ├── TeacherDataPage.js     ← Protected
            └── DataPage.css
```

---

## ⚙️ Setup Instructions

### Step 1 — MySQL Setup
1. Open MySQL Workbench or your terminal MySQL client
2. Run the schema file:
   ```sql
   source /path/to/project/schema.sql;
   ```
   Or paste the contents of `schema.sql` directly. This creates:
   - `internship_db` database
   - `auth_user` table
   - `teachers` table (with foreign key to auth_user)

---

### Step 2 — Backend Setup
```bash
cd backend
```

Edit `.env` and fill in your MySQL credentials:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=internship_db
JWT_SECRET=any_long_random_string_here
```

Then install dependencies and start:
```bash
npm install
npm run dev       # uses nodemon for auto-reload
# or
npm start         # plain node
```
You should see: `Server running on http://localhost:5000`

---

### Step 3 — Frontend Setup
```bash
cd frontend
npm install
npm start
```
The React app opens at `http://localhost:3000`

---

## 🔌 API Reference

| Method | Endpoint | Auth? | Description |
|--------|----------|-------|-------------|
| POST | `/api/auth/signup` | No | Register user only |
| POST | `/api/auth/login` | No | Login, returns JWT |
| POST | `/api/teachers/create` | No | Create user + teacher (both tables) |
| GET | `/api/users/me` | ✅ JWT | Get logged-in user's auth_user data |
| GET | `/api/teachers/me` | ✅ JWT | Get logged-in user's teacher data |

### Example: POST /api/auth/login
```json
// Request body
{ "email": "jane@uni.edu", "password": "secret123" }

// Response
{
  "message": "Login successful!",
  "token": "eyJhbGci...",
  "user": { "id": 1, "email": "jane@uni.edu", "first_name": "Jane", "last_name": "Smith" }
}
```

### Example: POST /api/teachers/create
```json
// Request body — inserts into BOTH tables in one transaction
{
  "email": "jane@uni.edu",
  "first_name": "Jane",
  "last_name": "Smith",
  "password": "secret123",
  "university_name": "IIT Delhi",
  "gender": "female",
  "year_joined": 2020
}
```

### Protected route header
```
Authorization: Bearer <your_jwt_token>
```

---

## 🗃️ Database Schema

```sql
auth_user: id | email | first_name | last_name | password (hashed) | created_at
teachers:  id | user_id (FK) | university_name | gender | year_joined | created_at
```

One-to-one: each teacher row maps to exactly one auth_user row via `user_id UNIQUE`.

---

## 🎯 Key Concepts to Explain in Interview

1. **JWT Flow**: User logs in → server generates token → client stores in localStorage → sends as `Authorization: Bearer <token>` header on protected requests → middleware verifies it.

2. **bcrypt**: Passwords are hashed with salt rounds=10. We never store plain text passwords. On login, `bcrypt.compare()` checks the hash.

3. **DB Transaction**: `createTeacherWithUser` uses `beginTransaction()` / `commit()` / `rollback()` to ensure atomicity — if inserting the teacher fails, the user row is also rolled back.

4. **MVC Pattern**: Routes → Controllers → Models → DB. Each layer has one responsibility.

5. **PrivateRoute in React**: Checks for token in localStorage; redirects to `/login` if missing.
